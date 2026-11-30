export type Lesson = {
  title: string;
  body: string;
  example: string;
  question: string;
  answer: string;
};
const lesson = (
  title: string,
  body: string,
  example: string,
  question: string,
  answer: string,
): Lesson => ({ title, body, example, question, answer });
export const learning: Lesson[][] = [
  [
    lesson(
      "AI is a useful assistant. You keep the judgment.",
      "Artificial intelligence is software that performs tasks such as recognizing patterns or generating text. A large language model (LLM) interprets and generates language from learned patterns. It can invent convincing but incorrect answers.",
      "Ask for five ways to find campus events, then check whether each would actually help students.",
      "Can a confident AI answer still be wrong?",
      "Yes. Check facts, behavior, and assumptions against evidence.",
    ),
    lesson(
      "A chatbot replies. An agent can act.",
      "An agent combines a model, context, tools, and feedback to work through tasks. A chatbot mainly exchanges messages. An agent with permission can inspect files, edit code, run tests, and use the results to adjust its next step.",
      "Input: build event search. Context: PRD. Model: proposes changes. Tools: editor and test runner. Output: search UI. Feedback: a failing empty-state test.",
      "What lets an agent check its own work?",
      "Tools and feedback, followed by human review.",
    ),
    lesson(
      "Give the prompt a definition of done.",
      "Structured prompting has seven parts: Role, Context, Objective, Requirements, Constraints, Output, Validation. Specific constraints narrow choices; validation makes success observable. Vibe coding uses natural-language instructions, experiments, and iteration to build software.",
      "Instead of “make a college website”, ask for searchable CampusConnect events, no backend, local persistence, and tests for invalid email.",
      "Which part tells the agent how to prove success?",
      "Validation. For example, search for music and inspect the matching events.",
    ),
    lesson(
      "Find a problem before choosing a feature.",
      "Describe the problem, the people affected, why it matters, and the proposed solution. AI can help explore options; people decide what is useful, ethical, and worth building.",
      "Students miss events because announcements are scattered. CampusConnect gives students one place to discover and register.",
      "Who is the first version for?",
      "Students trying to find and join college events, rather than every possible campus user.",
    ),
  ],
  [
    lesson(
      "Write the product agreement.",
      "A Product Requirements Document (PRD) explains the problem, audience, goals, scope, requirements, and acceptance criteria. Functional requirements describe behavior. Non-functional requirements describe qualities such as accessibility, speed, and privacy.",
      "Functional: filter events by category. Non-functional: operate the filter by keyboard on a phone.",
      "Is keyboard access a feature or a quality requirement?",
      "A non-functional requirement that must still be tested.",
    ),
    lesson(
      "Small enough to finish. Useful enough to matter.",
      "A Minimum Viable Product (MVP) is the smallest useful version that solves the core problem. Prioritize Must, Should, Could, and Won’t Have Yet. Deferring a feature protects time for the essential journey.",
      "Keep event listing, search, category filters, and registration. Defer payments and AI recommendations until evidence justifies them.",
      "Does the MVP need a payment gateway?",
      "No. Discovering and registering for free college events solves the first problem.",
    ),
    lesson(
      "Write requirements from the student’s side.",
      "A user story describes who wants what and why. Acceptance criteria are concrete checks that must pass. Avoid “works well”; write an input and expected result.",
      "As a student, I want to filter Technology events so I can find relevant workshops. Given Technology is selected, only Technology events appear.",
      "How would you test the filter?",
      "Select Technology and confirm every visible event has that category; then clear it.",
    ),
    lesson(
      "Walk the whole journey.",
      "A user journey connects steps, questions, and outcomes. Plan the happy path and alternatives such as no matches, invalid input, or a returning registration.",
      "Open → browse → filter → details → register → confirmation. If there are no matches, suggest another search.",
      "What closes the registration loop?",
      "A clear confirmation and a way to find the saved registration later.",
    ),
  ],
  [
    lesson(
      "UI is what you see. UX is the whole experience.",
      "User interface (UI) means controls, colors, type, and layout. User experience (UX) includes whether people can understand and finish their goal. A wireframe is a rough layout used to test structure before polishing appearance.",
      "A beautiful event card is UI. Finding the right event and registering without confusion is UX.",
      "Can an attractive screen have poor UX?",
      "Yes. An unlabeled action or confusing flow can block the student.",
    ),
    lesson(
      "Design a system, then a screen.",
      "Visual hierarchy shows what matters first. Typography establishes readable sizes and roles. Color conveys meaning with text as well. Consistent spacing groups related items. A design system records reusable tokens, components, and interaction rules.",
      "Event title first, date and venue next, then a clearly labeled View details button. Repeat an 8px spacing rhythm.",
      "Why keep button labels consistent?",
      "Students can recognize an action without relearning each screen.",
    ),
    lesson(
      "A phone and a keyboard are design inputs.",
      "Responsive design adapts to available width. Accessibility includes semantic headings, sufficient contrast, readable text, visible focus, keyboard operation, labeled fields, and understandable errors. Never communicate state by color alone.",
      "CampusConnect cards stack on a phone. An invalid email produces text beside the form, and focus remains visible.",
      "What makes a color-only error insufficient?",
      "People who cannot distinguish the colors still need a readable explanation.",
    ),
    lesson(
      "Generate drafts. Review deliberately.",
      "Google Stitch can help explore interface designs. Describe the screens, generate a draft, review it, refine it, check consistency and accessibility, then approve the final system. These workshop screens are illustrative; no Stitch connection runs here.",
      "Ask for event listing, detail, registration, confirmation, and empty states in desktop and mobile layouts.",
      "When is a generated screen ready to build?",
      "After it agrees with the requirements and passes usability and accessibility review.",
    ),
  ],
  [
    lesson(
      "The browser is the front door.",
      "The frontend is the interface running in the browser. A backend is server software enforcing shared rules. Client-server architecture separates a requesting client from a responding server. An API is a defined way for software to request data or actions.",
      "Like a restaurant: frontend is the menu, API is the order format, backend is the kitchen.",
      "Should browser code enforce secret server rules?",
      "No. Users control their browser; trusted rules belong on a server.",
    ),
    lesson(
      "Choose where the data lives.",
      "A database stores structured shared data. localStorage stores strings for one browser and origin and may be cleared. File storage holds objects such as posters. Authentication establishes identity; authorization decides what that identity may do.",
      "Local registrations stay on this browser. A campus-wide registration list requires a backend and database. Posters may need file storage.",
      "Will a local registration appear on another phone?",
      "No. localStorage is not a shared database.",
    ),
    lesson(
      "Start with the simplest suitable stack.",
      "This workshop uses React, TypeScript, Vite, and localStorage. Hosting serves the built website. A real multi-user version adds an API/backend and database; authentication and file storage are optional when the product needs them.",
      "Routes or views: event list, details, registration, saved registrations. Flow: input → React state → validation → localStorage → rendered confirmation.",
      "Does every site need authentication?",
      "No. Add it only when identity is required by the product.",
    ),
    lesson(
      "A request has an observable response.",
      "An API request specifies an action and parameters. A response carries data or an error. JSON is a text format for structured values. The request viewer here is an educational simulation using local event data.",
      "GET /api/events?category=Technology → an object containing matching events. Test empty and error cases in a real API.",
      "What should happen if the server is unavailable?",
      "Show an understandable error and offer a retry; never invent success.",
    ),
  ],
  [
    lesson(
      "Give the project a shared memory.",
      "Markdown is plain text with lightweight formatting. README explains setup and purpose. PRD records requirements. USER_FLOWS describes journeys. DESIGN_SYSTEM records visual and interaction rules.",
      "An agent can reread the agreed CampusConnect scope instead of guessing from an old chat.",
      "Why is documentation useful after the first prompt?",
      "It preserves decisions and reduces repeated explanations and accidental scope changes.",
    ),
    lesson(
      "Make technical decisions explicit.",
      "ARCHITECTURE describes components and data flow. TASKS records measurable phases. AGENTS tells coding agents how to work. Together these documents reduce contradictory assumptions and unnecessary features.",
      "ARCHITECTURE says local data only; TASKS says prove a registration survives reload before marking persistence done.",
      "What resolves conflicting instructions?",
      "Identify the conflict and obtain an agreed decision before implementing it.",
    ),
    lesson(
      "A checkbox is a claim that needs evidence.",
      "Implement in six phases: initialize, design system, screens and navigation, functionality, verification, deployment. Each phase needs a visible result and a repeatable check. Do not mark a future deployment complete.",
      "For forms: blank name fails, malformed email fails, valid registration confirms, reload preserves it.",
      "When should a task be checked?",
      "Only after its acceptance criteria have been verified.",
    ),
    lesson(
      "Hand over a coherent blueprint.",
      "Read the docs together, check consistency, and give the agent the approved versions. Keep resource files editable. Updating requirements should also update user flows, tasks, and tests where affected.",
      "If payments are removed from the PRD, remove their screens and tasks too.",
      "What makes a document actionable?",
      "Specific behavior, boundaries, and acceptance criteria that another person can check.",
    ),
  ],
  [
    lesson(
      "An agentic environment brings tools together.",
      "Google Antigravity is an agentic development environment. An environment gives agents access to code, context, and supported tools. Access is bounded by the permissions you grant; more access is not automatically better.",
      "Open the CampusConnect folder and share only its approved docs and designs.",
      "Why choose the project folder carefully?",
      "It limits the files and context available to the agent.",
    ),
    lesson(
      "MCP is a common connection language.",
      "Model Context Protocol (MCP) is a standardized way for AI applications to access supported tools and resources. It is like a common connector, not the AI model itself and not a guarantee that a tool is trustworthy.",
      "Stitch → supported MCP connection → Antigravity → approved docs → codebase. This visual is a simulation.",
      "Does clicking this checklist authenticate Stitch?",
      "No. Real authentication must happen through the supported official workflow.",
    ),
    lesson(
      "Connect using current official instructions.",
      "Open the project, locate supported MCP settings, configure the Stitch integration using official instructions, authenticate, verify the intended project and screens, share docs and design references, then ask for an understanding audit.",
      "Before coding, ask the agent to name the selected Stitch project, approved screens, MVP scope, and missing requirements.",
      "How do you check that the right project is connected?",
      "Inspect the actual project and screens returned by the tool; do not trust a checked box.",
    ),
    lesson(
      "Permission is a product decision.",
      "Authentication proves identity; permissions limit actions. Use least privilege and review tool requests. Never hardcode secrets in frontend code or commit them to GitHub. Browser environment variables bundled into an app are visible to users.",
      "Use private server configuration for a secret API key. A static demo needs no API key.",
      "Is a secret safe just because its variable starts with VITE_?",
      "No. Client-exposed variables become part of the browser bundle.",
    ),
  ],
  [
    lesson(
      "Start by reading, then propose a plan.",
      "Ask the agent to read approved documentation and designs, identify conflicts and missing requirements, propose an implementation plan, and wait for review before coding. A clear plan makes the scope reviewable.",
      "Approve an event-listing phase before asking for registration and persistence.",
      "Why review the plan first?",
      "It catches misunderstandings before they become code.",
    ),
    lesson(
      "Implement in small, verifiable phases.",
      "Initialize the project, implement design tokens, build screens and navigation, connect behavior and storage, test each phase, and review changes before proceeding. The agent conversation below is simulated; the application controls are real.",
      "The build simulator progressively enables layout, navigation, cards, search, filters, registration, and persistence.",
      "What should happen after a phase fails its test?",
      "Fix the failure and rerun the check before building the next phase.",
    ),
    lesson(
      "State is the interface’s working memory.",
      "A component is a reusable interface piece. State stores current values. Events such as typing or clicking update state and rerender the view. Validation checks an input before it changes saved data.",
      "Search text and category combine to derive a filtered event list. A registration writes only after validation.",
      "Should search overwrite the source event list?",
      "No. Derive matching results so clearing the search restores all events.",
    ),
    lesson(
      "Persist the result, then prove it.",
      "Serialize local data as JSON, restore it safely, and handle missing or corrupted storage. Keep the workshop free of personal-data requirements: use an invented name and an example.test email in the demo.",
      "Register, inspect the saved list, reload, and confirm the same event remains. It is still only local to this browser.",
      "How do you verify persistence?",
      "Reload and inspect the restored registration rather than relying on a success message.",
    ),
  ],
  [
    lesson(
      "Test the behavior people depend on.",
      "Functional testing checks inputs against expected results. Try search, combined filters, details, valid submission, duplicate submission, and persistence. Test empty states, loading states, errors, and invalid inputs as well as the happy path.",
      "Search for an impossible term: show No events found with a recovery suggestion.",
      "Why test an empty list?",
      "It is a normal outcome that still needs a usable next step.",
    ),
    lesson(
      "Debug one explanation at a time.",
      "Debugging means reproducing a problem, isolating its cause, testing an explanation, fixing it, and rerunning the check. Logs reveal execution details, but must avoid secrets and personal information.",
      "If a Music filter shows Technology events, inspect the predicate and check category equality before changing the interface.",
      "Is changing random code a good debugging strategy?",
      "No. Reproduce and isolate the failing layer first.",
    ),
    lesson(
      "Quality includes access and safety.",
      "Check mobile responsiveness, visual consistency, keyboard access, focus, readable errors, input validation, security, and permissions. Keep deliberately broken examples isolated from the real app.",
      "A simulated exposed credential must be unmistakably fake. Fix a broken navigation action by wiring it to a real destination.",
      "Can frontend validation replace server validation?",
      "No. A real server must validate untrusted requests independently.",
    ),
    lesson(
      "Build success is necessary, not sufficient.",
      "A production build compiles and bundles assets for hosting. It catches a different class of issues from TypeScript, lint, and browser tests. Inspect the built app as well as the development server.",
      "Run typecheck, lint, build, then inspect search and registration in the production preview.",
      "Does a successful build prove every button works?",
      "No. Browser behavior still needs direct checks.",
    ),
  ],
  [
    lesson(
      "Save a history you can explain.",
      "Git records versions. A repository contains the project and history. A commit is a named snapshot. GitHub hosts repositories so collaborators and hosting services can access them. Inspect changes and exclude secrets before committing.",
      "Commit a verified CampusConnect phase with a message explaining its behavior.",
      "Does a commit put the website on the internet?",
      "No. It records project history; deployment is a separate action.",
    ),
    lesson(
      "From local files to a live URL.",
      "Verify locally, initialize Git if needed, commit, push to GitHub, import into Vercel, securely configure required settings, deploy, verify the production URL, and collect feedback. This walkthrough performs no real deployment.",
      "For this Vite app, build with npm run build and serve the dist output. No backend or paid API is needed.",
      "What does hosting do?",
      "It serves the built application so a browser can load it from a URL.",
    ),
    lesson(
      "Check the real link.",
      "A production URL is the address of the deployed site. Test the live site on another device: assets, routes, forms, storage, keyboard controls, and mobile layout. Keep server secrets private and remember that browser code is public.",
      "Send yourself the live CampusConnect URL and repeat the core journey; local registrations will not travel to the other device.",
      "What is the final deployment check?",
      "Open the actual production URL and repeat the core user journey.",
    ),
    lesson(
      "Shipped is the start of learning.",
      "User feedback tells you what to improve. Observe a real task, ask what was confusing, prioritize the next change, and repeat verification. Continuous improvement is a loop from evidence to the next small version.",
      "Ask a classmate to find a Technology event without coaching them. Watch where they hesitate.",
      "What should guide the next feature?",
      "Evidence from users and the core problem, rather than a longer feature wishlist.",
    ),
  ],
];

export const agentInstruction =
  "Read the approved documentation and Stitch designs. Identify conflicts and propose an implementation plan before coding. Implement one approved phase at a time, test the result, update TASKS.md only for verified work, and summarize changes before proceeding.";
export const stitchPrompt =
  "Design CampusConnect for college students who miss scattered event announcements. Create event listing, details, search and category filters, registration, confirmation, and saved-registration screens. Include empty and invalid-input states, desktop and mobile layouts, keyboard focus, readable contrast, and consistent typography and spacing. Use a dark interface with clear event dates and labeled actions. Provide a reusable design system. No payments or AI recommendations in the MVP.";
export const officialLinks = {
  Stitch: "https://stitch.withgoogle.com/",
  "Stitch + Antigravity guide":
    "https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch",
  "Antigravity MCP": "https://antigravity.google/docs/mcp",
  GitHub:
    "https://docs.github.com/en/get-started/start-your-journey/hello-world",
  Vercel: "https://vercel.com/docs/frameworks/frontend/vite",
};
export const checkpointQuestions = learning.map((lessons) => {
  const item = lessons[2];
  return {
    question: item.question,
    options: [
      item.answer,
      "Trust the generated result without checking.",
      "Add more features before reviewing the result.",
    ],
    answer: 0,
    explanation: item.answer,
  };
});
export const glossary = learning
  .flat()
  .map((item) => ({ term: item.title, definition: item.body }));
