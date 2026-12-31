import { test, expect, type Page } from "@playwright/test";
async function scrollToField(page: Page, field: string) {
  await page.locator(`[data-field=${field}]`).evaluate((element) =>
    window.scrollTo({
      top: element.getBoundingClientRect().top + window.scrollY - 330,
      behavior: "instant",
    }),
  );
}
test("the career network follows the field being read and stays in its section", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/en");
  await expect(page.locator("h1 [data-active]")).toHaveCount(1);
  for (const field of ["bank", "tax"]) {
    await scrollToField(page, field);
    await expect(page.locator("article[data-active]")).toHaveAttribute(
      "data-field",
      field,
    );
  }
  await page.locator("#about").evaluate((element) =>
    window.scrollTo({
      top: element.getBoundingClientRect().top + window.scrollY - 70,
      behavior: "instant",
    }),
  );
  const [stage, about] = await page.evaluate(() => [
    document.querySelector(".story-stage")!.getBoundingClientRect().bottom,
    document.querySelector("#about")!.getBoundingClientRect().top,
  ]);
  expect(stage).toBeLessThanOrEqual(about + 1);
  expect(errors).toEqual([]);
});
test("the career network can be paused and respects reduced motion", async ({
  page,
}) => {
  const frame = () =>
    page
      .locator(".story-stage canvas")
      .evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  await page.goto("/en");
  const first = await frame();
  await expect.poll(frame).not.toBe(first);
  await page.getByRole("button", { name: "Pause animation" }).click();
  await page.waitForTimeout(100);
  const paused = await frame();
  await page.waitForTimeout(400);
  expect(await frame()).toBe(paused);
  await expect(
    page.getByRole("button", { name: "Play animation" }),
  ).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const still = await frame();
  await page.waitForTimeout(400);
  expect(await frame()).toBe(still);
});
