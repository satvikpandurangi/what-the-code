import {
  ScrollWorkshop,
  type JourneyChapter,
} from "./components/ScrollWorkshop";
import { conceptResources } from "./content/concepts";
import { Notice } from "./components/Learning";
import { saveStored, useOverlayAccessibility } from "./lib/browser";
import { useEffect, useState } from "react";

const chapters: JourneyChapter[] = [
  {
    id: 1,
    label: "01",
    name: "Discover",
    act: "Act I — Think",
    title: "Everything starts with an idea.",
    summary: "Start with the problem. Then decide how AI can help.",
    topics: ["AI & LLMs", "Agents", "Vibe coding", "Prompting"],
    accent: "#69a9ff",
    marker: "INPUT",
  },
  {
    id: 2,
    label: "02",
    name: "Plan",
    act: "Act I — Think",
    title: "A great product begins with a great plan.",
    summary: "Agree on the outcome and what counts as done.",
    topics: ["MVP", "PRD", "User stories", "Priorities"],
    accent: "#7fe0c1",
    marker: "SCOPE",
  },
  {
    id: 3,
    label: "03",
    name: "Design",
    act: "Act II — Define",
    title: "Make it useful. Make it beautiful.",
    summary: "Make the next action clear and accessible.",
    topics: ["UI / UX", "Hierarchy", "Accessibility", "Stitch"],
    accent: "#ffd27a",
    marker: "SHAPE",
  },
  {
    id: 4,
    label: "04",
    name: "Architect",
    act: "Act II — Define",
    title: "Discover what happens behind the screen.",
    summary: "Follow information from the screen to the data and back.",
    topics: ["Frontend", "APIs", "Data", "Auth"],
    accent: "#b3a1ff",
    marker: "SYSTEM",
  },
  {
    id: 5,
    label: "05",
    name: "Document",
    act: "Act III — Prepare",
    title: "Write down what matters.",
    summary: "Keep decisions, constraints, and reasons in one place.",
    topics: ["Markdown", "Tasks", "Knowledge", "Phases"],
    accent: "#f29aab",
    marker: "MEMORY",
  },
  {
    id: 6,
    label: "06",
    name: "Connect",
    act: "Act III — Prepare",
    title: "Connect your tools. Empower your agent.",
    summary: "Give tools a clear purpose and limited access.",
    topics: ["MCP", "Antigravity", "Permissions", "Context"],
    accent: "#70d6f9",
    marker: "CONTEXT",
  },
  {
    id: 7,
    label: "07",
    name: "Build",
    act: "04 / Execution",
    title: "Turn imagination into implementation.",
    summary: "Small changes make mistakes easier to find and fix.",
    topics: ["Implementation", "Iteration", "Storage", "Review"],
    accent: "#b9ef75",
    marker: "EXECUTE",
  },
  {
    id: 8,
    label: "08",
    name: "Verify",
    act: "04 / Execution",
    title: "Check what actually happens.",
    summary: "Use evidence to check the expected path and the edge cases.",
    topics: ["Testing", "Errors", "Security", "Quality"],
    accent: "#ff9f6e",
    marker: "PROVE",
  },
  {
    id: 9,
    label: "09",
    name: "Launch",
    act: "04 / Execution",
    title: "What happens after release?",
    summary: "Verify the live version and learn from real use.",
    topics: ["Git", "GitHub", "Vercel", "Feedback"],
    accent: "#72b4ff",
    marker: "SHIP",
  },
];

function readNumberArray(key: string): number[] {
  try {
    const saved = localStorage.getItem(key);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed)
      ? [
          ...new Set(
            parsed.filter(
              (value): value is number =>
                typeof value === "number" &&
                Number.isInteger(value) &&
                value >= 1 &&
                value <= 9,
            ),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}

function downloadText(filename: string, content: string): void {
  const link = document.createElement("a");
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  link.href = url;
  link.download = filename;
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1)
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeZip(files: Record<string, string>): Blob {
  const encoder = new TextEncoder();
  const locals: Uint8Array[] = [];
  const centrals: Uint8Array[] = [];
  let offset = 0;
  let count = 0;
  for (const [name, content] of Object.entries(files)) {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(content);
    const crc = crc32(data);
    const local = new Uint8Array(30 + nameBytes.length + data.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 0, true);
    localView.setUint32(14, crc, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, nameBytes.length, true);
    localView.setUint16(28, 0, true);
    local.set(nameBytes, 30);
    local.set(data, 30 + nameBytes.length);
    locals.push(local);
    const central = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(central.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 0, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    central.set(nameBytes, 46);
    centrals.push(central);
    offset += local.length;
    count += 1;
  }
  const centralSize = centrals.reduce((total, item) => total + item.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, count, true);
  endView.setUint16(10, count, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);
  return new Blob(
    [...locals, ...centrals, end].map((part) => new Uint8Array(part).buffer),
    { type: "application/zip" },
  );
}

function App() {
  useOverlayAccessibility();
  const [completed, setCompleted] = useState<number[]>(() =>
    readNumberArray("wtc-completed"),
  );
  useEffect(() => saveStored("wtc-completed", completed), [completed]);
  const reset = () => {
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith("wtc-"))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      /* Session state still resets on reload. */
    }
    location.href = location.pathname;
  };
  const downloadAll = () => {
    const url = URL.createObjectURL(makeZip(conceptResources));
    const link = document.createElement("a");
    link.href = url;
    link.download = "what-the-code-resources.zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <>
      <Notice />
      <ScrollWorkshop
        chapters={chapters}
        completed={completed}
        onComplete={(id) =>
          setCompleted((current) =>
            current.includes(id) ? current : [...current, id],
          )
        }
        download={downloadText}
        downloadAll={downloadAll}
        onReset={reset}
      />
    </>
  );
}

export default App;
