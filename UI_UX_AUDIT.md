# Scroll experience — UI/UX audit

Current direction: a continuous, scroll-led workshop. This supersedes the earlier slide-deck interpretation. The existing teaching content, local data, documents, exercises, and CampusConnect implementation have been retained.

## Problems identified and corrected

| Finding | Change |
| --- | --- |
| The deck framed learning as separate slides and required navigation clicks. | Removed the deck renderer. Explore and Classroom now share the same native scrolling document. No slide next/previous controls, forced full-screen pages, scroll snapping, or wheel interception. |
| Accordion lessons hid most of the teaching material. | All 36 units across nine chapters are open in the page. Reading and examples require scrolling only. |
| The presenter had to open demonstrations in overlays. | Exercises and the real CampusConnect demo are embedded below their teaching sections. They do not require entering or leaving another screen. |
| The same orbiting wireframes repeated without explaining the subject. | Replaced them with nine specific explanatory artifacts: structured prompt, MVP scope, evolving interface, architecture layers, document stack, tool connection, code preview, QA evidence, and deployment path. |
| Motion decorated the page instead of explaining progress. | Framer Motion links the opening product composition, chapter depth, and reading bar to scroll position. Viewport reveals introduce headings and lessons smoothly. A separate intersection observer updates artifact state going forward and backward. |
| An initial intro screen blocked the content. | The workshop opens directly into the journey. The opening action is a normal anchor, not a mandatory gate. |
| The fixed sidebar, stage numbers, cards, and presentation chrome competed for attention. | A restrained header, optional chapter map, one reading line, generous chapter openings, and contextual classroom tools replace the old chrome. |
| The “3D” looked like inexpensive abstract decoration. | The opening uses a physically shaded layered interface object, with bevels, roughness, metallic material, key/rim lighting, and no wireframe or orbiting particles. Other visuals use meaningful layered HTML compositions rather than unrelated objects. |
| 3D could consume resources while idle or offscreen. | Only the opening mounts WebGL. Rendering is on demand during response to input, pixel ratio is capped, and offscreen canvases and GPU resources are released. Static fallback preserves the composition without WebGL. |
| Typography, spacing, and visual density were inconsistent. | Space Grotesk headings, Inter reading text, restrained mono labels, a consistent spacing rhythm, narrower reading measures, clearer chapter hierarchy, and locally bundled fonts. |
| Small-screen layouts felt like squeezed desktop panels. | A stacked opening, single-column lessons, full-width artifacts, fluid exercises, a mobile chapter map with search/resources, scrollable dialogs, and a compact classroom toolbar. |
| Dimmed inactive text and classroom navigation reduced readability. | Examples keep readable labels; checks and geometry communicate progress. Corrected contrast on dark and light surfaces. Classroom view hides optional header links instead of fading them. |
| Navigation labels and the classroom toolbar had accessibility issues. | Added a visible search label, correct heading hierarchy, named landmarks, focus handling, Escape controls, and ordinary browser keyboard scrolling. |
| The prior implementation left large amounts of obsolete UI styling. | Removed about 37 KB of old source CSS for the deck, intro, orbit scenes, fixed sidebar, and unused presentation layouts. |

## Design system

- Ink `#08090D`, soft white `#F1F0F6`, periwinkle `#B3B0FF`, with peach and sage inside the CampusConnect artifact.
- A left-aligned editorial opening, an actual product illustration, and alternating chapter compositions. Chapter colors retain their educational identity.
- Sticky desktop artifacts stay alongside the lesson they explain. Mobile artifacts join the document flow rather than covering the reading column.
- Classroom view increases reading type while preserving the same content, scroll position, inline demonstrations, and browser controls. N opens notes for the current teaching unit, F requests fullscreen, and Escape closes notes/fullscreen. There is no slide synchronization window or automatic slide advancement.
- Reduced-motion users receive readable static content. All essential explanations remain ordinary HTML. The 3D opening is decorative; no learning depends on rendering it.

## Verification

Final result: **14 browser tests passed, 0 failed, 0 skipped**. TypeScript, ESLint, formatting checks, and the production build passed. The tested normal and classroom states returned zero automated axe accessibility violations. Layout checks found no document overflow at 320, 390, 768, and 1440 pixels.

The current suite is `tests/workshop.spec.mjs`, running against the production preview. It includes 14 scenarios covering:

1. Native scrolling, all 36 open teaching units, and artifact progression in both directions.
2. Classroom layout, inline content, contextual notes, fullscreen, Escape, and input shortcut protection.
3. Chapter anchors, migrated slide links, chapter map, glossary, and dialog focus.
4. Overflow checks for all nine chapters at 320, 390, 768, and 1440 pixels, plus axe scans in normal and classroom views.
5. Real Framer Motion reveals with motion enabled, full text visibility, and uncaught-error checks.
6. Missing WebGL and blocked storage fallbacks, plus the reusable instruction clipboard action.
7. Final quiz, mobile resources, and progress reset.
8. Real WebGL context, capped resolution, and offscreen canvas disposal.
9. Nine chapter checkpoints and persisted completion.
10. Prompt builder, idea persistence, feature prioritization, and user journey.
11. CampusConnect search/filter/details/forms/confirmation/duplicates/saved registrations/reload.
12. Design controls, API simulation, and eight connection steps.
13. Progressive build, all six bug repairs, and all deployment steps.
14. All twelve Markdown downloads, synchronized document edits, and matching ZIP contents.

Machine-readable results: `audit/test-results.json` and `audit/verification-summary.json`. Current screenshots use `audit/scroll-*.png`; older deck screenshots are historical evidence, not the current interface.

Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, and `npm test` for the current verification workflow.

## Remaining limits

Physical classroom projectors, lower-powered student hardware, touch drag behavior, and Safari/Firefox have not been manually verified. Chromium mobile viewport tests do not replace those checks. No hardware frame-rate or awards-level design claim is made.

The lazy Three.js chunk still exceeds Vite's 500 KB advisory threshold. The shader/material rendering is only mounted near the opening, and the rest of the teaching journey uses HTML and Framer Motion. Stitch, MCP, API requests, agent conversations, and deployment remain clearly identified simulations. No real external deployment was performed.
