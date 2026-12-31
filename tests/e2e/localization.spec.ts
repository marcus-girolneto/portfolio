import { test, expect, type Page } from "@playwright/test";
async function choosePreference(page: Page, label: string, option: string) {
  await page.getByRole("button", { name: label, exact: true }).click();
  await page.getByRole("menuitemradio", { name: option, exact: true }).click();
}
test("six server-rendered languages, corrected identity and a real portrait", async ({
  page,
  request,
}) => {
  const headings = {
    en: "I’ve built software",
    pt: "Já criei software",
    es: "He creado software",
    de: "Ich habe Software",
    fr: "J’ai créé",
    zh: "我曾",
  };
  for (const [locale, heading] of Object.entries(headings)) {
    const response = await page.goto(`/${locale}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
    await expect(page.locator(".portrait strong")).toHaveText(
      "Marcus Vinicius Girolneto Sousa",
    );
    const image = page.getByAltText("Marcus Vinicius Girolneto Sousa");
    await expect(image).toHaveCount(1);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.goto(`/${locale}/projects/arconta`);
    await expect(page.locator("article.case-prose h2").first()).not.toBeEmpty();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  const response = await request.get("/de");
  const html = await response.text();
  expect(html).toContain('hrefLang="pt"');
  expect(html).toContain("Marcus Vinicius Girolneto Sousa");
});
test("language switch preserves the case-study destination and changes html language", async ({
  page,
}) => {
  await page.goto("/en/projects/ledger");
  await choosePreference(page, "Language", "Português");
  await expect(page).toHaveURL(/\/pt\/projects\/ledger$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt");
  await expect(
    page.getByRole("heading", { name: "O problema de engenharia" }),
  ).toBeVisible();
  await choosePreference(page, "Idioma", "Deutsch");
  await expect(page).toHaveURL(/\/de\/projects\/ledger$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
});
