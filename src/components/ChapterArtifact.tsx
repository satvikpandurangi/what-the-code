import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Braces,
  FileText,
  ShieldCheck,
  GitBranch,
  Globe2,
} from "lucide-react";

export function ProductPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`product-preview ${compact ? "product-compact" : ""}`}
      aria-label="Design hierarchy example"
    >
      <div className="product-chrome">
        <div aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>Interface preview</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </div>
      <div className="product-body">
        <div className="product-intro">
          <div className="product-title">
            Make the next
            <br />
            step clear.
          </div>
          <p>Put the main action where people expect it.</p>
          <span className="preview-action">
            Continue <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
        <div className="preview-composition" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

const snippets = [
  ["Role", "What perspective should AI take?"],
  ["Context", "Who needs help, and why?"],
  ["Objective", "What result do you want?"],
  ["Requirements", "What must it include or do?"],
  ["Constraints", "What limits should it follow?"],
  ["Output", "What format should it return?"],
  ["Validation", "How will you check the result?"],
];
export function ChapterArtifact({
  chapter,
  step,
}: {
  chapter: number;
  step: number;
}) {
  const reduced = useReducedMotion();
  const transition = {
    duration: reduced ? 0 : 0.65,
    ease: [0.22, 1, 0.36, 1] as const,
  };
  return (
    <div className={`chapter-artifact artifact-${chapter}`} data-stage={step}>
      {chapter === 1 && (
        <div className="prompt-artifact">
          <div className="artifact-window-bar">
            <Braces size={16} />
            <span>Anatomy of a prompt</span>
            <span className="artifact-status">Draft</span>
          </div>
          <div className="rough-prompt">“Make this better.”</div>
          <div className="prompt-beam" />
          <div className="structured-prompt">
            {snippets.map(([label, value], i) => (
              <motion.div
                key={label}
                animate={{
                  opacity: 1,
                  x: i <= step * 2 ? 0 : 6,
                }}
                transition={transition}
              >
                <span>{label}</span>
                <strong>{value}</strong>
                {i <= step * 2 && <Check size={13} />}
              </motion.div>
            ))}
          </div>
          <div className="artifact-footnote">
            Replace ambiguity with context.
          </div>
        </div>
      )}
      {chapter === 2 && (
        <div className="scope-artifact">
          <div className="artifact-window-bar">
            <span>Prioritize the work</span>
            <span>v0.1</span>
          </div>
          <h3>Less, but useful.</h3>
          <p>A small scope creates room to get the important things right.</p>
          <div className="scope-features">
            {[
              "Define the outcome",
              "Outline the essential steps",
              "Agree on a success check",
              "Extra options",
              "Nice-to-have polish",
            ].map((label, i) => (
              <motion.div
                key={label}
                animate={{
                  opacity: 1,
                  x: i > 2 && step > 0 ? 10 : 0,
                }}
                transition={transition}
              >
                <span>
                  {i < 3 ? <Check size={15} /> : <span className="scope-dot" />}
                </span>
                {label}
                <small>{i < 3 ? "MVP" : "Later"}</small>
              </motion.div>
            ))}
          </div>
          <div className="scope-meter">
            <motion.div
              animate={{ width: step > 0 ? "60%" : "100%" }}
              transition={transition}
            />
          </div>
          <span className="artifact-footnote">
            The smallest version that actually helps.
          </span>
        </div>
      )}
      {chapter === 3 && (
        <motion.div
          className={`design-artifact ${step === 0 ? "is-wireframe" : ""}`}
          data-design-step={step}
          animate={{
            rotateY: reduced ? 0 : step === 0 ? -9 : 0,
            rotateX: reduced ? 0 : step === 0 ? 5 : 0,
          }}
          transition={transition}
        >
          <div className="design-swatch-row">
            <span>Make the next action obvious.</span>
            <div>
              <i />
              <i />
              <i />
            </div>
          </div>
          <ProductPreview compact />
          <div className="design-ruler">
            <span>Type</span>
            <span>Space</span>
            <span>Contrast</span>
            <span>Purpose</span>
          </div>
        </motion.div>
      )}
      {chapter === 4 && (
        <div className="architecture-artifact">
          <div className="artifact-window-bar">
            <span>Follow a request</span>
            <span>↓</span>
          </div>
          <div className="architecture-depth">
            {[
              ["Interface", "What people interact with"],
              ["API / backend", "Where shared rules live"],
              ["Database", "Where shared data lives"],
            ].map(([title, subtitle], i) => (
              <motion.div
                key={title}
                className={`depth-layer depth-${i}`}
                data-active={i === Math.min(step, 2)}
                animate={{
                  y: reduced ? 0 : (i - 1) * (step > 0 ? 24 : 8),
                  opacity: 1,
                  rotateX: reduced ? 0 : 14,
                  rotateY: reduced ? 0 : -12,
                }}
                transition={transition}
              >
                <span>0{i + 1}</span>
                <strong>{title}</strong>
                <small>{subtitle}</small>
              </motion.div>
            ))}
          </div>
          <p className="architecture-local">Interface → API → data</p>
        </div>
      )}
      {chapter === 5 && (
        <div className="docs-artifact">
          <div className="artifact-window-bar">
            <FileText size={15} />
            <span>Shared memory, written down.</span>
          </div>
          <div className="document-stack">
            {["PRD.md", "DESIGN_SYSTEM.md", "ARCHITECTURE.md", "TASKS.md"].map(
              (name, i) => (
                <motion.div
                  className="document-sheet"
                  key={name}
                  animate={{
                    y: i * 14,
                    x: reduced ? 0 : (i - step) * 7,
                    rotate: reduced ? 0 : (i - step) * 2,
                    opacity: 1,
                    zIndex: i === step ? 5 : 4 - i,
                  }}
                  transition={transition}
                >
                  <span>
                    <FileText size={15} />
                    {name}
                  </span>
                  <strong>
                    {
                      [
                        "The problem worth solving.",
                        "A visual language to build with.",
                        "Decisions behind the interface.",
                        "Evidence before checkmarks.",
                      ][i]
                    }
                  </strong>
                  <div className="document-lines">
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                  <small>Shared reference</small>
                </motion.div>
              ),
            )}
          </div>
        </div>
      )}
      {chapter === 6 && (
        <div className="context-artifact">
          <div className="artifact-window-bar">
            <span>Tools need context. Context needs care.</span>
          </div>
          {[
            ["Antigravity", "Open your project workspace"],
            ["Stitch MCP", "Install and authenticate in MCP settings"],
            ["Access check", "List projects and fetch approved screens"],
            ["Handoff", "Share Markdown and design references"],
          ].map(([title, body], i) => (
            <div className="context-stop" key={title}>
              <motion.span
                animate={{ backgroundColor: i <= step ? "#a8a3ff" : "#252631" }}
                transition={transition}
              />
              <div>
                <strong>{title}</strong>
                <p>{body}</p>
              </div>
              {i <= step && <Check size={15} />}
            </div>
          ))}
          <span className="artifact-footnote">
            MCP is the Model Context Protocol. Store keys in supported settings
            and keep them out of prompts and Git.
          </span>
        </div>
      )}
      {chapter === 7 && (
        <div className="code-artifact">
          <div className="artifact-window-bar">
            <Braces size={15} />
            <span>One useful piece at a time.</span>
            <span>App.tsx</span>
          </div>
          <pre>
            <span className="code-muted">{"// Review one behavior\n"}</span>
            <span className="code-purple">{"const "}</span>
            {"valid = input.trim().length > 0;\n\n"}
            <span className="code-purple">{"return "}</span>
            {'valid ? "Continue" : "Enter a value";'}
          </pre>
          <div className="build-evidence">
            {[
              "Audit docs and approve the plan",
              "Initialize and implement screens",
              "Connect the required interactions",
              "Review and verify the phase",
            ].map((label, i) => (
              <motion.span
                key={label}
                animate={{ opacity: 1 }}
                transition={transition}
              >
                {i <= step ? (
                  <Check size={13} />
                ) : (
                  <span className="scope-dot" />
                )}
                {label}
              </motion.span>
            ))}
          </div>
        </div>
      )}
      {chapter === 8 && (
        <div className="qa-artifact">
          <div className="artifact-window-bar">
            <ShieldCheck size={16} />
            <span>Confidence needs evidence.</span>
          </div>
          <h3>
            Looks right.
            <br />
            Now prove it.
          </h3>
          {[
            "Core flows, invalid inputs, and errors",
            "Mobile layouts and visual consistency",
            "Logs inspected and failures retested",
            "Credentials, permissions, and production build",
          ].map((label, i) => (
            <motion.div
              key={label}
              className="qa-check"
              animate={{ opacity: 1 }}
              transition={transition}
            >
              <span>
                {i <= step ? (
                  <Check size={14} />
                ) : (
                  <span className="scope-dot" />
                )}
              </span>
              <strong>{label}</strong>
              <small>{i <= step ? "PASS" : "TO CHECK"}</small>
            </motion.div>
          ))}
          <div className="qa-status">
            {step + 1} of 4 example checks reviewed
          </div>
        </div>
      )}
      {chapter === 9 && (
        <div className="ship-artifact">
          <div className="artifact-window-bar">
            <GitBranch size={15} />
            <span>From version to release</span>
          </div>
          <div className="launch-address">
            <span className="address-dot" />
            example.com
            <ArrowUpRight size={15} />
          </div>
          <div className="launch-miniature">
            <div className="release-preview">
              <Globe2 size={46} strokeWidth={1.4} aria-hidden="true" />
              <strong>Live version</strong>
            </div>
          </div>
          <div className="shipping-path">
            {["Commit", "GitHub", "Vercel", "Smoke test"].map((label, i) => (
              <motion.span
                key={label}
                animate={{ opacity: 1 }}
                transition={transition}
              >
                {i <= step ? <Check size={12} /> : null}
                {label}
              </motion.span>
            ))}
          </div>
          <p className="artifact-footnote">
            Verify the live version before sharing it.
          </p>
        </div>
      )}
    </div>
  );
}
