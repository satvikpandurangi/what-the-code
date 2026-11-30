import {
  isString,
  isBoolean,
  isNumber,
  isNumberArray,
  isStringArray,
} from "../lib/browser";
import { useState, type CSSProperties } from "react";
import { documents } from "../content/resources";
import { officialLinks, stitchPrompt } from "../content/workshop";
import { copyText, isStringRecord, useSaved } from "../lib/browser";

export type WorkshopEvent = {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
  color: string;
};
type DemoProps = {
  events: WorkshopEvent[];
  registrations: string[];
  setRegistrations: (value: string[]) => void;
  phase?: number;
};
export function CampusDemo({
  events,
  registrations,
  setRegistrations,
  phase = 7,
}: DemoProps) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [saved, setSaved] = useState(false);
  const [selected, setSelected] = useState<WorkshopEvent | null>(null),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [error, setError] = useState(""),
    [confirmation, setConfirmation] = useState("");
  const categories = ["All", ...new Set(events.map((event) => event.category))];
  const isRegistered = (event: WorkshopEvent) =>
    registrations.some(
      (value) => value === event.title || value.startsWith(`${event.title} · `),
    );
  const filtered = events.filter(
    (event) =>
      (!saved || isRegistered(event)) &&
      (category === "All" || event.category === category) &&
      `${event.title} ${event.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const register = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    if (!name.trim()) {
      setError("Enter an invented display name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Enter a complete example email, such as student@example.test.");
      return;
    }
    if (isRegistered(selected)) {
      setError("This event is already in your saved registrations.");
      return;
    }
    // Only the event is saved; the exercise does not retain names or emails.
    setRegistrations([...registrations, selected.title]);
    setConfirmation(
      `Registered for ${selected.title}. Find it in My registrations.`,
    );
    setSelected(null);
    setName("");
    setEmail("");
    setError("");
  };
  return (
    <section
      className="campus-demo"
      aria-label={
        phase < 7
          ? "CampusConnect progressive build preview"
          : "CampusConnect application"
      }
    >
      <div className="demo-toolbar">
        <div>
          <span className="simulation-tag">Functional local demo</span>
          <strong>CampusConnect</strong>
        </div>
        {phase >= 3 && (
          <label className="demo-search large">
            <span className="sr-only">Search events</span>
            <input
              aria-label="Search events"
              placeholder="Search campus events"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
      </div>
      {phase >= 1 && (
        <nav className="category-tabs" aria-label="CampusConnect views">
          <button aria-pressed={!saved} onClick={() => setSaved(false)}>
            Discover events
          </button>
          <button aria-pressed={saved} onClick={() => setSaved(true)}>
            My registrations ({registrations.length})
          </button>
        </nav>
      )}
      {phase >= 4 && (
        <div className="category-tabs" aria-label="Event categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {confirmation && (
        <div className="registration-confirmation" role="status">
          <strong>{confirmation}</strong>
          <button
            onClick={() => setConfirmation("")}
            aria-label="Dismiss confirmation"
          >
            ×
          </button>
        </div>
      )}
      {phase < 2 ? (
        <div className="empty-state">
          <h3>Your campus, in one place.</h3>
          <p>Build the event cards phase to reveal the event list.</p>
        </div>
      ) : (
        <div className="campus-grid">
          {filtered.map((event) => (
            <article className="event-card" key={event.id}>
              <div
                className="event-art"
                style={{ "--event-color": event.color } as CSSProperties}
              >
                <span>{event.date.split(",")[0]}</span>
                <strong>{event.date.split(",")[1]}</strong>
                <i>{event.category}</i>
              </div>
              <div className="event-copy">
                <h4>{event.title}</h4>
                <p>{event.description}</p>
                <small>
                  {event.time} · {event.location}
                </small>
                <button
                  onClick={() => {
                    setSelected(event);
                    setError("");
                  }}
                >
                  {isRegistered(event)
                    ? "View registered event"
                    : "View details"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {phase >= 2 && filtered.length === 0 && (
        <div className="empty-state">
          <strong>
            {saved ? "No saved registrations match" : "No events found"}
          </strong>
          <p>Try a different search or category.</p>
          <button
            className="secondary-button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setSaved(false);
            }}
          >
            Clear filters and discover events
          </button>
        </div>
      )}
      <p className="lab-help">
        Use invented details.{" "}
        {phase >= 6
          ? "Saved on this browser only; registrations are not shared across devices. A real multi-user app needs a backend."
          : "This phase uses session state. Build the persistence phase to save across reloads."}
      </p>
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <section
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-heading"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close event details"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <span className="mini-label">
              {selected.category} / Event details
            </span>
            <h3 id="event-heading">{selected.title}</h3>
            <p>{selected.description}</p>
            <div className="modal-meta">
              <span>{selected.date}</span>
              <span>{selected.time}</span>
              <span>{selected.location}</span>
            </div>
            {isRegistered(selected) ? (
              <p role="status">
                You are registered. This event is saved in My registrations.
              </p>
            ) : phase < 5 ? (
              <p>
                Registration becomes available in the Registration build phase.
              </p>
            ) : (
              <form onSubmit={register} noValidate>
                <label className="field-label">
                  <span>Display name (invented)</span>
                  <input
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!error && !name.trim()}
                  />
                </label>
                <label className="field-label">
                  <span>Example email</span>
                  <input
                    type="email"
                    autoComplete="off"
                    value={email}
                    placeholder="student@example.test"
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby={error ? "registration-error" : undefined}
                    aria-invalid={!!error && !!name.trim()}
                  />
                </label>
                {error && (
                  <p
                    id="registration-error"
                    className="form-error"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
                <button className="primary-button wide" type="submit">
                  Confirm registration
                </button>
                <p className="lab-help">
                  Name and email are used for this validation exercise and are
                  not stored.
                </p>
              </form>
            )}
          </section>
        </div>
      )}
    </section>
  );
}

export function BuildSimulator(props: DemoProps) {
  const [phase, setPhase] = useSaved(
      "wtc-build-phase",
      0,
      (x): x is number =>
        isNumber(x) && Number.isInteger(x) && x >= 0 && x <= 6,
    ),
    [previewRegistrations, setPreviewRegistrations] = useState<string[]>([]);
  const phases = [
    "Layout",
    "Navigation",
    "Event cards",
    "Search",
    "Category filters",
    "Registration",
    "Local persistence",
  ];
  const evidence = [
    "A responsive shell with a clear heading.",
    "Discover and My registrations switch views.",
    "Each event opens its own details.",
    "Search derives matching events; nonsense produces an empty state.",
    "Search and category must work together.",
    "Blank name and invalid email cannot submit.",
    "A registration survives reload. Only this final phase writes persistent data.",
  ];
  return (
    <div className="build-lab">
      <div className="build-console">
        <div className="console-header">
          Agent conversation simulation · phase {phase + 1}/{phases.length}
        </div>
        <div className="build-progressive">
          <aside>
            <span className="mini-label">Project files / illustrative</span>
            <pre>
              {[
                "src/App.tsx",
                "src/components/Navigation.tsx",
                "src/content/events.ts",
                "src/hooks/useSearch.ts",
                "src/components/Filters.tsx",
                "src/components/Registration.tsx",
                "src/lib/storage.ts",
              ]
                .slice(0, phase + 1)
                .join("\n")}
            </pre>
            <p>
              Agent: Implemented {phases[phase]}. Please verify:{" "}
              {evidence[phase]}
            </p>
            <p className="lab-help">
              This script reveals preimplemented features. It does not run an AI
              agent or claim to execute tests.
            </p>
            <button
              className="primary-button"
              disabled={phase === 6}
              onClick={() => setPhase((p) => p + 1)}
            >
              {phase === 6
                ? "All features revealed"
                : `Build ${phases[phase + 1]}`}
            </button>
            <button
              className="text-button"
              onClick={() => {
                setPhase(0);
                setPreviewRegistrations([]);
              }}
            >
              Reset build simulation
            </button>
          </aside>
          <CampusDemo
            {...props}
            phase={phase}
            registrations={
              phase >= 6 ? props.registrations : previewRegistrations
            }
            setRegistrations={
              phase >= 6 ? props.setRegistrations : setPreviewRegistrations
            }
          />
        </div>
      </div>
      <details className="code-concepts">
        <summary>What changed in the code?</summary>
        <p>
          Components describe the UI. State records input. A filter derives the
          visible events. Form validation runs before saving. localStorage
          persists only the event titles. Open the source files to inspect the
          actual implementation.
        </p>
      </details>
      <h3>Try the complete CampusConnect application</h3>
      <CampusDemo {...props} />
    </div>
  );
}

export function DocumentEditor({
  download,
}: {
  download: (name: string, content: string) => void;
}) {
  const [selected, setSelected] = useState("README.md");
  const [edits, setEdits] = useSaved<Record<string, string>>(
    "wtc-document-edits",
    {},
    isStringRecord,
  );
  const [checks, setChecks] = useSaved<string[]>(
    "wtc-document-checks",
    [],
    isStringArray,
  );
  const value = edits[selected] ?? documents[selected];
  const phases = [
    "Initialize: server starts and build succeeds",
    "Design: tokens and keyboard focus checked",
    "Screens: every destination reachable",
    "Functionality: search, filters, forms, persistence checked",
    "Verify: edge cases and mobile checked",
    "Deploy: actual production URL tested",
  ];
  return (
    <div className="document-lab">
      <div className="lab-panel file-tree">
        <span className="mini-label">campusconnect / approved docs</span>
        {Object.keys(documents).map((file) => (
          <button
            className={`file-row ${selected === file ? "active" : ""}`}
            key={file}
            onClick={() => setSelected(file)}
          >
            {file}
          </button>
        ))}
        <p className="lab-help">
          Editable exercise. Checklist starts empty; checking a box records your
          review, not an automated test.
        </p>
      </div>
      <div className="lab-panel markdown-preview">
        <div className="panel-kicker">
          <span>{selected}</span>
          <button className="text-button" onClick={() => copyText(value)}>
            Copy file
          </button>
        </div>
        <textarea
          className="document-editor"
          aria-label={`Edit ${selected}`}
          value={value}
          onChange={(e) => setEdits({ ...edits, [selected]: e.target.value })}
        />
        <div className="hero-actions">
          <button
            className="secondary-button"
            onClick={() => download(selected, value)}
          >
            Download edited file
          </button>
          <button
            className="text-button"
            onClick={() => {
              const next = { ...edits };
              delete next[selected];
              setEdits(next);
            }}
          >
            Restore original
          </button>
        </div>
        <div className="phase-list">
          {phases.map((item) => (
            <button
              aria-pressed={checks.includes(item)}
              className={checks.includes(item) ? "checked" : ""}
              key={item}
              onClick={() =>
                setChecks((old) =>
                  old.includes(item)
                    ? old.filter((x) => x !== item)
                    : [...old, item],
                )
              }
            >
              {checks.includes(item) ? "✓ " : "○ "}
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DesignBench({ events }: { events: WorkshopEvent[] }) {
  const [accent, setAccent] = useSaved(
      "wtc-design-accent",
      "#75a7ff",
      isString,
    ),
    [radius, setRadius] = useSaved("wtc-design-radius", 16, isNumber),
    [dark, setDark] = useSaved("wtc-design-dark", true, isBoolean),
    [density, setDensity] = useSaved(
      "wtc-design-density",
      "Comfortable",
      isString,
    ),
    [font, setFont] = useSaved("wtc-design-font", "Space Grotesk", isString),
    [mobile, setMobile] = useSaved("wtc-design-mobile", false, isBoolean),
    [quality, setQuality] = useSaved(
      "wtc-design-quality",
      "Accessible UI",
      isString,
    ),
    [selected, setSelected] = useState<WorkshopEvent | null>(null);
  return (
    <div className="design-lab lab-grid">
      <div className="lab-panel design-controls">
        <h3>Design bench</h3>
        <label className="control-row">
          Accent
          <input
            type="color"
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
          />
        </label>
        <label className="control-row">
          Corner radius
          <input
            type="range"
            min="0"
            max="28"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
        </label>
        <label className="field-label">
          <span>Typography</span>
          <select value={font} onChange={(e) => setFont(e.target.value)}>
            <option>Space Grotesk</option>
            <option>Georgia</option>
            <option>system-ui</option>
          </select>
        </label>
        <label className="field-label">
          <span>Density</span>
          <select value={density} onChange={(e) => setDensity(e.target.value)}>
            <option>Compact</option>
            <option>Comfortable</option>
            <option>Spacious</option>
          </select>
        </label>
        <button
          className="toggle-row"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
        >
          {dark ? "Dark mode" : "Light mode"} · toggle
        </button>
        <button
          className="toggle-row"
          aria-pressed={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? "Mobile viewport" : "Desktop viewport"} · toggle
        </button>
        <label className="field-label">
          <span>Compare designs</span>
          <select value={quality} onChange={(e) => setQuality(e.target.value)}>
            <option>Poor UI</option>
            <option>Improved UI</option>
            <option>Accessible UI</option>
          </select>
        </label>
        <p className="lab-help">
          {quality === "Poor UI"
            ? "Illustration: low contrast, cramped spacing, and vague labels make this hard to use."
            : quality === "Improved UI"
              ? "Hierarchy and spacing improve scanning. Add explicit labels and reliable focus next."
              : "Readable text, explicit actions, visible focus, and generous targets improve access. Changing the accent still requires a contrast review."}
        </p>
      </div>
      <div
        className={`campus-preview ${dark ? "dark" : "light"} ${mobile ? "preview-mobile" : ""} ${quality === "Poor UI" ? "preview-poor" : ""}`}
        style={
          {
            "--demo-accent": accent,
            "--demo-radius": `${radius}px`,
            "--demo-density":
              density === "Compact"
                ? "8px"
                : density === "Spacious"
                  ? "28px"
                  : "16px",
            fontFamily: font,
          } as CSSProperties
        }
      >
        <div className="demo-nav">
          <strong>CampusConnect</strong>
          <span>Illustrative design preview</span>
        </div>
        <div className="demo-head">
          <span className="mini-label">Your campus. Your next thing.</span>
          <h3>Find something worth showing up for.</h3>
        </div>
        <div className="demo-cards">
          {events.slice(0, 3).map((event) => (
            <article className="demo-card" key={event.id}>
              <span style={{ background: event.color }} />
              <small>{event.category}</small>
              <strong>{event.title}</strong>
              <em>
                {event.date} · {event.location}
              </em>
              <button onClick={() => setSelected(event)}>
                {quality === "Poor UI"
                  ? "Go"
                  : quality === "Accessible UI"
                    ? `View ${event.title} details`
                    : "View details"}
              </button>
            </article>
          ))}
        </div>
        {selected && (
          <div className="design-detail" role="status">
            <h4>{selected.title}</h4>
            <p>{selected.description}</p>
            <p>
              {selected.date} · {selected.time} · {selected.location}
            </p>
            <button
              className="secondary-button"
              onClick={() => setSelected(null)}
            >
              Close details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function StitchLinks() {
  return (
    <div className="official-links">
      <p>Illustrative workflow; no live design generation.</p>
      <pre>{stitchPrompt}</pre>
      <button
        className="secondary-button"
        onClick={() => copyText(stitchPrompt)}
      >
        Copy Stitch prompt
      </button>
      <a href={officialLinks.Stitch} target="_blank" rel="noreferrer">
        Open Google Stitch ↗
      </a>
    </div>
  );
}

const bugs = [
  {
    title: "Missing email validation",
    broken: "student@ → registration accepted",
    fixed: "student@ → Enter a complete email address",
    choices: [
      "Accept anything with an @",
      "Require a complete address and show an inline error",
      "Hide the email field",
    ],
    answer: 1,
    why: "A malformed address must not create a registration. Validate on the server too in a real product.",
  },
  {
    title: "Layout overflows on a phone",
    broken: "Three fixed 400px columns at a 320px viewport",
    fixed: "One fluid column at a 320px viewport",
    choices: [
      "Make the text tiny",
      "Disable zoom",
      "Use responsive columns and flexible widths",
    ],
    answer: 2,
    why: "Responsive layout adapts to the available space while preserving readable text.",
  },
  {
    title: "Broken navigation",
    broken: "View details → no action",
    fixed: "View details → event title, venue, and registration",
    choices: [
      "Wire the action to event details",
      "Change the button color",
      "Remove the label",
    ],
    answer: 0,
    why: "Navigation must produce the intended destination, with clear focus and a way back.",
  },
  {
    title: "Unclear error message",
    broken: "Error 42. Failed.",
    fixed: "Enter an invented display name to continue.",
    choices: [
      "Show only an icon",
      "Explain what failed and how to correct it",
      "Show a stack trace",
    ],
    answer: 1,
    why: "Useful errors identify the problem and offer a concrete recovery step without exposing internals.",
  },
  {
    title: "Exposed credential simulation",
    broken: 'const secret = "FAKE_DEMO_NOT_A_REAL_KEY"',
    fixed: "Browser calls trusted backend; backend reads private configuration",
    choices: [
      "Rename the variable",
      "Base64 encode the key",
      "Move the secret to a trusted server",
    ],
    answer: 2,
    why: "Bundled browser code is public. Obfuscation and client environment variables do not protect secrets.",
  },
  {
    title: "Filter returns incorrect results",
    broken: "Technology selected → Music event returned",
    fixed: "Technology selected → only Technology events",
    choices: [
      "Match the event category to the selected category",
      "Return every event",
      "Sort by title instead",
    ],
    answer: 0,
    why: "Combine category equality with the search predicate. Then test both together and test clearing them.",
  },
];
export function BugHunt() {
  const [selected, setSelected] = useState(0),
    [fixed, setFixed] = useSaved<number[]>("wtc-bug-fixes", [], isNumberArray),
    [choice, setChoice] = useState<number | null>(null),
    [checks, setChecks] = useSaved<string[]>(
      "wtc-readiness",
      [],
      isStringArray,
    );
  const bug = bugs[selected];
  const readiness = [
    "All core features tested",
    "Forms validated",
    "Mobile layout checked",
    "Loading and error states reviewed",
    "Accessibility checked",
    "Credentials protected",
    "Permissions reviewed",
    "Production build successful",
  ];
  return (
    <div className="verify-lab">
      <section className="bug-panel lab-panel">
        <div className="panel-kicker">
          <span>Isolated bug hunt simulation</span>
          <span>{fixed.length}/6 resolved</span>
        </div>
        <div className="bug-selector">
          {bugs.map((item, i) => (
            <button
              key={item.title}
              aria-pressed={i === selected}
              onClick={() => {
                setSelected(i);
                setChoice(null);
              }}
            >
              {fixed.includes(i) ? "✓" : `0${i + 1}`} {item.title}
            </button>
          ))}
        </div>
        <h3>{bug.title}</h3>
        <pre
          className={
            fixed.includes(selected) ? "repaired-example" : "broken-example"
          }
        >
          {fixed.includes(selected) ? bug.fixed : bug.broken}
        </pre>
        <p>Which change fixes the cause?</p>
        <div className="repair-choices">
          {bug.choices.map((item, i) => (
            <button
              key={item}
              onClick={() => {
                setChoice(i);
                if (i === bug.answer)
                  setFixed((old) =>
                    old.includes(selected) ? old : [...old, selected],
                  );
              }}
            >
              {item}
            </button>
          ))}
        </div>
        {choice !== null && (
          <p role="status">
            {choice === bug.answer
              ? "Correct. "
              : "That leaves the cause unresolved. "}
            {bug.why}
          </p>
        )}
        {fixed.length === 6 && (
          <strong role="status">
            All six repairs understood. Now repeat the corresponding checks in
            the real application.
          </strong>
        )}
      </section>
      <section className="readiness-panel lab-panel">
        <h3>Your production review</h3>
        <p className="lab-help">
          Manual review checklist. A tick is your record, not proof of an
          automated test.
        </p>
        {readiness.map((item) => (
          <button
            key={item}
            className={`check-row ${checks.includes(item) ? "checked" : ""}`}
            aria-pressed={checks.includes(item)}
            onClick={() =>
              setChecks((old) =>
                old.includes(item)
                  ? old.filter((x) => x !== item)
                  : [...old, item],
              )
            }
          >
            {checks.includes(item) ? "✓" : "○"} {item}
          </button>
        ))}
      </section>
    </div>
  );
}

const launchSteps = [
  [
    "Verify locally",
    "Run the project checks, build it, then inspect the production preview.",
    "npm run typecheck\nnpm run lint\nnpm run build\nnpm run preview",
  ],
  [
    "Initialize Git if needed",
    "Git creates a local version history. Run this only if this folder is not already a repository.",
    "git init",
  ],
  [
    "Commit the reviewed project",
    "Inspect the changes, exclude secrets and generated dependencies, then record a snapshot. Add reviewed paths explicitly.",
    'git status\ngit add <reviewed-file-paths>\ngit commit -m "Build verified CampusConnect MVP"',
  ],
  [
    "Push to GitHub",
    "Create your own repository, then connect its URL. Replace the angle-bracket placeholders before using these commands.",
    "git remote add origin <your-github-repository-url>\ngit push -u origin <your-branch>",
  ],
  [
    "Import into Vercel",
    "Import the GitHub repository. For Vite, use npm run build and dist as the output folder.",
    "",
  ],
  [
    "Configure settings securely",
    "This workshop requires no environment variables. Put real secrets only in private server settings. Browser-exposed VITE_ variables are public.",
    "",
  ],
  [
    "Deploy",
    "Start a deployment in your hosting account and inspect its build logs. This workshop does not create a real deployment.",
    "",
  ],
  [
    "Verify the live website",
    "Open the real production URL on another device and repeat search, filter, details, registration, keyboard, and mobile checks.",
    "",
  ],
  [
    "Collect feedback",
    "Ask a classmate to find and join an event. Observe without coaching, record confusion, then prioritize the next small improvement.",
    "",
  ],
];
export function LaunchWalkthrough() {
  const [step, setStep] = useState(0);
  return (
    <div className="launch-lab">
      <span className="simulation-tag">
        Deployment walkthrough simulation / no real deployment
      </span>
      <div className="launch-stations">
        {launchSteps.map(([title], i) => (
          <button
            key={title}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <span>{i + 1}</span>
            {title}
          </button>
        ))}
      </div>
      <div className="launch-instructions">
        <span className="mini-label">Step {step + 1} of 9</span>
        <h3>{launchSteps[step][0]}</h3>
        <p>{launchSteps[step][1]}</p>
        {launchSteps[step][2] && (
          <details>
            <summary>Example commands explained above</summary>
            <pre>{launchSteps[step][2]}</pre>
            <button
              className="secondary-button"
              onClick={() => copyText(launchSteps[step][2])}
            >
              Copy example commands
            </button>
          </details>
        )}
        <div className="hero-actions">
          <button
            className="secondary-button"
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            Previous step
          </button>
          <button
            className="primary-button"
            disabled={step === 8}
            onClick={() => setStep(step + 1)}
          >
            Next step
          </button>
        </div>
      </div>
      <div className="official-links">
        <a href={officialLinks.GitHub} target="_blank" rel="noreferrer">
          Official GitHub guide ↗
        </a>
        <a href={officialLinks.Vercel} target="_blank" rel="noreferrer">
          Official Vercel Vite guide ↗
        </a>
      </div>
    </div>
  );
}

export function ConnectionGuide() {
  const [checks, setChecks] = useSaved<number[]>(
    "wtc-connection-checks",
    [],
    isNumberArray,
  );
  const steps = [
    "Open the project folder in Antigravity",
    "Locate supported MCP configuration settings",
    "Configure Stitch using the official integration guide",
    "Authenticate through the supported mechanism",
    "Verify access to the intended project and screens",
    "Give the agent the approved documentation",
    "Reference the approved designs",
    "Ask the agent to audit its understanding before coding",
  ];
  return (
    <div className="connect-lab">
      <div className="connection-path">
        <span>Google Stitch</span>
        <i>↕ MCP</i>
        <span>Antigravity</span>
        <i>↕ Context</i>
        <span>Project documentation</span>
        <i>↕ Instructions</i>
        <span>Codebase</span>
        <p>{checks.length} of 8 simulated steps reviewed</p>
      </div>
      <section className="lab-panel checklist-panel">
        <span className="simulation-tag">
          Simulation / no authentication or external connection
        </span>
        {steps.map((step, i) => (
          <button
            className={`check-row ${checks.includes(i) ? "checked" : ""}`}
            aria-pressed={checks.includes(i)}
            key={step}
            onClick={() =>
              setChecks((old) =>
                old.includes(i) ? old.filter((x) => x !== i) : [...old, i],
              )
            }
          >
            {checks.includes(i) ? "✓" : i + 1} {step}
          </button>
        ))}
        <p className="warning-box">
          Never hardcode API keys in frontend code or commit credentials to
          GitHub. Grant only the access the task needs.
        </p>
        <div className="official-links">
          <a
            href={officialLinks["Stitch + Antigravity guide"]}
            target="_blank"
            rel="noreferrer"
          >
            Official Stitch + Antigravity codelab ↗
          </a>
          <a
            href={officialLinks["Antigravity MCP"]}
            target="_blank"
            rel="noreferrer"
          >
            Official MCP settings guide ↗
          </a>
        </div>
      </section>
    </div>
  );
}
