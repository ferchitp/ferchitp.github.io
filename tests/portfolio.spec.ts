import { expect, test } from "@playwright/test";

test("loads the portfolio and fits the viewport", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Software Engineering & AI.",
  );
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(8);
  await expect(page.locator(".hero-still")).toBeVisible();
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
    await expect(page.getByRole("button", { name: "Close", exact: true })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About" })
    .click();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "About" }),
  ).toHaveAttribute("aria-current", "location");
  const flip = page.getByRole("button", { name: "Show back of developer ID" });
  await flip.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Show front of developer ID" }),
  ).toBeFocused();
  await expect(
    page.getByText("Research interests", { exact: true }),
  ).toBeVisible();

  await page
    .getByRole("button", { name: "AI & development", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /^Python,/ })).toHaveCount(0);
  await page.getByRole("button", { name: /^Bandit,/ }).click();
  await expect(
    page
      .getByRole("complementary", { name: "Selected skill" })
      .getByRole("link", { name: "Sentra" }),
  ).toHaveAttribute("href", "#sentra");
});

test("plays the intro by request, pauses offscreen and exposes its transcript", async ({
  page,
}) => {
  await page.goto("/");
  const video = page.locator("video");
  expect(await video.evaluate((element) => (element as HTMLVideoElement).paused)).toBe(true);
  await page.getByRole("button", { name: "Mute", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Mute", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Closed captions" }).click();
  expect(await video.evaluate((element) => (element as HTMLVideoElement).textTracks[0].mode)).toBe(
    "showing",
  );
  await page.getByRole("button", { name: "Play intro" }).click();
  await expect(page.getByRole("button", { name: "Pause intro" })).toBeVisible();
  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0.1);
  await page.locator("#research").scrollIntoViewIfNeeded();
  await expect
    .poll(() => video.evaluate((element) => (element as HTMLVideoElement).paused))
    .toBe(true);
  await expect(
    page.getByRole("button", { name: "Resume intro" }),
  ).toBeVisible();
  await page.locator(".transcript summary").click();
  await expect(page.locator(".transcript")).toContainText(
    "I’m a computer science student at Virginia Tech",
  );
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
  const hokie = projects.getByRole("button", { name: /HokieAssist/ });
  await hokie.focus();
  await page.keyboard.press("Enter");
  await expect(hokie).toHaveAttribute("aria-expanded", "true");
  await expect(
    projects.getByRole("button", { name: /HomeCrew/ }),
  ).toHaveAttribute("aria-expanded", "false");
  await expect(
    projects
      .getByRole("region", { name: /HokieAssist/ })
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
