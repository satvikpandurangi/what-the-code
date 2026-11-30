export const concepts = [
  [
    [
      "Start with a need",
      "Identify a real problem, the people affected, and a proposed solution.",
      "Problem",
      "Target users",
    ],
    [
      "Structure the prompt",
      "Specify role, context, objective, requirements, constraints, output, and validation.",
      "Prompt",
      "Validation",
    ],
    [
      "Meet the LLM",
      "A large language model predicts text. Check its answers against evidence.",
      "LLM",
      "Evidence",
    ],
    [
      "Agents and vibe coding",
      "Agents use tools. Vibe coding means directing AI conversationally and testing what it makes.",
      "Agent",
      "Vibe coding",
    ],
  ],
  [
    [
      "Define the MVP",
      "Prioritize the smallest useful version. Rank essentials before optional features.",
      "MVP",
      "Feature priorities",
    ],
    [
      "Specify what it must do",
      "Functional requirements describe behavior. Non-functional requirements describe qualities like speed and accessibility.",
      "Requirements",
      "Quality",
    ],
    [
      "Map the user's journey",
      "Write user stories and map the steps people take toward a goal.",
      "User stories",
      "User journeys",
    ],
    [
      "Make success testable",
      "Write acceptance criteria. Generate PRD.md and USER_FLOWS.md, then review both.",
      "Acceptance criteria",
      "Planning files",
    ],
  ],
  [
    [
      "UI, UX, and wireframes",
      "UI is the interface. UX is how it feels to use. Wireframes sketch the layout.",
      "UI",
      "UX",
    ],
    [
      "Make it readable",
      "Choose typography, colors, and spacing. Check contrast, keyboard access, and layouts on different screens.",
      "Accessibility",
      "Responsiveness",
    ],
    [
      "Generate screens in Google Stitch",
      "Describe the screens, generate drafts in Stitch, and review the flows and states.",
      "Google Stitch",
      "Screen review",
    ],
    [
      "Approve the design system",
      "Agree on reusable components, type, colors, and spacing. Save the approved screen references.",
      "Design system",
      "Approved references",
    ],
  ],
  [
    [
      "Separate frontend and backend",
      "Frontend displays the interface. Backend applies rules. APIs connect them. Databases store structured data.",
      "Frontend",
      "Backend",
    ],
    [
      "Handle identity, files, and hosting",
      "Authentication verifies identity. Storage keeps files. Hosting makes the site available online.",
      "Authentication",
      "Hosting",
    ],
    [
      "Choose the simplest stack",
      "Use localStorage for a simple browser demo. Shared data needs a backend.",
      "localStorage",
      "Server",
    ],
    [
      "Draw the architecture",
      "Document components, routes, data flow, and storage choices in ARCHITECTURE.md.",
      "Components",
      "Routes",
    ],
  ],
  [
    [
      "Consolidate approved decisions",
      "Combine approved product, design, and technical decisions in one shared reference.",
      "Decision",
      "Reference",
    ],
    [
      "Create the Markdown files",
      "Keep PRD.md, USER_FLOWS.md, DESIGN_SYSTEM.md, ARCHITECTURE.md, and TASKS.md together.",
      "Markdown",
      "Documentation",
    ],
    [
      "Break work into phases",
      "Give each phase a small outcome and a measurable completion check.",
      "Phases",
      "Completion criteria",
    ],
    [
      "Keep the handoff current",
      "Record decisions, open questions, and verification evidence after each phase.",
      "Status",
      "Next step",
    ],
  ],
  [
    [
      "Open the project in Antigravity",
      "Select the project folder as the workspace in Antigravity.",
      "Antigravity",
      "Workspace",
    ],
    [
      "Configure and authenticate Stitch MCP",
      "Install Stitch from supported MCP settings and enter the Stitch API key in the configuration field.",
      "MCP settings",
      "Authentication",
    ],
    [
      "Verify access to the right screens",
      "Ask the agent to list Stitch projects, then retrieve the intended project and approved screens.",
      "Project access",
      "Approved screens",
    ],
    [
      "Hand off the context",
      "Give the agent the Markdown files and links or IDs for the approved designs.",
      "Documentation",
      "Design references",
    ],
  ],
  [
    [
      "Audit, plan, then approve",
      "Ask the agent to audit the docs and propose a plan. Approve it before coding.",
      "Audit",
      "Approval",
    ],
    [
      "Initialize and implement",
      "Initialize the project. Implement the approved design system and screens.",
      "Setup",
      "Screens",
    ],
    [
      "Connect the behaviors",
      "Wire up forms, navigation, search, filters, and storage as required.",
      "Interactions",
      "Storage",
    ],
    [
      "Review and verify each phase",
      "Inspect changes and run the completion checks before moving on.",
      "Review",
      "Evidence",
    ],
  ],
  [
    [
      "Check real functionality",
      "Try the usual flows, invalid inputs, and error states. Confirm input validation.",
      "Functionality",
      "Validation",
    ],
    [
      "Check screens and consistency",
      "Test mobile responsiveness and compare the result with the approved design system.",
      "Responsive",
      "Consistency",
    ],
    [
      "Diagnose failures with logs",
      "Reproduce the failure, inspect browser or server logs, and retest the fix.",
      "Logs",
      "Retest",
    ],
    [
      "Check access and build output",
      "Review credentials and permissions, then run and preview the production build.",
      "Credentials",
      "Production build",
    ],
  ],
  [
    [
      "Commit and push to GitHub",
      "Commit the verified changes locally, then push the reviewed branch to GitHub.",
      "Commit",
      "GitHub",
    ],
    [
      "Import into Vercel",
      "Import the GitHub repository and confirm the project root, build settings, and environment variables.",
      "Vercel",
      "Import",
    ],
    [
      "Check the deployed website",
      "Open the live URL and test critical journeys, mobile layout, and error states.",
      "Live URL",
      "Smoke test",
    ],
    [
      "Collect feedback",
      "Ask where people got stuck. Use the evidence to prioritize improvements.",
      "Feedback",
      "Improvement",
    ],
  ],
] as const;

export const conceptChecks = [
  [
    "What makes a prompt useful?",
    "A clear goal and context",
    "A confident tone",
    "A longer answer",
  ],
  [
    "What makes a goal testable?",
    "An observable result",
    "More features",
    "A polished mockup",
  ],
  [
    "What should remain clear on a smaller screen?",
    "The main action",
    "The exact column count",
    "The decoration",
  ],
  [
    "Where should access rules be enforced?",
    "Where the data is served",
    "Only in the button label",
    "In a public screenshot",
  ],
  [
    "What should a decision record explain?",
    "What changed and why",
    "Who typed the most code",
    "The color of the editor",
  ],
  [
    "How much tool access should you grant?",
    "Only the access needed",
    "All available access",
    "Access based on convenience",
  ],
  [
    "What helps you review a change?",
    "A small change with evidence",
    "Changing everything at once",
    "Assuming a generated answer is correct",
  ],
  [
    "How can you verify a fix?",
    "Repeat the check that failed",
    "Read the commit title",
    "Try an unrelated feature",
  ],
  [
    "What should guide the next improvement?",
    "Evidence from real use",
    "The longest wishlist",
    "The loudest animation",
  ],
] as const;

export const conceptGlossary = concepts.flatMap((chapter) =>
  chapter.map(([term, definition, from, to]) => ({
    term,
    definition,
    keywords: `${from} ${to}`,
  })),
);

export const conceptResources = {
  "PRD.md":
    "# Product requirements document\n\n## Problem and target users\nDescribe the problem, who has it, and supporting evidence.\n\n## Objective and proposed solution\nState the outcome and how you will measure it.\n\n## MVP and priorities\nList must-haves, later features, and exclusions.\n\n## Functional requirements\nDefine expected behaviors.\n\n## Non-functional requirements\nDefine accessibility, performance, reliability, and security targets.\n\n## User stories\nAs a [user], I want [action], so that [benefit].\n\n## Acceptance criteria\nGiven [context], when [action], then [observable result].\n",
  "USER_FLOWS.md":
    "# User flows\n\n## Journey name\n- User and goal:\n- Entry point:\n- Steps and routes:\n- Decision points and alternate routes:\n- Empty, loading, error, and recovery states:\n- Successful outcome and acceptance check:\n",
  "DESIGN_SYSTEM.md":
    "# Design system\n\n- Approved Google Stitch project and screen links or IDs:\n- Wireframes and reviewed states:\n- Typography, colors, and spacing tokens:\n- Reusable components and interaction states:\n- Responsive rules, contrast, keyboard access, and visible focus:\n- Approval and open issues:\n",
  "ARCHITECTURE.md":
    "# Architecture\n\n- Simplest stack that meets the requirements, and why:\n- Frontend and backend responsibilities:\n- Components, routes, API contracts, and data flow:\n- Data model, storage, authentication, and hosting:\n- Browser-only demo: localStorage stays in this browser.\n- Shared data: define a backend and its access rules.\n",
  "TASKS.md":
    "# Implementation phases\n\n1. Audit approved documents and designs. Approve the plan before coding.\n2. Initialize the project. Record the dev and build commands.\n3. Implement the design system and screens. Compare with approved references.\n4. Connect forms, navigation, search, filters, and storage as required. Exercise each flow.\n5. Review mobile layout, invalid inputs, error states, logs, credentials, permissions, and production build.\n6. Commit and push to GitHub, import into Vercel, and smoke-test the live URL.\n\nFor each phase record its owner, measurable completion check, verification evidence, and status.\n",

  "workshop-guide.md":
    "# WHAT THE CODE?!\n\n" +
    concepts
      .map((chapter) =>
        chapter
          .map(([title, takeaway]) => `- **${title}.** ${takeaway}`)
          .join("\n"),
      )
      .join("\n\n") +
    "\n\n## Official walkthroughs\n- [Google Stitch and Antigravity setup](https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch)\n- [GitHub repositories](https://docs.github.com/en/get-started/start-your-journey/creating-a-repository-for-your-project-on-github)\n- [Deploy a Vite app on Vercel](https://vercel.com/docs/frameworks/frontend/vite)\n",
  "prompt-review-checklist.md":
    "# Prompt and review checklist\n\n- Specify role, context, objective, requirements, constraints, output, and validation.\n- Ask what is unclear before assuming.\n- Check sources, code changes, accessibility, and permissions.\n- Repeat the test for any fix.\n",
  "key-terms.md":
    "# Key terms\n\n- Model: a system that predicts an output from input.\n- Agent: a system that uses a model and tools to pursue a goal.\n- API: a contract for requesting or exchanging data.\n- MCP: a protocol for connecting supported AI clients with tools and data.\n- Deployment: making a version available to its intended users.\n",
};
