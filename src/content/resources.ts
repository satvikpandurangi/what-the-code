import { agentInstruction, stitchPrompt, officialLinks } from "./workshop";
export const documents: Record<string, string> = {
  "README.md":
    "# CampusConnect\n\nA focused event discovery and registration app for college students.\n\n## North star\nMake the next useful campus event easy to find and easy to join.\n\n## Workshop note\nThis demo saves registrations in the browser only. A real multi-user product needs a shared backend.",
  "PRD.md":
    "# Product Requirements\n\n## Problem\nStudents miss events because announcements are scattered.\n\n## MVP\nBrowse, search, filter, view details, register, confirm, and save locally.\n\n## Acceptance criteria\n- A student can find an event in under 30 seconds.\n- Search and category filters work together.\n- Registration requires a valid name and email.\n- A confirmation is visible after submit.",
  "USER_FLOWS.md":
    "# User flows\n\n1. Open CampusConnect\n2. Browse the event list\n3. Filter by category or search by name\n4. Open event details\n5. Register with name and email\n6. See confirmation\n7. Find the saved registration again",
  "DESIGN_SYSTEM.md":
    "# Design system\n\n- Background: ink / paper contrast\n- Accent: electric blue with lime success\n- Type: Space Grotesk for display, system sans for reading\n- Radius: 16px for panels, 999px for controls\n- Spacing: 8px rhythm\n- Focus: visible, high-contrast keyboard rings",
  "ARCHITECTURE.md":
    "# Architecture\n\n## Workshop mode\nBrowser → React interface → localStorage\n\n## Real multi-user mode\nBrowser → Frontend → API / backend → Database\n\nAuthentication and storage are optional services, not automatic requirements.",
  "TASKS.md":
    "# Build phases\n\n- [x] Initialize the project\n- [x] Implement design system\n- [x] Build screens and navigation\n- [x] Connect search, filters, and registration\n- [ ] Verify edge cases and mobile layout\n- [ ] Deploy and collect feedback",
  "AGENTS.md":
    "Read the approved documentation and Stitch designs. Identify conflicts and propose an implementation plan before coding. Implement one approved phase at a time, test the result, update TASKS.md only for verified work, and summarize changes before proceeding.",
  "TESTING.md":
    "# Testing checklist\n\n- [ ] Search returns matching event titles\n- [ ] Category filter narrows results\n- [ ] Empty results explain what to try next\n- [ ] Invalid email is rejected\n- [ ] Registration survives a refresh\n- [ ] Layout remains usable on a phone\n- [ ] Credentials are not exposed",
  "DEPLOYMENT.md":
    "# Deployment checklist\n\n1. Verify the production build.\n2. Commit the approved project.\n3. Push to GitHub.\n4. Import the repository into Vercel.\n5. Add required environment variables privately.\n6. Deploy and inspect the live URL.\n7. Collect feedback and iterate.",
};

documents["AGENTS.md"] = agentInstruction;
documents["PROMPT_TEMPLATE.md"] =
  "# Structured prompt\n\n" +
  [
    "Role",
    "Context",
    "Objective",
    "Requirements",
    "Constraints",
    "Output",
    "Validation",
  ]
    .map((x) => `## ${x}\n[Describe ${x.toLowerCase()} here.]`)
    .join("\n\n");
documents["CAMPUSCONNECT_PROMPT.md"] =
  "# CampusConnect example prompt\n\nRole: Act as a frontend engineer.\nContext: College students miss scattered event announcements.\nObjective: Build CampusConnect.\nRequirements: Listing, details, search, category filters, validated registration, confirmation, saved registrations.\nConstraints: React, TypeScript, Vite, localStorage; no backend or authentication; no paid APIs.\nOutput: A working responsive app and setup instructions.\nValidation: Test combined search and filters, empty results, invalid email, duplicates, keyboard access, reload persistence, and production build.";
documents["STITCH_PROMPT.md"] =
  "# CampusConnect design prompt\n\n" + stitchPrompt;
documents["PRD.md"] +=
  "\n\n## Users and goals\nStudents need one place to find and join college events. Success means completing the core journey without help.\n\n## User stories\n- As a student, I want to search titles and descriptions so I can find relevant events.\n- As a student, I want category filters so I can narrow the list.\n- As a student, I want a clear confirmation and saved list so I know I registered.\n\n## Non-functional requirements\nKeyboard operable, responsive at 320px, visible focus, readable contrast, labeled forms, useful errors, safe local persistence.\n\n## Out of scope\nPayments, shared registrations, AI recommendations, profiles, and push notifications.\n\n## Acceptance criteria\n- Search and filters combine; clearing both restores all events.\n- No matches offers a recovery action.\n- Blank names and malformed emails cannot create a registration.\n- A duplicate event registration cannot create another entry.\n- Confirmation names the event and the saved list survives reload.\n- No real personal information is required for the exercise.";
documents["USER_FLOWS.md"] +=
  "\n\n## Alternatives\nNo results → adjust query or clear filters.\nInvalid email → describe error → correct field → resubmit.\nDuplicate → show already registered → view saved list.\nReturning visitor → restore saved registrations from this browser.\nStorage blocked → show session-only notice.";
documents["DESIGN_SYSTEM.md"] +=
  "\n\n## Interface rules\nUse semantic buttons, labels, and headings. Keep actions at least 44px tall. Do not rely on color alone. Dialogs trap focus, close on Escape, and return focus to the trigger. Respect prefers-reduced-motion. Stack event cards on small screens.\n\n## Screens\nEvent list, details, registration, confirmation, saved list, empty state, and error state.";
documents["ARCHITECTURE.md"] +=
  "\n\n## Selected stack\nReact + TypeScript + Vite + localStorage. No backend required for the workshop.\n\n## Components and views\nEventList → EventDetails → RegistrationForm → Confirmation; SavedRegistrations.\n\n## Data flow\nInput → component state → derived search/filter results. Valid submission → registration state → JSON localStorage → confirmation. Restore safely on startup.\n\n## Production alternative\nFrontend → API/backend validation and authorization → shared database. Authentication identifies a user; file storage holds posters; hosting serves assets. Add these only when requirements justify them. Browser-exposed environment variables are public.";
documents["TASKS.md"] =
  "# CampusConnect implementation phases\n\nTemplate: check items only after observing the expected result. No items are pre-completed.\n\n- [ ] Initialize: dev server opens and production build succeeds.\n- [ ] Design system: consistent type, spacing, focus, and contrast on desktop and mobile.\n- [ ] Screens: list, details, registration, confirmation, and saved list reachable by keyboard.\n- [ ] Functionality: combined search and filters, empty state, validated form, duplicate prevention, reload persistence verified.\n- [ ] Verify: browser tests, TypeScript, lint, build, keyboard and mobile checks pass.\n- [ ] Deploy: inspect actual production URL on another device and collect feedback.";
documents["TESTING.md"] +=
  "\n- [ ] Duplicate registration cannot add another entry\n- [ ] Dialog traps focus and Escape returns focus\n- [ ] Reduced motion and WebGL fallback remain usable\n- [ ] Blocked or malformed localStorage does not crash\n- [ ] Search and category filters combine correctly\n- [ ] Actual downloaded Markdown and ZIP contents match previews\n- [ ] Production preview repeats the core journey";
documents["DEPLOYMENT.md"] +=
  "\n\n## Vite settings\nBuild command: npm run build\nOutput directory: dist\nThis static workshop needs no environment variables. Client-exposed VITE_ variables cannot contain secrets.\n\n## Official guides\n" +
  Object.entries(officialLinks)
    .filter(([name]) => ["GitHub", "Vercel"].includes(name))
    .map(([name, url]) => `- [${name}](${url})`)
    .join("\n");
