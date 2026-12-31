import { test, expect } from "@playwright/test";
import { existsSync } from "node:fs";
import { resume } from "../../src/data/resume";
import { sections } from "../../src/lib/sections";
for (const width of [320, 375, 425, 768, 1024, 1280, 1440, 1920]) {
  test("layout " + width, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: width < 760 ? 812 : 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    for (const section of sections(resume))
      await expect(
        page.getByRole("heading", { name: section, exact: true }),
      ).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath(width + ".png"),
      fullPage: true,
    });
  });
}
test("navigation, disclosure and safe external links", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.locator("summary").first().click();
  await expect(page.getByText("Outcome", { exact: true })).toBeVisible();
  const links = await page
    .locator('a[href^="https"]')
    .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
  expect(links).toContain(resume.contact.socials[0]?.url);
  await expect(page.locator('a[href^="javascript:"]')).toHaveCount(0);
});
test("keyboard menu and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  const toggle = page.getByRole("button", { name: "Menu" });
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByRole("navigation").getByText("Skills").click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator(".cursor")).toBeHidden();
});
test("resume action and A4 mode", async ({ page }, testInfo) => {
  await page.goto("/");
  const button = page.locator(".hero .primary");
  if (existsSync("public/documents/resume.pdf")) {
    const download = page.waitForEvent("download");
    await button.click();
    expect((await download).suggestedFilename()).toBe("resume.pdf");
  } else {
    await page.evaluate(() => {
      window.print = () => {
        document.title = "Print requested";
      };
    });
    await button.click();
    await expect(page).toHaveTitle("Print requested");
  }
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator(".print-intro")).toBeVisible();
  await page.pdf({ path: testInfo.outputPath("resume.pdf"), format: "A4" });
});
test("copy email", async ({ page, context }) => {
  test.skip(!resume.contact.email);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByText("Copied!")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    resume.contact.email,
  );
});
test("pointer ring expands and contracts without blocking clicks", async ({
  page,
}) => {
  await page.goto("/");
  const ring = page.locator(".cursor");
  await page.locator(".actions .secondary").hover();
  await expect(ring).toHaveAttribute("data-hover", "true");
  await expect(ring).toHaveCSS("pointer-events", "none");
  await page.locator("h1").first().hover();
  await expect(ring).toHaveAttribute("data-hover", "false");
});
