import { useEffect, useState } from "react";
import {
  agentInstruction,
  checkpointQuestions,
  learning,
} from "../content/workshop";
import { copyText, isStringRecord, useSaved } from "../lib/browser";

export function LessonReader({ chapter }: { chapter: number }) {
  return (
    <div className="lesson-reader">
      <div className="lesson-intro">
        <span className="mini-label">Understand the stage</span>
        <h3>
          {
            [
              "Think clearly before you prompt.",
              "Make the scope visible.",
              "Shape the student experience.",
              "Follow the data.",
              "Write the shared memory.",
              "Give tools the right context.",
              "Build, inspect, repeat.",
              "Replace confidence with evidence.",
              "Put the idea into the world.",
            ][chapter - 1]
          }
        </h3>
      </div>
      <div className="lesson-list">
        {learning[chapter - 1].map((lesson, index) => (
          <details key={lesson.title} open={index === 0}>
            <summary>
              <span>0{index + 1}</span>
              {lesson.title}
            </summary>
            <p>{lesson.body}</p>
            <blockquote>
              <span>CampusConnect</span>
              {lesson.example}
            </blockquote>
          </details>
        ))}
      </div>
    </div>
  );
}

export function Checkpoint({
  chapter,
  complete,
  onComplete,
}: {
  chapter: number;
  complete: boolean;
  onComplete: () => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const item = checkpointQuestions[chapter - 1];
  // Rotate the correct option so learning is required rather than always choosing the first.
  const options = item.options.map((_, i) => item.options[(i + chapter) % 3]);
  return (
    <section
      className="checkpoint"
      aria-label={`Chapter ${chapter} knowledge checkpoint`}
    >
      <div>
        <span className="mini-label">
          Checkpoint / {complete ? "Passed" : "Check your understanding"}
        </span>
        <h3>{item.question}</h3>
      </div>
      <div>
        {options.map((option, i) => (
          <button
            key={option}
            className={
              selected === i
                ? option === item.options[0]
                  ? "correct"
                  : "incorrect"
                : ""
            }
            onClick={() => {
              setSelected(i);
              if (option === item.options[0]) onComplete();
            }}
          >
            {option}
          </button>
        ))}
        {selected !== null && (
          <p role="status">
            {options[selected] === item.options[0]
              ? "Correct. "
              : "Try again. "}
            {item.explanation}
          </p>
        )}
      </div>
    </section>
  );
}

export function ProblemDiscovery() {
  const [values, setValues] = useSaved<Record<string, string>>(
    "wtc-idea",
    {},
    isStringRecord,
  );
  const labels = [
    "What problem are you solving?",
    "Who experiences this problem?",
    "Why does it matter?",
    "What solution are you proposing?",
  ];
  return (
    <section className="problem-discovery lab-panel">
      <div>
        <span className="mini-label">Your turn / saved on this browser</span>
        <h3>Start with something that matters.</h3>
        <p>
          Describe a problem you have actually seen. No personal information
          needed.
        </p>
        <output>
          {labels.every((key) => values[key]?.trim())
            ? `${values[labels[1]]} experience ${values[labels[0]]}. It matters because ${values[labels[2]]}. Our proposed solution: ${values[labels[3]]}.`
            : "Complete the four fields to create your idea statement."}
        </output>
      </div>
      <div>
        {labels.map((label) => (
          <label className="field-label" key={label}>
            <span>{label}</span>
            <textarea
              value={values[label] || ""}
              onChange={(e) =>
                setValues({ ...values, [label]: e.target.value })
              }
            />
          </label>
        ))}
      </div>
    </section>
  );
}

export function AgentInstruction({ download }: { download: () => void }) {
  return (
    <section className="agent-instruction">
      <span className="mini-label">Keep this instruction close</span>
      <h3>Give your agent a working agreement.</h3>
      <pre>{agentInstruction}</pre>
      <div className="hero-actions">
        <button
          className="primary-button"
          onClick={() => copyText(agentInstruction)}
        >
          Copy instruction
        </button>
        <button className="secondary-button" onClick={download}>
          Download AGENTS.md
        </button>
      </div>
      <details>
        <summary>Why each instruction matters</summary>
        <p>
          Read approved sources: ground the work in decisions. Identify
          conflicts and plan: expose assumptions before edits. Work in phases:
          keep review manageable. Test: obtain evidence. Update TASKS.md: record
          only proven progress. Summarize: make the next decision clear.
        </p>
      </details>
    </section>
  );
}

export function Notice() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    const handler = (e: Event) => setMessage((e as CustomEvent<string>).detail);
    window.addEventListener("wtc-notice", handler);
    return () => window.removeEventListener("wtc-notice", handler);
  }, []);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 6000);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <div className="notice" role="status">
      {message}
    </div>
  );
}

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      setProgress(total > 0 ? Math.round((scrollY / total) * 100) : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div
      className="reading-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}
