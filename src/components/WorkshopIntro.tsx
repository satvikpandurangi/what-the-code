import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Presentation } from "lucide-react";
import "./workshop-intro.css";

export function WorkshopIntro({
  logo,
  onPresent,
}: {
  logo: string;
  onPresent: () => void;
}) {
  const intro = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: intro,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 144]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const fade = useTransform(scrollYProgress, [0, 0.95], [1, 0.28]);

  return (
    <section
      className="workshop-intro"
      id="workshop-intro"
      ref={intro}
      aria-labelledby="intro-title"
    >
      <div className="workshop-intro-top">
        <span className="workshop-intro-brand">
          <img src={logo} alt="" /> Developer’s Club
        </span>
        <a href="#workshop">
          Skip intro <ArrowUpRight size={15} />
        </a>
      </div>
      <motion.div
        className="workshop-intro-art"
        aria-hidden="true"
        style={reduced ? undefined : { y: drift, scale, opacity: fade }}
      >
        <motion.img
          className="workshop-intro-sculpture"
          src="/assets/images/code-sculpture.png"
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          initial={reduced ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        />
      </motion.div>
      <div className="workshop-intro-copy">
        <p className="workshop-intro-kicker">An interactive workshop</p>
        <h1 id="intro-title">
          {["WHAT", "THE CODE?!"].map((line, index) => (
            <span key={line}>
              <motion.span
                initial={reduced ? false : { y: "108%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.82,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <p>How AI and software work together.</p>
        <div className="workshop-intro-actions">
          <a className="journey-start" href="#workshop">
            Start the journey <ArrowDown size={16} />
          </a>
          <button className="secondary-button" onClick={onPresent}>
            <Presentation size={16} /> Presentation mode
          </button>
        </div>
      </div>
      <div className="workshop-intro-footer">
        <span>AI and software fundamentals</span>
        <a href="#workshop">
          Scroll to explore <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}
