import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("custom menus support flags, keyboard selection, dismissal and focus return", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/pt");
  const language = page.getByRole("button", { name: "Idioma", exact: true });
  await expect(language).toBeEnabled();
  await language.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menu", { name: "Idioma", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("menuitemradio")).toHaveCount(6);
  await expect(
    page.getByRole("menuitemradio", { name: "Português", exact: true }),
  ).toBeFocused();
  await expect(page.locator(".language-popover .locale-flag svg")).toHaveCount(
    6,
  );
  expect(
    await page.locator(".language-popover").evaluate((el) => {
      const box = el.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth;
    }),
  ).toBe(true);
  await page.screenshot({
    path: `test-results/${testInfo.project.name}-language-menu.png`,
    animations: "disabled",
  });
  const axe = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    axe.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.failureSummary),
    })),
  ).toEqual([]);
  await page.keyboard.press("End");
  await expect(
    page.getByRole("menuitemradio", { name: "简体中文", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Home");
  await expect(
    page.getByRole("menuitemradio", { name: "English", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(language).toBeFocused();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await language.click();
  await page.locator("h1").click();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await language.click();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(
    testInfo.project.name === "mobile"
      ? page.getByRole("button", { name: "Abrir navegação" })
      : page.getByRole("link", { name: "Contato", exact: true }),
  ).toBeFocused();
  await page.setViewportSize({ width: 320, height: 740 });
  await language.click();
  expect(
    await page.locator(".language-popover").evaluate((el) => {
      const box = el.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth;
    }),
  ).toBe(true);
});
