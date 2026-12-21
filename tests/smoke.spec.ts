import { expect, test, type Locator, type Page } from "@playwright/test";
import { locales } from "../app/config/locales.ts";
import { pages, registry, pagePath } from "../app/config/pages.ts";
import { release, siteUrl } from "../app/config/site.ts";
import { homeCopy } from "../app/content/home.ts";
import { content } from "../app/content/index.ts";
import { companyMetrics, contacts, developer, instagram, office, productCategories, tenders } from "../app/content/shared.ts";

const robots = release ? "index, follow" : "noindex";
const whatsapp = `https://wa.me/${contacts.phones[0].tel.slice(1)}`;

async function checkPhones(container: Locator) {
  const links = container.locator('a[href^="tel:"]');
  await expect(links).toHaveCount(2);
  for (const [index, phone] of contacts.phones.entries()) {
    await expect(links.nth(index)).toBeVisible();
    await expect(links.nth(index)).toHaveAttribute("href", `tel:${phone.tel}`);
    await expect(links.nth(index)).toContainText(phone.display);
  }
}

async function checkWhatsApp(page: Page, path: string, message: (source: string) => string, details = false) {
  const container = page.locator(details ? ".contact-details" : "#contact-cta");
  await checkPhones(container);
  const link = container.locator(details ? 'a[href^="https://wa.me/"]' : "a.btn-whatsapp");
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", `${whatsapp}?text=${encodeURIComponent(message(path))}`);
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  // Prevent navigation even while exercising the real click handler.
  const href = await link.evaluate((anchor: HTMLAnchorElement) => {
    anchor.addEventListener("click", (event) => event.preventDefault(), { once: true });
    anchor.click();
    return anchor.href;
  });
  const source = new URL(page.url()).origin + path;
  expect(href).toBe(`${whatsapp}?text=${encodeURIComponent(message(source))}`);
  const text = new URL(href).searchParams.get("text");
  expect(text).toContain(source);
  expect(text).toContain("MEZ Group");
  expect(text).not.toContain("private-query");
  expect(text).not.toContain("private-fragment");
}

const finalCounts = companyMetrics.map(({ value, suffix }) => `${value}${suffix}`);
const sections = [
  "video-hero", "second-hero", "statistics", "company-values",
  "customer-segments", "featured-projects", "product-categories",
  "brand-culture", "team", "contact-cta",
];

for (const lang of locales) {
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
    expect(html).toContain(`name="robots" content="${robots}"`);
    for (const section of sections) expect(html).toContain(`id="${section}"`);

    expect(await page.locator("main > section").evaluateAll((elements) => elements.map((element) => element.id))).toEqual(sections);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(homeCopy[lang].heroTitle);
    await expect(page.locator("#team .team-portrait")).toHaveCount(4);
    await expect(page.locator("#product-categories a.category")).toHaveCount(8);
    await expect(page.locator("#product-categories .text-link")).toHaveAttribute("href", instagram.url);
    await checkWhatsApp(page, `/${lang}`, homeCopy[lang].whatsappMessage);
    const footer = page.locator("footer");
    await checkPhones(footer);
    for (const href of [whatsapp, contacts.facebook, instagram.url, developer.url]) {
      await expect(footer.locator(`a[href="${href}"]`)).toBeVisible();
    }
    await expect(footer.locator(`a[href="mailto:${contacts.email}"]`)).toHaveCount(2);
    expect(await page.locator("#video-hero img").evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return image.naturalWidth;
    })).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

    const slider = page.locator("#featured-projects");
    await expect(slider.locator(".project-photos img")).toHaveCount(10);
    await expect(slider.locator(".project-description")).toHaveCount(10);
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
      ["brand-culture", "culture"], ["team", "team"],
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
  await expect(menu.getByRole("link", { name: "О нас" })).toHaveAttribute("href", "/ru/about");

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.press("Enter");
  await page.locator("footer").getByRole("link").first().focus();
  await expect(menu).toBeHidden();
});

const companyRoutes = ["about", "team", "culture"] as const;
const headings = {
  az: ["Şirkət haqqında", "Komandamız", "MEZ Group Mədəniyyəti"],
  ru: ["О компании", "Наша команда", "Культура MEZ Group"],
  en: ["About Company", "Our Team", "MEZ Group Culture"],
} as const;

test.describe("Company section", () => {
  let errors: string[];
  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
    });
  });
  test.afterEach(() => {
    expect(errors).toEqual([]);
  });

  for (const lang of locales) {
    test(`Entry points and counters in ${lang}`, async ({ page }) => {
      await page.goto(`/${lang}`);
      const counters = page.locator("#statistics dd");
      await page.locator("#statistics").scrollIntoViewIfNeeded();
      await expect(counters).toHaveText(finalCounts);
      await expect(page.locator("#team a.btn")).toHaveText(headings[lang][1]);
      for (const [selector, path] of [
        ["#video-hero .hero-action", "about"], ["#team a.btn", "team"],
        ["#brand-culture a.btn", "culture"], ["#site-menu", "about"], ["#site-menu", "culture"],
      ] as const) {
        if (selector === "#site-menu") {
          await page.locator(".menu-toggle").click();
          await page.locator(`#site-menu a[href="/${lang}/${path}"]`).click();
        } else {
          await page.locator(selector).click();
        }
        await expect(page).toHaveURL(`/${lang}/${path}`);
        await expect(page.locator(".company-nav a[aria-current]")).toHaveAttribute("href", `/${lang}/${path}`);
        await expect(page.locator("main h1")).toHaveText(headings[lang][companyRoutes.indexOf(path)]!);
        if (path === "about") {
          await page.locator("#statistics").scrollIntoViewIfNeeded();
          await expect(counters).toHaveText(finalCounts);
          await expect(page.locator(".about-directions > li")).toHaveCount(4);
          await expect(page.locator(".workflow-steps > li")).toHaveCount(6);
          await expect(page.locator(".workflow-note")).toContainText(content[lang].company.about.warehouse.text);
          await expect(page.locator("#about-directions a")).toHaveAttribute("href", `/${lang}/products`);
          await expect(page.locator("#about-clients a")).toHaveAttribute("href", `/${lang}/portfolio`);
        }
        await page.goBack();
        await expect(page).toHaveURL(`/${lang}`);
      }
    });

    test(`Persistent layout and history in ${lang}`, async ({ page }) => {
      await page.goto(`/${lang}/about`);
      const shell = await page.locator(".site-header, .company-nav, .site-footer").elementHandles();
      expect(shell).toHaveLength(3);
      for (const path of ["team", "culture", "about"]) {
        const link = page.locator(`.company-nav a[href="/${lang}/${path}"]`);
        await link.focus();
        await link.press("Enter");
        await expect(page).toHaveURL(`/${lang}/${path}`);
        await expect(link).toBeFocused();
        await expect(link).toHaveAttribute("aria-current", "page");
        await expect(link).toHaveCSS("border-bottom-color", "rgb(226, 120, 42)");
        for (const node of shell) expect(await node.evaluate((el) => el.isConnected)).toBe(true);
      }
      await page.goBack();
      await expect(page.locator(".culture-story")).toHaveCount(4);
      await page.goForward();
      await expect(page.locator(".company-overview")).toBeVisible();
    });

    for (const [index, path] of companyRoutes.entries()) {
      test(`Direct entry, reload and language change on /${lang}/${path}`, async ({ page, isMobile }) => {
        const url = `/${lang}/${path}`;
        const response = await page.goto(url);
        expect(response?.status()).toBe(200);
        const html = await response!.text();
        const markup = html.split("<script")[0]!;
        expect(markup).toContain(`<html lang="${lang}"`);
        expect(markup).toContain(`name="robots" content="${robots}"`);
        expect(markup).toContain(`<title>${headings[lang][index]}`);
        expect(markup).toMatch(/name="description" content="[^"]+"/);
        expect(markup).toContain(`>${headings[lang][index]}</h1>`);
        const nav = markup.match(/<nav class="company-nav".*?<\/nav>/s)?.[0];
        for (const target of companyRoutes) expect(nav).toContain(`href="/${lang}/${target}"`);
        for (const [i, marker] of ["company-overview", "team-hierarchy", "culture-stories"].entries()) {
          expect(markup.includes(marker)).toBe(i === index);
        }
        expect((await page.reload())?.status()).toBe(200);
        await expect(page.locator("main h1")).toHaveText(headings[lang][index]!);
        await expect(page.locator(".company-nav a")).toHaveText([...headings[lang]]);
        await expect(page.locator(".company-nav [aria-current=page]")).toHaveAttribute("href", url);
        await expect(page.locator("#site-menu a")).toHaveCount(8);
        await expect(page.locator(`footer a[href="/${lang}/team"], #site-menu a[href="/${lang}/team"]`)).toHaveCount(2);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        if (path === "team") {
          expect(await page.locator(".team-level").evaluateAll((rows) => rows.map((row) => row.children.length))).toEqual([1, 2, 2]);
          await expect(page.locator('.team-portrait img[alt*=" — "]')).toHaveCount(5);
          // Our Team has its own menu and Footer links, marked as the current page; About is not
          await expect(page.locator('#site-menu a[aria-current="page"], footer a[aria-current="page"]')).toHaveCount(2);
          await expect(page.locator('#site-menu a[aria-current="page"]')).toHaveAttribute("href", `/${lang}/team`);
          await expect(page.locator('#site-menu a[aria-current="true"], footer a[aria-current="true"]')).toHaveCount(0);
        }
        if (path === "culture") {
          const stories = page.locator(".culture-story");
          await expect(stories).toHaveCount(4);
          for (const [i, story] of (await stories.all()).entries()) {
            const photo = await story.locator("figure").boundingBox();
            const panel = await story.locator(".panel").boundingBox();
            if (isMobile) expect(photo!.y).toBeLessThan(panel!.y);
            else expect(photo!.x < panel!.x).toBe(i % 2 === 0);
          }
        }
        const trigger = page.locator(".menu-toggle");
        await trigger.press("Enter");
        await expect(page.locator("#site-menu a").first()).toBeFocused();
        const next = lang === "az" ? "en" : lang === "en" ? "ru" : "az";
        const language = page.locator(`.language-link[lang="${next}"]`);
        if (isMobile) await language.tap();
        else await language.click();
        await expect(page).toHaveURL(`/${next}/${path}`);
        await expect(language).toBeFocused();
        await expect(trigger).toHaveAttribute("aria-expanded", "true");
        await expect(page.locator(".company-nav [aria-current]")).toHaveAttribute("href", `/${next}/${path}`);
        await expect(page.locator(`#site-menu a[href^="/${next}"]`)).toHaveCount(8);
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
        await expect(page.locator("#site-menu")).toHaveAttribute("inert", "");
      });
    }
  }
});

test("Flat routes, static HTML and real 404s", async ({ request }) => {
  expect(registry.map(({ id }) => id)).toEqual(["home", "about", "team", "products", "services", "portfolio", "culture", "contact"]);
  expect(contacts.whatsapp).toBe(contacts.phones[0].tel.slice(1));
  expect(new Set(contacts.phones.map(({ tel }) => tel)).size).toBe(2);
  expect((await request.get("/", { maxRedirects: 0 })).headers().location).toBe("/az");
  for (const lang of locales) {
    for (const page of registry) {
      const response = await request.get(pagePath(lang, page));
      if (release && !page.published) {
        expect(response.status()).toBe(404);
        continue;
      }
      expect(response.status()).toBe(200);
      const html = await response.text();
      expect(html).toContain(`<html lang="${lang}"`);
      expect(html).toContain(`name="robots" content="${robots}"`);
      const heading = page.id === "about" || page.id === "team" || page.id === "culture"
        ? content[lang].company.pages[page.id].title : content[lang].navigation[page.id];
      expect(html).toContain(`<title>${heading}${page.id === "culture" ? "" : " | MEZ Group"}</title>`);
      expect(html).toMatch(/name="description" content="[^"]+"/);
      expect(html.match(/<h1[ >]/g)).toHaveLength(1);
      const menu = html.match(/<nav id="site-menu".*?<\/nav>/s)?.[0];
      const footer = html.match(/<footer.*?<\/footer>/s)?.[0];
      const head = html.split("</head>")[0]!;
      const enabled = registry.filter((entry) => !release || entry.published);
      expect(pages).toEqual(enabled);
      expect(menu?.match(/<a /g)).toHaveLength(enabled.length);
      expect([...menu!.matchAll(/href="([^"]+)"/g)].map((match) => match[1])).toEqual(enabled.map((entry) => pagePath(lang, entry)));
      for (const entry of registry) {
        const href = `href="${pagePath(lang, entry)}"`;
        if (release && !entry.published) expect(html).not.toContain(href);
        else expect(footer).toContain(href);
      }
      if (release) {
        expect(head).toContain(`rel="canonical" href="${siteUrl + pagePath(lang, page)}"`);
        expect(head.match(/rel="alternate"/g)).toHaveLength(3);
        for (const locale of locales) {
          expect(head.toLowerCase()).toContain(`hreflang="${locale}" href="${siteUrl + pagePath(locale, page)}"`);
        }
      } else {
        expect(head).not.toMatch(/rel="(?:canonical|alternate)"/);
      }
    }
    for (const invalid of ["about/company", "about/team", "about/culture", "missing"]) {
      expect((await request.get(`/${lang}/${invalid}`)).status()).toBe(404);
    }
  }
  for (const path of ["/de/team", "/images/missing.webp", "/unknown"]) {
    const result = await request.get(path);
    expect(result.status()).toBe(404);
    expect(await result.text()).toContain('name="robots" content="noindex"');
  }
});

test("Reduced motion and narrow company navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ["/ru", "/ru/about"]) {
    await page.goto(path);
    await expect(page.locator("#statistics dd")).toHaveText(finalCounts);
  }
  await page.goto("/ru/culture");
  const active = page.locator(".company-nav a[aria-current]");
  await expect(active).toBeInViewport({ ratio: 1 });
  await active.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator(".company-nav a").nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/ru/team");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

for (const lang of locales) {
  test(`Contact page renders and hydrates in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
    });
    // Keep the test offline: the Google map frame gets an empty page
    await page.route(/^https:\/\/maps\.google\.com\//, (route) => route.fulfill({ contentType: "text/html", body: "" }));

    const response = await page.goto(`/${lang}/contact?source=private-query#private-fragment`);
    expect(response?.status()).toBe(200);
    const html = await response?.text();
    expect(html).toContain('class="contact-details"');
    expect(html).toContain('id="contact-cta"');

    const details = page.locator(".contact-details");
    await expect(page.locator("h1")).toHaveText(content[lang].navigation.contact);
    await checkWhatsApp(page, `/${lang}/contact`, content[lang].contactPage.whatsappMessage, true);
    await checkWhatsApp(page, `/${lang}/contact`, content[lang].contactPage.whatsappMessage);
    await checkPhones(page.locator("footer"));
    for (const href of [`mailto:${contacts.email}`, contacts.facebook, instagram.url]) {
      await expect(details.locator(`a[href="${href}"]`)).toBeVisible();
    }
    await expect(details.locator("address")).toHaveText(content[lang].address);
    await expect(details.locator(".contact-directions")).toHaveAttribute("href",
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`);

    const map = details.locator("iframe");
    await expect(map).toHaveAttribute("referrerpolicy", "no-referrer");
    await expect(map).toHaveAttribute("title", /\S/);
    await expect(map).toHaveAttribute("src", new RegExp(`^https://maps\\.google\\.com/maps\\?q=.+&hl=${lang}&output=embed$`));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

for (const lang of locales) {
  test(`Services page renders and hydrates in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
    });

    const response = await page.goto(`/${lang}/services`);
    expect(response?.status()).toBe(200);
    const html = await response?.text();
    expect(html).toContain('class="workflow-steps"');
    expect(html).toContain('id="contact-cta"');

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".workflow-steps > li")).toHaveCount(5);
    // One arrow between each pair of steps, hidden from assistive technology
    await expect(page.locator('.workflow-arrow[aria-hidden="true"]')).toHaveCount(4);
    // Directions reuse the Home segments module: rotating photos and a button per block
    const directions = page.locator("#service-directions article.split-story");
    await expect(directions).toHaveCount(3);
    await expect(directions.locator(".rotator-bars button").first()).toBeVisible();
    await expect(directions.locator("a.btn").first()).toHaveAttribute("href", `/${lang}/portfolio`);
    await expect(page.locator("h1")).toHaveText(content[lang].navigation.services);
    await expect(directions.first()).toContainText(content[lang].servicesPage.directions.tenders.text);
    await checkWhatsApp(page, `/${lang}/services`, content[lang].servicesPage.whatsappMessage);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

for (const lang of locales) {
  test(`Portfolio page renders and hydrates in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
    });

    const response = await page.goto(`/${lang}/portfolio`);
    expect(response?.status()).toBe(200);
    const html = await response?.text();
    expect(html).toContain('class="company-overview');
    expect(html).toContain('id="featured-projects"');

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveText(content[lang].navigation.portfolio);
    await expect(page.locator(".company-overview p").first()).toBeVisible();
    await expect(page.locator(".company-overview p")).toHaveText([...content[lang].portfolioPage.overview]);
    // Same project module as Home: arrows switch the project, no link back to this page
    const slider = page.locator("#featured-projects");
    await expect(slider.locator(".project-photos img")).toHaveCount(10);
    await expect(slider.locator(".project-description")).toHaveCount(10);
    const title = slider.getByRole("heading", { level: 3 });
    const initial = await title.textContent();
    await slider.getByRole("button").nth(1).press("Enter");
    await expect(title).not.toHaveText(initial ?? "");
    await slider.getByRole("button").nth(0).press("Enter");
    await expect(title).toHaveText(initial ?? "");
    expect(tenders.url).toMatch(/^https:\/\/www\.etender\.gov\.az\//);
    await expect(slider.getByRole("link")).toHaveAttribute("href", tenders.url);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

for (const lang of locales) {
  test(`Products categories, social link and CTA in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydrat/i.test(message.text())) errors.push(message.text());
    });
    const path = `/${lang}/products`;
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const html = await response!.text();
    const copy = content[lang].productsPage;
    await expect(page.locator("h1")).toHaveText(content[lang].navigation.products);
    await expect(page.locator(".products-intro p")).toHaveText(copy.lead);
    const cards = page.locator("article.product-category");
    await expect(cards).toHaveCount(8);
    for (const [index, { id }] of productCategories.entries()) {
      expect(html).toContain(`id="product-${id}"`);
      const card = cards.nth(index);
      await expect(card).toHaveAttribute("id", `product-${id}`);
      await expect(card.locator("h2")).toHaveText(homeCopy[lang].categories.items[id]);
      await expect(card).toContainText(copy.categories[id].text);
      await expect(card.locator("li")).toHaveText([...copy.categories[id].uses]);
      await expect(card.locator("img")).toHaveAttribute("src", /^\/images\/products\/.+\.webp$/);
    }
    await expect(page.locator(".products-instagram a")).toHaveAttribute("href", instagram.url);
    await checkWhatsApp(page, path, copy.whatsappMessage);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator(`footer nav a[href="/${lang}/services"]`).click();
    await expect(page).toHaveURL(`/${lang}/services`);
    expect(errors).toEqual([]);
  });
}
