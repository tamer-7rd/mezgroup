import { expect, test } from "@playwright/test";

const sections = [
  "video-hero", "second-hero", "statistics", "company-values",
  "customer-segments", "featured-projects", "product-categories",
  "brand-culture", "team", "contact-cta",
];

for (const lang of ["az", "ru", "en"]) {
  test(`Home renders and hydrates in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) {
        errors.push(message.text());
      }
    });

    const response = await page.goto(`/${lang}`);
    expect(response?.status()).toBe(200);
    const html = await response?.text();
    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toContain('name="robots" content="noindex"');
    for (const section of sections) expect(html).toContain(`id="${section}"`);

    expect(await page.locator("main > section").evaluateAll((elements) => elements.map((element) => element.id))).toEqual(sections);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("MEZ Group");
    // Real WhatsApp messages are never sent: only the link target is checked
    const whatsapp = page.locator("#contact-cta a.btn-whatsapp");
    await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/994502410363\?text=.+/);
    await expect(page.locator("footer a[href='https://wa.me/994502410363']")).toBeVisible();
    expect(await page.locator("#video-hero img").evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return image.naturalWidth;
    })).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    const slider = page.locator("#featured-projects");
    const title = slider.getByRole("heading", { level: 3 });
    const initial = await title.textContent();
    await slider.getByRole("button").nth(1).press("Enter");
    await expect(title).not.toHaveText(initial ?? "");
    await slider.getByRole("button").nth(0).press("Enter");
    await expect(title).toHaveText(initial ?? "");
    await slider.getByRole("button").nth(0).press("Enter");
    await expect(title).not.toHaveText(initial ?? "");

    for (const [section, path] of [
      ["featured-projects", "portfolio"], ["product-categories", "products"],
      ["brand-culture", "culture"], ["team", "about"],
    ]) {
      await expect(page.locator(`#${section} a[href="/${lang}/${path}"]`).first()).toBeVisible();
    }
    await slider.getByRole("link").click();
    await expect(page).toHaveURL(`/${lang}/portfolio`);
    expect(errors).toEqual([]);
  });
}

test("menu, language switch, deep link and HTTP 404", async ({ page, request }) => {
  await page.goto("/az");
  const trigger = page.locator('button[aria-controls="site-menu"]');
  const menu = page.locator("#site-menu");
  await expect(menu).toBeHidden();
  await trigger.press("Enter");
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.locator('a[href="/az/about"]').click();
  await expect(page).toHaveURL("/az/about");
  await page.locator('header a[href="/en/about"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect((await page.reload())?.status()).toBe(200);
  expect((await request.get("/de/about")).status()).toBe(404);
});

test("language switching keeps the menu open and updates its links", async ({ page, isMobile }) => {
  await page.goto("/az/about");
  const trigger = page.locator('button[aria-controls="site-menu"]');
  const menu = page.locator("#site-menu");

  await trigger.press("Enter");
  await expect(menu.getByRole("link").first()).toBeFocused();

  const english = page.getByRole("link", { name: "EN", exact: true });
  if (isMobile) await english.tap();
  else await english.click();

  await expect(page).toHaveURL("/en/about");
  await expect(english).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("link", { name: "About us" })).toHaveAttribute("href", "/en/about");

  const russian = page.getByRole("link", { name: "RU", exact: true });
  await russian.press("Enter");
  await expect(page).toHaveURL("/ru/about");
  await expect(menu.getByRole("link", { name: "О компании" })).toHaveAttribute("href", "/ru/about");

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.press("Enter");
  await page.locator("footer").getByRole("link").first().focus();
  await expect(menu).toBeHidden();
});
