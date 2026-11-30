# WHAT THE CODE?!

A browser-only, nine-stage workshop covering AI-assisted software development concepts through short lessons and scroll-driven diagrams. This is an in-place repair of the Bolt app; the original source and styles are retained in `audit/*.original.txt`.

## Run

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm test
```

Browser tests run against the production preview on port 4173. Install Chromium with `npx playwright install chromium` if needed. `PLAYWRIGHT_EXECUTABLE_PATH` can point to an existing Chromium executable. The test configuration also recognizes the installed Chromium cache used in this workspace.

## Present by scrolling

The animated opening leads into one continuous page. Scroll past it, select Start the journey, or skip it. All 36 teaching units are open, and Framer Motion updates the illustrations as you scroll. Reduced-motion users receive stable layouts and readable content immediately.

Choose Presentation mode from the opening or Classroom view from the workshop header to enter fullscreen. Up and Down scroll in small steps. Left and Right jump between chapters. Escape exits presentation mode. Inputs retain their regular keyboard controls.

Use the chapter map to jump when needed, or open `/#chapter=7` or `/#chapter-7`. Legacy `/#slide=13` links open the corresponding teaching unit. Ctrl/Cmd+K searches chapters and the glossary. Explore mode includes optional knowledge checks and downloadable general references.

The curriculum is in `src/content/concepts.ts`. Scroll-linked illustrations live in `src/components/ChapterArtifact.tsx`. The animated opening lives in `src/components/WorkshopIntro.tsx`.

## Deploy

Run the verification commands first. Import the `project` folder into Vercel as a Vite project, use `npm run build` and output directory `dist`. No backend, authentication, API key, or environment variable is required. Inspect the actual production URL after deploying. No real deployment was performed as part of this repair.

