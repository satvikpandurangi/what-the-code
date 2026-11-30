import {
  useEffect,
  useRef,
  useState,
  useCallback,
  type CSSProperties,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Maximize2,
  Menu,
  Search,
  X,
  RotateCcw,
} from "lucide-react";
import {
  concepts,
  conceptChecks,
  conceptGlossary,
  conceptResources,
} from "../content/concepts";
import { isNumber, notify, useSaved } from "../lib/browser";
import { WorkshopIntro } from "./WorkshopIntro";
import { ChapterArtifact, ProductPreview } from "./ChapterArtifact";
import { Scene } from "./Scene";

export type JourneyChapter = {
  id: number;
  label: string;
  name: string;
  act: string;
  title: string;
  summary: string;
  topics: string[];
  accent: string;
  marker: string;
};
type Props = {
  chapters: JourneyChapter[];
  completed: number[];
  onComplete: (id: number) => void;
  download: (name: string, content: string) => void;
  downloadAll: () => void;
  onReset: () => void;
};
const logo = "/assets/images/ChatGPT_Image_Nov_30,_2026,_07_44_18_PM.png";
function ScrollChapter({
  chapter,
  complete,
  onComplete,
  onPosition,
}: {
  chapter: JourneyChapter;
  complete: boolean;
  onComplete: () => void;
  onPosition: (chapter: number, step: number) => void;
}) {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [question, correct, ...distractors] = conceptChecks[chapter.id - 1];
  const options = [correct, ...distractors];
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.lessonIndex,
            );
            setStep(index);
            onPosition(chapter.id, index);
          }
      },
      { rootMargin: "-20% 0px -35% 0px", threshold: 0.15 },
    );
    ref.current
      ?.querySelectorAll(".teaching-step")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [chapter.id, onPosition]);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lift = useTransform(scrollYProgress, [0, 1], [25, -25]);
  return (
    <section
      className={`chapter-section scroll-chapter chapter-${chapter.id}`}
      id={`chapter-${chapter.id}`}
      style={{ "--chapter-accent": chapter.accent } as CSSProperties}
      ref={ref}
    >
      <div className="chapter-opening">
        <div className="chapter-meta">
          <span className="chapter-label">
            {chapter.label} / {chapter.name}
          </span>
          <span>{chapter.act}</span>
        </div>
        <motion.h2
          initial={reduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {chapter.title}
        </motion.h2>
        <p>{chapter.summary}</p>
      </div>
      <div className="chapter-story">
        <div className="story-sticky">
          <motion.div style={{ y: reduced ? 0 : lift }}>
            <ChapterArtifact chapter={chapter.id} step={step} />
          </motion.div>
          <div className="story-caption">
            <span>{chapter.name}</span>
            <div>
              {concepts[chapter.id - 1].map((_, i) => (
                <span key={i} className={i === step ? "current" : ""} />
              ))}
            </div>
          </div>
        </div>
        <div className="lesson-list scroll-lessons">
          {concepts[chapter.id - 1].map(([title, takeaway], index) => (
            <motion.article
              className="teaching-step"
              id={`lesson-${chapter.id}-${index + 1}`}
              key={title}
              data-lesson-index={index}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="lesson-index">
                {String(index + 1).padStart(2, "0")} / {chapter.name}
              </span>
              <h3>{title}</h3>
              <p>{takeaway}</p>
            </motion.article>
          ))}
        </div>
      </div>
      <details className="concept-check">
        <summary>Quick check{complete ? " ✓" : ""}</summary>
        <section
          className="checkpoint"
          aria-label={`Chapter ${chapter.id} knowledge checkpoint`}
        >
          <h3>{question}</h3>
          <div>
            {options
              .map((_, index) => options[(index + chapter.id) % options.length])
              .map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setAnswer(option === correct);
                    if (option === correct) onComplete();
                  }}
                >
                  {option}
                </button>
              ))}
            {answer !== null && (
              <p role="status">
                {answer ? `Correct. ${correct}` : "Try again."}
              </p>
            )}
          </div>
        </section>
      </details>
    </section>
  );
}

export function ScrollWorkshop({
  chapters,
  completed,
  onComplete,
  download,
  downloadAll,
  onReset,
}: Props) {
  const [classroom, setClassroom] = useState(() =>
    new URLSearchParams(location.search).has("presenter"),
  );
  const [map, setMap] = useState(false),
    [resources, setResources] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState("");
  const [position, setPosition] = useState({ chapter: 1, step: 0 });
  const [journeyCount, setJourneyCount] = useSaved(
    "wtc-journey-count",
    0,
    isNumber,
  );
  const journeyContent = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = Array.from(journeyContent.current?.children ?? []);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const reached = sections.filter(
        (section) =>
          section.getBoundingClientRect().bottom <= window.innerHeight + 1,
      ).length;
      setJourneyCount((previous) => Math.max(previous, reached));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [setJourneyCount]);
  const [introVisible, setIntroVisible] = useState(true);
  useEffect(() => {
    const intro = document.getElementById("workshop-intro");
    if (!intro) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIntroVisible(entry.isIntersecting),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    observer.observe(intro);
    return () => observer.disconnect();
  }, []);
  const updatePosition = useCallback(
    (id: number, step: number) =>
      setPosition((previous) =>
        previous.chapter === id && previous.step === step
          ? previous
          : { chapter: id, step },
      ),
    [],
  );
  const reduced = useReducedMotion();
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const reading = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const { scrollYProgress: heroProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 110]);
  const heroRotate = useTransform(heroProgress, [0, 1], [-9, 0]);
  const chaptersCompleted = Math.max(
    0,
    Math.min(chapters.length, Math.floor(journeyCount)),
  );
  const progress = Math.round((chaptersCompleted / chapters.length) * 100);
  const jump = (id: number, step?: number) => {
    setMap(false);
    document
      .getElementById(
        step === undefined ? `chapter-${id}` : `lesson-${id}-${step + 1}`,
      )
      ?.scrollIntoView({
        behavior: reduced ? "instant" : "smooth",
        block: "start",
      });
  };
  useEffect(() => {
    const followLink = () => {
      const params = new URLSearchParams(location.hash.slice(1));
      const legacy = Number(params.get("slide"));
      const requested = Number(params.get("chapter"));
      const plain = /^#chapter-(\d)$/.exec(location.hash);
      const id = plain
        ? Number(plain[1])
        : Number.isInteger(requested) && requested >= 1 && requested <= 9
          ? requested
          : Number.isInteger(legacy) && legacy >= 1 && legacy <= 36
            ? Math.ceil(legacy / 4)
            : 0;
      if (id)
        requestAnimationFrame(() =>
          document
            .getElementById(
              legacy
                ? "lesson-" + id + "-" + (((legacy - 1) % 4) + 1)
                : `chapter-${id}`,
            )
            ?.scrollIntoView({ behavior: "instant", block: "start" }),
        );
    };
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);
  const enterPresentation = useCallback(async () => {
    setClassroom(true);
    try {
      if (!document.fullscreenElement)
        await document.documentElement.requestFullscreen();
    } catch {
      notify(
        "Fullscreen is unavailable. Presentation mode is active in this window.",
      );
    }
  }, []);
  const exitPresentation = useCallback(() => {
    setClassroom(false);
    if (document.fullscreenElement)
      void document.exitFullscreen().catch(() => undefined);
  }, []);
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) setClassroom(false);
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
        return;
      }
      if (
        (e.target as HTMLElement | null)?.closest(
          'input,textarea,select,[contenteditable="true"],[role="dialog"]',
        )
      )
        return;
      if (e.key === "Escape") {
        setMap(false);
        if (classroom) exitPresentation();
      }
      if (
        !classroom ||
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector('[role="dialog"]')
      )
        return;
      if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        void enterPresentation();
      }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        window.scrollBy({
          top: e.key === "ArrowUp" ? -90 : 90,
          behavior: "instant",
        });
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const sections = [
          ...document.querySelectorAll<HTMLElement>(
            "#workshop, .scroll-chapter, .journey-finale",
          ),
        ];
        const current = sections.findIndex(
          (section) => section.getBoundingClientRect().top > 140,
        );
        const active = current === -1 ? sections.length - 1 : current - 1;
        const next = active + (e.key === "ArrowLeft" ? -1 : 1);
        sections[next]?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [classroom, enterPresentation, exitPresentation]);
  return (
    <div
      className={`scroll-workshop ${classroom ? "classroom-view" : ""} ${introVisible ? "intro-visible" : ""}`}
    >
      <a className="skip-link" href="#chapter-1">
        Skip to workshop content
      </a>
      <WorkshopIntro
        logo={logo}
        onPresent={() => {
          void enterPresentation();
          document
            .getElementById("workshop")
            ?.scrollIntoView({ behavior: "instant" });
        }}
      />
      <div id="workshop" tabIndex={-1} />
      <header className="journey-header">
        <a className="journey-brand" href="#">
          <img src={logo} alt="" />
          <span>
            <strong>WHAT THE CODE?!</strong>
            <small>From zero to shipped</small>
          </span>
        </a>
        <div
          className="journey-checkpoint-progress"
          aria-label={`Journey progress: ${progress}%`}
        >
          <span>Journey progress</span>
          <span className="journey-checkpoint-track">
            <span style={{ width: `${progress}%` }} />
          </span>
          <strong>{progress}%</strong>
        </div>
        <nav className="header-links" aria-label="Workshop navigation">
          <a href="#chapter-1">The journey</a>
          <button onClick={() => setResources(true)}>Resources</button>
          <button aria-label="Search workshop" onClick={() => setSearch(true)}>
            <Search size={16} />
            <span>Search</span>
          </button>
        </nav>
        <div className="journey-header-actions">
          <button
            className={`classroom-button ${classroom ? "active" : ""}`}
            aria-pressed={classroom}
            onClick={classroom ? exitPresentation : enterPresentation}
          >
            {classroom ? "Exit classroom view" : "Classroom view"}
            <ArrowUpRight size={14} />
          </button>
          <button
            className="chapter-map-button"
            aria-label="Open chapter map"
            onClick={() => setMap(true)}
          >
            <Menu size={20} />
          </button>
        </div>
        <motion.div
          className="journey-reading"
          style={{ scaleX: reduced ? scrollYProgress : reading }}
        />
      </header>
      <nav className="journey-rail" aria-label="Workshop chapters">
        <strong>The journey</strong>
        {chapters.map((chapter, index) => (
          <div key={chapter.id}>
            {chapters[index - 1]?.act !== chapter.act && <p>{chapter.act}</p>}
            <a
              href={`#chapter-${chapter.id}`}
              aria-current={
                position.chapter === chapter.id ? "location" : undefined
              }
            >
              <span>{chapter.label}</span>
              {chapter.name}
              {chapter.id <= chaptersCompleted && (
                <Check size={14} aria-label="Completed" />
              )}
            </a>
          </div>
        ))}
      </nav>
      {classroom && (
        <div
          className="classroom-toolbar"
          role="region"
          aria-label="Classroom controls"
        >
          <span>
            {chapters[position.chapter - 1].label} /{" "}
            {chapters[position.chapter - 1].name}
          </span>
          <span>↑ ↓ Scroll · ← → Chapters</span>
          <button onClick={enterPresentation} aria-label="Enter fullscreen">
            <Maximize2 size={15} />
          </button>
        </div>
      )}
      <main id="main-content">
        <section className="journey-hero" ref={hero}>
          <div className="hero-editorial">
            <div className="workshop-signature">
              <span />
              Interactive workshop
            </div>
            <h1>
              Think it.
              <br />
              <span>Prompt it.</span>
              <br />
              Ship it.
            </h1>
            <p>A visual introduction to how AI and software work together.</p>
            <div className="journey-hero-actions">
              <a className="journey-start" href="#chapter-1">
                Start the journey <ArrowDown size={16} />
              </a>
              <span>No experience required.</span>
            </div>
            <div className="journey-hero-metrics">
              <span>
                <strong>09</strong> stages
              </span>
              <span>
                <strong>01</strong> visual guide
              </span>
            </div>
          </div>
          <div className="hero-product-world">
            <div className="hero-sculpture">
              <Scene accent="#a7a2ff" chapter={3} decorative />
            </div>
            <motion.div
              className="hero-product"
              style={{
                y: reduced ? 0 : heroY,
                rotateY: reduced ? 0 : heroRotate,
                rotateX: reduced ? 0 : 5,
              }}
            >
              <ProductPreview />
            </motion.div>
          </div>
          <div className="hero-bottom-line">
            <span>Think it. Prompt it. Build it. Ship it.</span>
            <a href="#chapter-1">
              Scroll to discover <ArrowDown size={14} />
            </a>
          </div>
        </section>
        <section
          className="journey-orientation"
          aria-label="The workshop journey"
        >
          <div>
            <span className="chapter-label">Nine topics</span>
            <h2>How software comes together.</h2>
          </div>
          <p>
            Explore how people define problems, work with AI, and verify
            results.
          </p>
          <div className="journey-route">
            {chapters.map((chapter) => (
              <a key={chapter.id} href={`#chapter-${chapter.id}`}>
                <span>{chapter.label}</span>
                {chapter.name}
                <ArrowRight size={12} />
              </a>
            ))}
          </div>
        </section>
        <div className="journey-content" ref={journeyContent}>
          {chapters.map((chapter) => (
            <ScrollChapter
              key={chapter.id}
              chapter={chapter}
              complete={completed.includes(chapter.id)}
              onComplete={() => onComplete(chapter.id)}
              onPosition={updatePosition}
            />
          ))}
        </div>
        <section className="journey-finale">
          <div className="finale-topline">
            <img src={logo} alt="Developer’s Club" />
            <span>From zero to shipped.</span>
          </div>
          <h2>
            Ask clearly.
            <br />
            <span>Check what comes back.</span>
          </h2>
          <div className="milestone-row">
            {chapters.map((chapter) => (
              <a
                className={chapter.id <= chaptersCompleted ? "done" : ""}
                href={`#chapter-${chapter.id}`}
                key={chapter.id}
              >
                <span>
                  {chapter.id <= chaptersCompleted ? (
                    <Check size={13} />
                  ) : (
                    chapter.label
                  )}
                </span>
                <small>{chapter.name}</small>
              </a>
            ))}
          </div>
          <div className="workshop-completion">
            <span>
              {chaptersCompleted} of {chapters.length} chapters completed
            </span>
            <strong>{progress}%</strong>
          </div>
          <div className="finale-actions">
            <button
              className="journey-start"
              onClick={() => setResources(true)}
            >
              <Download size={16} />
              Take the workshop with you
            </button>
          </div>
        </section>
      </main>
      <footer className="journey-footer">
        <strong>WHAT THE CODE?!</strong>
        <span>Made for first ideas. And what comes next.</span>
        <button onClick={onReset}>
          <RotateCcw size={13} />
          Reset progress
        </button>
        <a href="#">Back to top ↑</a>
      </footer>
      <aside className="journey-location" aria-label="Current workshop chapter">
        <span>{chapters[position.chapter - 1].label}</span>
        <strong>{chapters[position.chapter - 1].name}</strong>
        <button onClick={() => setMap(true)} aria-label="Open chapter map">
          <Menu size={14} />
        </button>
      </aside>
      {map && (
        <div className="journey-dialog-backdrop" onClick={() => setMap(false)}>
          <div
            className="journey-map"
            role="dialog"
            aria-modal="true"
            aria-label="Chapter map"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="journey-dialog-heading">
              <h2>Find your place.</h2>
              <button
                data-close
                aria-label="Close chapter map"
                onClick={() => setMap(false)}
              >
                <X size={20} />
              </button>
            </div>
            {chapters.map((chapter) => (
              <button
                aria-current={
                  position.chapter === chapter.id ? "location" : undefined
                }
                key={chapter.id}
                onClick={() => jump(chapter.id)}
              >
                <span>{chapter.label}</span>
                <strong>{chapter.name}</strong>
                <span>{chapter.act}</span>
                <ArrowUpRight size={17} />
              </button>
            ))}
            <div className="map-utilities">
              <button
                onClick={() => {
                  setMap(false);
                  setResources(true);
                }}
              >
                Workshop resources <Download size={15} />
              </button>
              <button
                onClick={() => {
                  setMap(false);
                  setSearch(true);
                }}
              >
                Search the workshop <Search size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
      {resources && (
        <div
          className="journey-dialog-backdrop"
          onClick={() => setResources(false)}
        >
          <div
            className="resource-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Workshop resource hub"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="journey-dialog-heading">
              <div>
                <span className="chapter-label">
                  Keep building after today.
                </span>
                <h2>Your workshop toolkit.</h2>
              </div>
              <button
                data-close
                aria-label="Close resource hub"
                onClick={() => setResources(false)}
              >
                <X size={20} />
              </button>
            </div>
            <p>Key terms, lesson takeaways, and a prompt review checklist.</p>
            <div className="resource-list">
              {Object.entries(conceptResources).map(([file, content]) => (
                <div className="resource-row" key={file}>
                  <span>↳</span>
                  <strong>{file}</strong>
                  <button
                    aria-label={`Download ${file}`}
                    onClick={() => download(file, content)}
                  >
                    <Download size={14} />
                    <span>Download</span>
                  </button>
                </div>
              ))}
            </div>
            <button className="journey-start" onClick={downloadAll}>
              Download everything (.zip)
              <ArrowDown size={16} />
            </button>
          </div>
        </div>
      )}
      {search && (
        <div
          className="journey-dialog-backdrop"
          onClick={() => setSearch(false)}
        >
          <div
            className="journey-search"
            role="dialog"
            aria-modal="true"
            aria-label="Search chapters and glossary"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="journey-search-field">
              <Search size={20} />
              <input
                aria-label="Search chapters and glossary"
                placeholder="An idea, a chapter, a question…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                data-close
                aria-label="Close search"
                onClick={() => setSearch(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="search-results">
              {chapters
                .filter((chapter) =>
                  `${chapter.name} ${chapter.topics.join(" ")}`
                    .toLowerCase()
                    .includes(query.toLowerCase()),
                )
                .map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => {
                      setSearch(false);
                      jump(chapter.id);
                    }}
                  >
                    <span>{chapter.label}</span>
                    {chapter.name}
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              {query &&
                conceptGlossary
                  .filter((item) =>
                    `${item.term} ${item.definition} ${item.keywords}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  )
                  .map((item) => (
                    <div className="glossary-entry" key={item.term}>
                      <strong>{item.term}</strong>
                      <p>{item.definition}</p>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
