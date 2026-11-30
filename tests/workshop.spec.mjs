import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";

async function explore(page) {
  await page.goto("/");
  const start = page.getByRole("link", { name: "Skip intro" });
  if (await start.isVisible()) await start.click();
}

test("continuous lessons advance their illustration by scrolling forwards and backwards without clicking", async ({
  page,
}) => {
  await explore(page);
  await expect(page.locator(".deck-shell,.deck-slide")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Next slide", exact: true }),
  ).toHaveCount(0);
  const story = page.locator("#chapter-1 .chapter-artifact");
  for (const index of [0, 1, 2, 3, 1]) {
    await page
      .locator(`#lesson-1-${index + 1}`)
      .evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
    await expect(story).toHaveAttribute("data-stage", String(index));
  }
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 217);
  await expect
    .poll(() => page.evaluate(() => scrollY))
    .toBeGreaterThan(before + 150);
  await expect(page.locator(".teaching-step")).toHaveCount(36);
  await expect(page.locator(".teaching-step details")).toHaveCount(0);
});

test("presentation opens fullscreen from the intro and navigates by arrow keys", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /WHAT.*THE CODE/ }).first(),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Presentation mode", exact: true })
    .click();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.fullscreenElement === document.documentElement,
      ),
    )
    .toBe(true);
  await expect(page.locator(".scroll-workshop")).toHaveClass(/classroom-view/);
  const initial = await page.evaluate(() => scrollY);
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(initial + 90);
  await page.keyboard.press("ArrowUp");
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(initial);
  for (const [key, chapter] of [
    ["ArrowRight", 1],
    ["ArrowRight", 2],
    ["ArrowLeft", 1],
  ]) {
    await page.keyboard.press(key);
    await expect
      .poll(() =>
        page
          .locator(`#chapter-${chapter}`)
          .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
      )
      .toBeLessThan(145);
  }
  await page.keyboard.press("n");
  await expect(
    page.getByRole("complementary", { name: "Presenter notes" }),
  ).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect
    .poll(() => page.evaluate(() => !!document.fullscreenElement))
    .toBe(false);
  await expect(page.locator(".scroll-workshop")).not.toHaveClass(
    /classroom-view/,
  );
});

test("chapter links, old slide links, chapter map, glossary and focus management work", async ({
  page,
}) => {
  await page.goto("/#chapter=7");
  await expect
    .poll(() =>
      page
        .locator("#chapter-7")
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
    )
    .toBeLessThan(180);
  await page.goto("/#slide=13");
  await expect
    .poll(() =>
      page
        .locator("#lesson-4-1")
        .evaluate((el) => Math.abs(el.getBoundingClientRect().top)),
    )
    .toBeLessThan(180);
  await page.getByRole("button", { name: "Open chapter map" }).first().click();
  const map = page.getByRole("dialog", { name: "Chapter map" });
  await map.getByRole("button", { name: /02 Plan/ }).click();
  await expect(map).toHaveCount(0);
  await page.keyboard.press("Control+k");
  const search = page.getByRole("dialog", {
    name: "Search chapters and glossary",
  });
  await search.getByRole("textbox").fill("server");
  await expect(search.locator(".glossary-entry").first()).toBeVisible();
  await search.getByRole("button", { name: "Close search" }).focus();
  await page.keyboard.press("Tab");
  await expect(search.getByRole("textbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(search).toHaveCount(0);
});

test("responsive layouts and both viewing modes have no automated accessibility violations", async ({
  page,
}) => {
  await explore(page);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (let chapter = 1; chapter <= 9; chapter++) {
      await page.locator(`#lesson-${chapter}-2`).scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => scrollTo(0, 0));
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.screenshot({ path: "audit/scroll-hero-verified.png" });
  await page
    .getByRole("button", { name: "Presentation mode", exact: true })
    .click();
  const classroom = await new AxeBuilder({ page }).analyze();
  expect(
    classroom.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "audit/scroll-mobile-verified.png" });
});

test("normal motion reveals complete text on scroll and updates the teaching artifact; reduced motion has no hidden lessons", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage(),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:4173");
  for (const id of ["lesson-1-1", "lesson-3-2", "lesson-6-3", "lesson-9-4"]) {
    const lesson = page.locator(`#${id}`);
    await lesson.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await expect(lesson).toHaveCSS("opacity", "1");
    await expect(lesson.locator("p").first()).not.toBeEmpty();
  }
  await page
    .locator("#lesson-3-2")
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await page.screenshot({ path: "audit/scroll-motion-verified.png" });
  expect(errors).toEqual([]);
  await context.close();
});

test("WebGL and storage failures preserve the full readable workshop; intro and lesson content remain available", async ({
  browser,
}) => {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  await context.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl" || type === "webgl2"
        ? null
        : original.call(this, type, ...args);
    };
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173");
  await page.getByRole("link", { name: "Skip intro" }).click();
  await expect(page.locator(".material-fallback-layers")).toBeVisible();
  await expect(page.locator(".teaching-step")).toHaveCount(36);
  await context.close();
  const blocked = await browser.newContext({ reducedMotion: "reduce" });
  await blocked.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  const p = await blocked.newPage();
  await p.goto("http://127.0.0.1:4173");
  await expect(p.locator(".teaching-step")).toHaveCount(36);
  await expect(p.getByRole("status").first()).toContainText(
    "storage is unavailable",
  );
  await blocked.close();
});
test("the opening uses a real shaded WebGL object, caps resolution and releases its canvas offscreen", async ({
  page,
}) => {
  await explore(page);
  const canvas = page.locator(".hero-sculpture canvas");
  await expect(canvas).toHaveCount(1);
  const metrics = await canvas.evaluate((el) => ({
    context: !!el.getContext("webgl2"),
    dpr: el.width / el.clientWidth,
  }));
  expect(metrics.context).toBe(true);
  expect(metrics.dpr).toBeLessThanOrEqual(1.5);
  await page
    .locator("#lesson-2-1")
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  await expect(canvas).toHaveCount(0);
});
test("nine chapters contain complete teaching content; optional checkpoints survive reload", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await explore(page);
  await expect(page.locator(".chapter-section")).toHaveCount(9);
  await expect(page.locator(".teaching-step")).toHaveCount(36);
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("wtc-completed")),
    ),
  ).toEqual([]);
  for (let i = 1; i <= 9; i++) {
    await page.locator(`#chapter-${i} .concept-check summary`).click();
    const checkpoint = page.locator(`#chapter-${i} .checkpoint`);
    const correct = (3 - (i % 3)) % 3;
    await checkpoint
      .getByRole("button")
      .nth((correct + 1) % 3)
      .click();
    await expect(checkpoint.getByRole("status")).toContainText("Try again");
    await checkpoint.getByRole("button").nth(correct).click();
    await expect(checkpoint.getByRole("status")).toContainText("Correct");
  }
  await page.reload();
  await expect(page.getByText("Quick check ✓", { exact: true })).toHaveCount(9);
  expect(errors).toEqual([]);
});

test("classroom scroll completes all nine journey milestones without answering checkpoints", async ({
  page,
}) => {
  await page.goto("/?presenter=1#chapter=9");
  await expect(page.locator(".classroom-view")).toBeVisible();
  await expect(page.locator(".milestone-row a").last()).not.toHaveClass(/done/);
  await page.keyboard.press("End");
  await expect(page.locator(".workshop-completion")).toContainText(
    "9 of 9 chapters completed",
  );
  await expect(page.locator(".workshop-completion")).toContainText("100%");
  await expect(page.locator(".milestone-row .done")).toHaveCount(9);
  await page.goto("/");
  await expect(page.locator(".milestone-row .done")).toHaveCount(9);
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("wtc-completed")),
    ),
  ).toEqual([]);
});

test("general lessons and downloads avoid a reference project", async ({
  page,
}) => {
  await page.goto("/");
  const artwork = page.locator(".workshop-intro-sculpture");
  await expect(artwork).toBeVisible();
  await expect
    .poll(() => artwork.evaluate((image) => image.naturalWidth))
    .toBeGreaterThan(0);
  await page.getByRole("link", { name: "Skip intro" }).click();
  await expect(page.locator("main")).not.toContainText(
    /CampusConnect|Campus Connect/i,
  );
  const requiredTopics = [
    /role, context, objective, requirements, constraints, output, and validation/i,
    /PRD\.md and USER_FLOWS\.md/,
    /generate screens in Google Stitch/i,
    /localStorage.*shared data needs a backend/i,
    /measurable completion check/i,
    /configure and authenticate Stitch MCP/i,
    /approve it before coding/i,
    /credentials and permissions.*production build/i,
    /import into Vercel/i,
  ];
  for (const [index, topic] of requiredTopics.entries()) {
    await expect(
      page
        .locator(`#chapter-${index + 1} .teaching-step`)
        .filter({ hasText: topic }),
    ).toHaveCount(1);
  }
  for (const takeaway of await page
    .locator(".teaching-step > p")
    .allTextContents()) {
    expect(takeaway.trim().split(/\s+/).length).toBeLessThanOrEqual(16);
  }
  await page.getByRole("button", { name: "Resources", exact: true }).click();
  const hub = page.getByRole("dialog", { name: "Workshop resource hub" });
  await expect(hub.locator(".resource-row")).toHaveCount(8);
  for (const [file, section] of [
    ["PRD.md", "Acceptance criteria"],
    ["USER_FLOWS.md", "Decision points and alternate routes"],
  ]) {
    const [template] = await Promise.all([
      page.waitForEvent("download"),
      hub
        .getByRole("button", { name: `Download ${file}`, exact: true })
        .click(),
    ]);
    expect(template.suggestedFilename()).toBe(file);
    expect(await readFile(await template.path(), "utf8")).toContain(section);
  }
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    hub.getByRole("button", { name: "Download workshop-guide.md" }).click(),
  ]);
  const guide = await readFile(await download.path(), "utf8");
  expect(guide).toContain("Start with a need");
  expect(guide).not.toMatch(/CampusConnect|Campus Connect/i);
  const [zip] = await Promise.all([
    page.waitForEvent("download"),
    hub.getByRole("button", { name: "Download everything (.zip)" }).click(),
  ]);
  const archive = await readFile(await zip.path());
  expect(archive.readUInt32LE(0)).toBe(0x04034b50);
  expect(archive.includes(Buffer.from("workshop-guide.md"))).toBe(true);
  expect(archive.includes(Buffer.from("PRD.md"))).toBe(true);
  expect(archive.includes(Buffer.from("USER_FLOWS.md"))).toBe(true);
});
