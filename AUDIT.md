> Superseded UI: the user subsequently requested a continuous scroll experience. The slide deck has been removed. See [UI_UX_AUDIT.md](UI_UX_AUDIT.md) for the current design and validation. The material below is the earlier functional audit and is retained as history.

# WHAT THE CODE?! audit and repair

Audit date: 30 November 2026. Scope: the existing Bolt application compared with the supplied master prompt. The application was repaired in place. Original source and CSS are preserved in `audit/App.original.txt` and `audit/styles.original.txt`.

## Findings and repairs

| Area | Original finding | Result |
| --- | --- | --- |
| Teaching content | Topic names and short summaries stood in for substantial instruction. Several concepts were absent. | 36 shared teaching units cover all nine stages, with definitions, CampusConnect examples, questions, and expected answers. Explore and Presentation use the same material. |
| Discover | No editable problem-discovery activity; prompt fields had no reset/example controls or persistence. | Four-field idea statement, seven-part persistent prompt builder, weak/structured comparison, reset/example actions, and six explanatory system nodes. |
| Plan | Move buttons offered only one destination; no actual drag handlers; documents too thin. | All destination controls, real drag/drop handlers, six-step journey, expanded PRD with stories and acceptance criteria, and editable/downloadable PRD and flows. |
| Design | Static preview controls were incomplete and View details buttons did nothing. | Color, type, radius, density, theme, viewport, three quality comparisons, actual event detail reveals, Stitch prompt copy and official link. |
| Architect | Selected layers did not explain their purpose; architecture choices were underspecified. | Layer explanations, local versus multi-user modes, simulated filtered JSON request, and expanded architecture resource covering frontend, backend, API, database, identity, files, hosting, routes/views, and data flow. |
| Document | Read-only previews; several tasks were pre-completed without evidence. | Editable files, safe persistence, synchronized editors in Plan and Document, edited-file copy/download, measurable phase checklist starting empty, and coherent resource templates. |
| Connect | Short generic checklist did not cover the full intended sequence. | Eight-step simulated workflow, permission guidance, and official Antigravity and Stitch codelab links. No invented endpoint or credentials. |
| Build | Changing a phase only changed text and decorative blocks; the full app was always available. | Seven progressive phases enable actual layout, navigation, event cards, search, filters, registration, and finally persistence. Complete demo remains separately accessible. Simulated agent text no longer claims tests were executed. |
| CampusConnect | No usable saved-registration view, duplicate prevention, or explicit event confirmation. | Combined search and category filtering, empty-state recovery, event details, validated form submission, event-specific confirmation, saved list, duplicate prevention, and reload persistence. Only event titles are saved; no name or email retention. |
| Verify | Four read-and-mark examples did not test understanding. | Six isolated broken examples with multiple repair choices, immediate explanations, visible repaired outcomes, score, completion state, and separate manual readiness checklist. |
| Launch | Generic step descriptions; no Git examples or full explanation. | Nine-stage walkthrough, expandable explained commands with placeholders, Git/GitHub/hosting distinctions, secure configuration guidance, and official GitHub/Vercel guides. Explicitly no real deployment. |
| Presentation | Nine scrolling chapter summaries replaced the requested slide deck; notes repeated generic text. | Dedicated 36-slide deck, projector layout, procedural chapter visuals, individual explanations, analogies, audience questions, expected answers, demonstrations, and transitions for every slide. |
| Presentation controls | Chapter-only navigation and incomplete state management. | Previous/next, arrows, Space, Home, End, fullscreen/F, notes/N, overview/O, blackout/B, Escape, timer/reset, chapter select, exit, direct links, resume, and live-demo return. Inputs retain ordinary editing behavior. Hash-change navigation is handled in already-open pages. |
| Presenter view | No separate synchronized view. | Separate popup with notes, BroadcastChannel slide synchronization, storage-event fallback, and popup/fullscreen failure messages. Audience notes remain hidden until explicitly enabled. |
| Progress | Almost any activity click marked a chapter complete. | Correct checkpoint answers gate chapter completion. Nine checkpoints, a 14-question final assessment, persisted progress, reading progress, truthful milestone display, and reset. |
| Resources | Brief templates omitted prompting/design resources. | Twelve meaningful Markdown resources, exact reusable instruction, edited-file downloads, and a matching ZIP. ZIP central directory and file contents checked in browser tests; Python ZIP integrity check returns no corrupt member. |
| Visual identity | Repeated orbit illustration, crowded unstyled primer/Stitch/assessment sections, and inconsistent text sizes. | Distinct chapter workspaces and procedural geometries; refined spacing, complete component styling, editorial headings, chapter accents, and locally bundled Space Grotesk, Inter, and JetBrains Mono. Original logo retained with contain sizing. |
| 3D | CSS decoration was labeled interactive 3D; no Three.js implementation existed. | Lazy Three.js renderer with different chapter geometries, instanced particles, cursor response, capped DPR, a roughly 30fps render target, visibility pause, renderer disposal offscreen, reduced-motion demand rendering, and static fallback. Essential content stays HTML. |
| Accessibility | Incomplete dialog semantics/focus behavior, unlabeled icon actions, low-contrast demo text. | Named dialogs, Tab trapping, Escape close, focus restoration, visible focus, labeled controls, skip link, larger actions, light-demo contrast corrections, and unique landmarks. |
| Mobile | Constrained columns, controls, previews, and overlays lacked coherent adaptations. | Fluid chapter layouts, stacked learning surfaces, responsive cards, mobile navigation, scrollable dialogs, and an adapted presentation layout. |
| Architecture | Most content and rendering lived in one file. | Existing application shell retained; teaching content, resources, presentation, enhanced activities, scene rendering, browser utilities, and styles extracted into dedicated modules. |
| Toolchain | No automated browser regression suite or reproducible verification commands. | TypeScript, ESLint, Prettier, production build, Playwright tests against the built preview, axe accessibility checks, and documented commands. Compatible dependency updates remove reported advisories. |

## Verification evidence

Final result: **13 browser tests passed, 0 failed, 0 skipped** against the built production preview. TypeScript, ESLint, Prettier formatting checks, and the production build passed. Explore and Presentation returned zero axe violations in the tested default states. Python ZIP validation found 12 members and no CRC errors. The final dependency audit reports zero vulnerabilities.

The browser suite is `tests/workshop.spec.mjs`. Machine-readable results are in `audit/test-results.json`. It checks:

1. All nine chapters and 36 teaching units; wrong/correct checkpoint feedback, progress gating, and reload restoration.
2. Prompt reset/example/editing, idea generation and persistence, feature moves, and user-journey navigation.
3. CampusConnect search, combined filters, empty results, details, invalid names/emails, confirmation, saved list, duplicate prevention, dialog Escape/focus restoration, and reload persistence.
4. Design viewport/type/comparison/details, API response, and all eight connection steps.
5. Each progressive build feature, all six bug repairs including incorrect choices, and all nine launch steps.
6. All twelve actual downloads, synchronization between document editors, edited Markdown contents, ZIP members, and ZIP directory signature.
7. All 36 requested slides, presentation shortcuts, fullscreen, notes, overview, blackout, input shortcut exclusion, timer/reset, resume, and synchronized presenter controls.
8. Real chapter/glossary search, dialog focus trap, and full reset.
9. All nine chapters at 320, 390, 768, and 1440 pixels without document overflow; corrupt storage; automated accessibility in Explore and Presentation.
10. Explicitly unavailable WebGL, blocked localStorage, no uncaught page errors in those paths, and exact instruction clipboard text.
11. Complete final assessment with feedback/retry, mobile chapter navigation, chapter links, mobile live demos, and mobile presentation.
12. Live-demo overlays for all nine chapters and synchronization with BroadcastChannel disabled.
13. Real WebGL context, capped canvas resolution, offscreen canvas disposal, and absence of a continuous animation loop under reduced motion.

Commands:

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm test
npm audit
```

`audit/dependency-audit.json` records zero reported vulnerabilities after compatible updates. Screenshots under `audit/` provide desktop, mobile, presentation, and actual 3D evidence. These are test captures, not a claim of exhaustive visual review on every device.

## Deliberate boundaries and remaining limitations

- This is a functional workshop with simulated external workflows. It does not authenticate Stitch/Antigravity, call a real event API, or deploy to GitHub/Vercel. Local registrations are not multi-user data.
- The visuals use lightweight procedural wireframes and CSS perspective. They do not reproduce every cinematic transition, scroll-controlled camera sequence, magnetic button, sound effect, or other optional flourish in the original creative brief. “Awwwards-level” is a creative target, not an objectively verified result.
- React/TypeScript/Vite/Tailwind are retained. Three.js is used directly; React Three Fiber, Drei, GSAP, and Framer Motion were not added solely to match a library checklist. This avoids multiple rendering/animation systems for the current lightweight scenes.
- The 3D renderer is lazy-loaded, but its approximately 525KB minified / 131KB gzip chunk still triggers Vite's default 500KB advisory. The core JavaScript is approximately 249KB minified / 80KB gzip. No warning threshold was raised to hide this.
- Browser automation uses Chromium, including emulated mobile widths. Physical classroom projectors, low-end laptops, touch drag behavior, Safari/Firefox, and screen-reader speech output still need device/manual review. No measured hardware FPS or Lighthouse score is claimed. Keyboard move controls are tested; native drag/drop handlers are implemented, with physical touch testing outstanding.
- Fullscreen, clipboard, popups, browser storage, and WebGL availability depend on browser policy. Their fallback behavior is implemented; fullscreen failure and popup-blocker messaging have not been exhaustively exercised across browser vendors.
- The repository is deployable static output. No public deployment was requested or performed. Deployment instructions are in `README.md`.

Official workflow references are stored alongside the teaching content: [Google Stitch + Antigravity codelab](https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch), [Antigravity MCP documentation](https://antigravity.google/docs/mcp), [GitHub guide](https://docs.github.com/en/get-started/start-your-journey/hello-world), and [Vercel Vite documentation](https://vercel.com/docs/frameworks/frontend/vite).
