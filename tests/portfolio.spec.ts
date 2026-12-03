import { expect, test } from "@playwright/test";

test("loads the portfolio and fits the viewport", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Software Engineering & AI.",
  );
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(8);
  await expect(page.locator(".hero-media video.ready")).toBeVisible();
  await expect(page.locator(".hero-fallback")).toHaveCount(0);
  const fits = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  expect(await fits()).toBe(true);
  if (test.info().project.name === "mobile") {
    await page.setViewportSize({ width: 320, height: 740 });
    expect(await fits()).toBe(true);
  }
  if (test.info().project.name === "desktop") {
    await page.setViewportSize({ width: 1920, height: 1080 });
    expect(await fits()).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("navigates, flips the developer ID and filters skills", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  if (isMobile) {
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await expect(
      page.getByRole("button", { name: "Close", exact: true }),
    ).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About" })
    .click();
  await expect(
    page.getByRole("navigation").locator('a[href="#about"]'),
  ).toHaveAttribute("aria-current", "location");
  const flip = page.getByRole("button", { name: "Show back of developer ID" });
  await flip.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Show front of developer ID" }),
  ).toBeFocused();
  await expect(page.getByText("What I do", { exact: true })).toBeVisible();

  await page
    .getByRole("button", { name: "AI & Machine Learning", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /^Python,/ })).toHaveAttribute(
    "data-dimmed",
    "true",
  );
  await page.getByRole("button", { name: /^Bandit,/ }).click();
  await expect(
    page
      .getByRole("complementary", { name: "Selected skill" })
      .getByRole("link", { name: "Sentra" }),
  ).toHaveAttribute("href", "#sentra");
});

test("highlights skill families without moving tiles and previews skills on hover, focus and tap", async ({
  page,
  isMobile,
}) => {
  await page.goto("/#skills");
  const tiles = page.locator(".skill-tile");
  const positions = () =>
    tiles.evaluateAll((nodes) =>
      nodes.map((node) => {
        const tile = node as HTMLElement;
        return [tile.offsetTop, tile.offsetLeft];
      }),
    );
  const original = await positions();
  const filters = page.getByRole("group", {
    name: "Highlight skills by family",
  });
  const backend = filters.getByRole("button", { name: "Backend & APIs" });
  const python = page.getByRole("button", { name: /^Python,/ });
  const fastapi = page.getByRole("button", { name: /^FastAPI,/ });
  await backend.click();
  await expect(python).toHaveAttribute("data-dimmed", "true");
  await expect(fastapi).toHaveAttribute("data-dimmed", "false");
  expect(await positions()).toEqual(original);
  await backend.click();
  await expect(
    filters.getByRole("button", { name: "All", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(python).toHaveAttribute("data-dimmed", "false");

  const preview = page.getByRole("complementary", { name: "Selected skill" });
  const java = page.getByRole("button", { name: /^Java,/ });
  if (isMobile) await java.tap();
  else await java.hover();
  await expect(preview.getByRole("heading", { name: "Java" })).toBeVisible();
  await expect(preview.locator(".arriving img")).toHaveAttribute(
    "src",
    "/skill-marks/color/java.svg",
  );
  await expect(
    preview.getByText("Listed in my technical skills."),
  ).toBeVisible();
  await fastapi.focus();
  await expect(preview.getByRole("heading", { name: "FastAPI" })).toBeVisible();
  await expect(preview.getByRole("link", { name: "HomeCrew" })).toBeVisible();
  await expect(preview.getByRole("link", { name: "Sentra" })).toHaveAttribute(
    "href",
    "#sentra",
  );
});

test("settles the lanyard and flips the badge by pointer or touch", async ({
  page,
}) => {
  await page.goto("/#about");
  const stage = page.locator(".badge-stage");
  const front = page.locator(".badge-front");
  const back = page.locator(".badge-back");
  const rig = page.locator(".badge-rig");
  const flip = page.getByRole("button", { name: "Show back of developer ID" });
  await expect(stage).toHaveClass(/badge-arrived/);
  await expect(front).toHaveAttribute("aria-hidden", "false");
  await expect(
    page.getByRole("heading", { name: "Quick Facts" }),
  ).toBeVisible();

  if (
    !(await page.evaluate(
      () => matchMedia("(hover: hover) and (pointer: fine)").matches,
    ))
  ) {
    await flip.tap();
    await expect(back).toHaveAttribute("aria-hidden", "false");
    await page
      .getByRole("button", { name: "Show front of developer ID" })
      .tap();
  } else {
    await flip.hover({ position: { x: 40, y: 120 } });
    await expect(back).toHaveAttribute("aria-hidden", "false");
    await expect
      .poll(() =>
        stage.evaluate((element) =>
          element.style.getPropertyValue("--badge-lean"),
        ),
      )
      .not.toBe("");
    await expect(rig).toHaveCSS("transform-style", "preserve-3d");
    await page.getByRole("heading", { name: "Quick Facts" }).hover();
  }
  await expect(front).toHaveAttribute("aria-hidden", "false");
});

test("skips the lanyard swing with reduced motion and still flips", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#about");
  await expect(page.locator(".badge-stage")).not.toHaveClass(/badge-arrived/);
  await expect(page.locator(".badge-rig")).toHaveCSS("transform", "none");
  await page.getByRole("button", { name: "Show back of developer ID" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".badge-back")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
});

test("autoplays muted, offers sound and captions, and pauses offscreen", async ({
  page,
}) => {
  await page.goto("/");
  const video = page.locator(".hero video");
  const state = () =>
    video.evaluate((element) => {
      const player = element as HTMLVideoElement;
      return { muted: player.muted, paused: player.paused };
    });

  await expect.poll(state).toEqual({ muted: true, paused: false });
  await expect
    .poll(() =>
      video.evaluate((element) => (element as HTMLVideoElement).currentTime),
    )
    .toBeGreaterThan(0);
  await expect(page.locator(".hero-fallback")).toHaveCount(0);
  await page.getByRole("button", { name: "Play with sound" }).click();
  await expect.poll(state).toEqual({ muted: false, paused: false });
  await page.getByRole("button", { name: "Mute", exact: true }).click();
  await expect.poll(state).toEqual({ muted: true, paused: false });
  await page.getByRole("button", { name: "Closed captions" }).click();
  expect(
    await video.evaluate(
      (element) => (element as HTMLVideoElement).textTracks[0].mode,
    ),
  ).toBe("showing");

  await page.locator("#research").scrollIntoViewIfNeeded();
  await expect.poll(state).toEqual({ muted: true, paused: true });
  await expect(
    page.getByRole("button", { name: "Resume intro" }),
  ).toBeVisible();
  await page.locator(".transcript summary").click();
  await expect(page.locator(".transcript")).toContainText(
    "I’m a computer science student at Virginia Tech",
  );
});

test("holds a video frame after playback and replays on request", async ({
  page,
}) => {
  await page.goto("/");
  const video = page.locator(".hero video");
  await expect(video).toHaveClass(/ready/);
  await video.evaluate((element) => {
    const player = element as HTMLVideoElement;
    player.currentTime = player.duration - 0.15;
  });
  const replay = page.getByRole("button", { name: "Replay intro" });
  await expect(replay).toBeVisible();
  await expect(video).toHaveClass(/ready/);
  await expect(page.locator(".hero-fallback")).toHaveCount(0);
  await replay.click();
  await expect(page.getByRole("button", { name: "Pause intro" })).toBeVisible();
});

test("uses the fallback for reduced motion and permits deliberate playback", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const fallback = page.locator(".hero-fallback");
  const video = page.locator(".hero video");
  await expect(fallback).toBeVisible();
  expect(
    await video.evaluate((element) => (element as HTMLVideoElement).paused),
  ).toBe(true);
  await page.getByRole("button", { name: "Play intro", exact: true }).click();
  await expect(page.getByRole("button", { name: "Pause intro" })).toBeVisible();
  await expect(fallback).toHaveCount(0);
});

test("uses MP4 if WebM fails and a still if both video sources fail", async ({
  page,
}) => {
  await page.route("**/hero/flow-intro.webm", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator(".hero video")).toHaveClass(
    /ready.*opaque-fallback/,
  );
  await expect(page.locator(".hero-fallback")).toHaveCount(0);

  await page.route("**/hero/flow-intro.mp4", (route) => route.abort());
  await page.reload();
  await expect(page.locator(".hero-fallback")).toBeVisible();
  await expect(page.getByText("Playback is unavailable.")).toBeVisible();
});

test("expands projects, checks research links and downloads the public résumé", async ({
  page,
  request,
  context,
}) => {
  await page.goto("/");
  const projects = page.locator("#projects");
  await expect(
    projects.getByRole("button", { name: /HomeCrew/ }),
  ).toHaveAttribute("aria-expanded", "true");
  const hokie = projects.getByRole("button", {
    name: "HokieAssist",
    exact: true,
  });
  await hokie.focus();
  await page.keyboard.press("Enter");
  await expect(hokie).toHaveAttribute("aria-expanded", "true");
  await expect(
    projects.getByRole("button", { name: /HomeCrew/ }),
  ).toHaveAttribute("aria-expanded", "false");
  await expect(
    projects
      .getByRole("region", { name: "HokieAssist", exact: true })
      .getByRole("link", { name: "GitHub" }),
  ).toHaveAttribute("href", "https://github.com/ferchitp/HokieAssist");
  for (const [id, demo, repo, report] of [
    [
      "sentra",
      "https://sentra-lab.pages.dev/",
      "https://github.com/ferchitp/Sentra",
      "https://sentra-lab.pages.dev/research/sentra-research-report.pdf",
    ],
    [
      "clariva",
      "https://clariva-lab.pages.dev/",
      "https://github.com/ferchitp/clariva-showcase",
      "https://clariva-lab.pages.dev/assets/clariva-manuscript.pdf",
    ],
  ]) {
    const study = page.locator("#" + id);
    await expect(
      study.getByRole("link", { name: "Live Demo" }),
    ).toHaveAttribute("href", demo);
    await expect(study.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      repo,
    );
    await expect(
      study.getByRole("link", { name: "Research Report" }),
    ).toHaveAttribute("href", report);
  }
  await expect(
    page.getByRole("heading", { name: "Goethe-Institut" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to top" })).toHaveAttribute(
    "href",
    "#top",
  );
  const resume = await request.get("/resume.pdf");
  expect(resume.ok()).toBe(true);
  expect(resume.headers()["content-type"]).toContain("application/pdf");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.locator(".copy-status")).toHaveText("Email copied.");
});

test("switches the project gallery and only plays the visible active preview", async ({
  page,
}) => {
  await page.goto("/#projects");
  const gallery = page.locator("#projects");
  const homecrew = gallery.getByRole("button", { name: "HomeCrew" });
  const hokie = gallery.getByRole("button", { name: "HokieAssist" });
  const calc = gallery.getByRole("button", { name: "CalcGuard" });
  const bakery = gallery.getByRole("button", { name: "Cinthia’s Bakery" });
  await expect(homecrew).toHaveAttribute("aria-expanded", "true");
  await hokie.click();
  const preview = gallery.getByLabel("HokieAssist preview", { exact: true });
  await preview.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      preview.evaluate((element) => (element as HTMLVideoElement).paused),
    )
    .toBe(false);
  await gallery.getByRole("button", { name: "Watch Demo" }).click();
  const dialog = gallery.getByRole("dialog", {
    name: "HokieAssist walkthrough",
  });
  await expect(dialog).toBeVisible();
  await expect
    .poll(() =>
      preview.evaluate((element) => (element as HTMLVideoElement).paused),
    )
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await calc.click();
  await expect(hokie).toHaveAttribute("aria-expanded", "false");
  const calcPanel = gallery.getByRole("region", { name: "CalcGuard" });
  await calcPanel.getByRole("button", { name: "Safety Codes" }).click();
  await expect(
    calcPanel.getByText("Email contacts with location"),
  ).toBeVisible();
  await calcPanel.getByRole("button", { name: "Emergency Contacts" }).click();
  await expect(calcPanel.getByText("contact@example.com")).toBeVisible();
  await calcPanel.getByRole("button", { name: "Emergency Features" }).click();
  await expect(calcPanel.getByText(/Simulation only/)).toBeVisible();
  await bakery.focus();
  await page.keyboard.press("Home");
  await expect(homecrew).toBeFocused();
  await expect(homecrew).toHaveAttribute("aria-expanded", "true");
});

test("keeps project media still under reduced motion until playback is requested", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#projects");
  const gallery = page.locator("#projects");
  await gallery.getByRole("button", { name: "Cinthia’s Bakery" }).click();
  const preview = gallery.getByLabel("Cinthia’s Bakery gameplay", {
    exact: true,
  });
  await preview.scrollIntoViewIfNeeded();
  await expect(preview).toHaveAttribute(
    "poster",
    "/projects/bakery-storefront.webp",
  );
  await expect(preview).not.toHaveAttribute("src");
  await gallery
    .getByRole("button", { name: "Play Cinthia’s Bakery gameplay" })
    .click();
  await expect
    .poll(() =>
      preview.evaluate((element) => (element as HTMLVideoElement).paused),
    )
    .toBe(false);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      preview.evaluate((element) => (element as HTMLVideoElement).paused),
    )
    .toBe(true);
});

test("presents both awards without motion and uses cards on small screens", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const gallery = page.locator("#award-gallery");
  if (!isMobile) {
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect
      .poll(() => gallery.evaluate((element) => element.scrollLeft))
      .toBeGreaterThan(100);
    await expect(
      page.getByRole("button", { name: "Next", exact: true }),
    ).toBeDisabled();
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(
    page.getByRole("heading", { name: "Third place" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "First place" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Next", exact: true }),
  ).toBeHidden();
});
