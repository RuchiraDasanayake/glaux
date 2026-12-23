import { existsSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";

const release = JSON.parse(readFileSync("src/akuru/release.json", "utf8")) as {
  version: string;
  files: Record<"setup" | "portable", { name: string; sha256: string }>;
};
const installerUrl = (name: string) =>
  new RegExp(`^https://[^/]+/.*${name.replace(/[.]/g, "\\.")}$`);

// The Akuru page asks the download host for the newest release. Answer with the bundled one, so a run
// neither depends on that host nor on its CORS rules (which allow useglaux.com, not the preview server).
const serveRelease = (page: Page, body: object) =>
  page.route("**/akuru/release.json", (route) =>
    route.fulfill({ json: body, headers: { "access-control-allow-origin": "*" } }),
  );
test.beforeEach(({ page }) => serveRelease(page, release));

test("home exposes its primary content and metadata", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/");

  const title = "Glaux | Bookkeeping & Sinhala Typing";
  await expect(page).toHaveTitle(title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Ledger.*Akuru/,
  );
  for (const prefix of ["og", "twitter"]) {
    const key = prefix === "og" ? "property" : "name";
    const meta = (field: string) => page.locator(`meta[${key}="${prefix}:${field}"]`);
    await expect(meta("title")).toHaveAttribute("content", title);
    await expect(meta("description")).toHaveAttribute("content", /Ledger.*Akuru/);
    await expect(meta("image:alt")).toHaveAttribute("content", /Software for everyday work/);
  }
  const metadata = await page.locator('script[type="application/ld+json"]').textContent();
  const schema: unknown = JSON.parse(metadata ?? "null");
  expect(schema).toMatchObject({
    "@graph": [
      {
        "@type": "Organization",
        slogan: "Software for everyday work.",
        brand: [
          { name: "Glaux Ledger", url: "https://ledger.useglaux.com/" },
          { name: "Glaux Akuru", url: "https://useglaux.com/akuru/" },
          { name: "Glaux Markets", description: expect.stringContaining("Development ongoing") },
        ],
      },
      { "@type": "WebSite" },
    ],
  });
  expect(schema).not.toHaveProperty("@graph.0.brand.2.url");
  expect(metadata).not.toMatch(/voice|receipt/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://useglaux.com/",
  );

  const socialImage = await page.request.get("/og-image.png");
  const brandIcon = await page.request.get("/brand-icon-512.png");
  expect(socialImage.ok()).toBeTruthy();
  expect(brandIcon.ok()).toBeTruthy();
  expect(errors).toEqual([]);
});

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeAttached();
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("the linked product row has a matching hit area", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { name: "Glaux Ledger" });
  await heading.scrollIntoViewIfNeeded();
  const box = await heading.boundingBox();
  expect(box).not.toBeNull();

  const targetHref = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.closest("a")?.getAttribute("href"),
    { x: box!.x + box!.width / 2, y: box!.y + box!.height / 2 },
  );
  expect(targetHref).toBe("https://ledger.useglaux.com");
});

test("the Glaux Akuru row leads to its download page", async ({ page }) => {
  await page.goto("/");
  const akuru = page.locator(".product", { hasText: "Glaux Akuru" });
  await expect(akuru.getByRole("link", { name: "Download Glaux Akuru" })).toHaveAttribute(
    "href",
    "/akuru/",
  );
  await expect(page.locator(".footer").getByRole("link", { name: "Glaux Akuru" })).toHaveAttribute(
    "href",
    "/akuru/",
  );
});

test("Akuru presents the same free tools in the hero, examples and share metadata", async ({
  page,
}) => {
  await page.goto("/akuru/");
  const title = "Glaux Akuru | Sinhala typing & text repair for Windows";
  await expect(page).toHaveTitle(title);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sinhala, typed right.");
  const hero = page.locator(".akuru-hero");
  await expect(hero.locator('[lang="si"]').first()).toHaveText("සිංහල, නිවැරදිව.");
  await expect(hero).toContainText(
    /Singlish or Wijesekara.*fix broken Sinhala.*FM Abhaya and Unicode/,
  );
  await expect(hero).toContainText("offline for free");
  await expect(hero).toContainText("14-day Pro trial");
  await expect(page.locator("#fixes h3")).toHaveText([
    /Type a message Free/,
    /Reuse an old FM notice Free/,
    /Fix letters that won’t join Free/,
    /Convert a Word document Pro/,
  ]);
  await expect(page.locator("#fixes")).toContainText("මම ගෙදර යනවා");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Singlish or Wijesekara.*FM Abhaya and Unicode for free/,
  );
  for (const prefix of ["og", "twitter"]) {
    const key = prefix === "og" ? "property" : "name";
    const meta = (field: string) => page.locator(`meta[${key}="${prefix}:${field}"]`);
    await expect(meta("title")).toHaveAttribute("content", title);
    await expect(meta("description")).toHaveAttribute("content", /FM Abhaya and Unicode.*offline/);
    await expect(meta("image")).toHaveAttribute("content", "https://useglaux.com/og-akuru.png");
    await expect(meta("image:alt")).toHaveAttribute("content", /Sinhala, typed right/);
  }
});

test("the Glaux Akuru page offers the current installers", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/akuru/");
  await expect(page.locator(".btn")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Download for Windows" })).toHaveAttribute(
    "href",
    installerUrl(release.files.setup.name),
  );
  await expect(page.getByRole("link", { name: "Portable app" })).toHaveAttribute(
    "href",
    installerUrl(release.files.portable.name),
  );
  await expect(page.getByRole("link", { name: /^Download portable/ })).toHaveAttribute(
    "href",
    installerUrl(release.files.portable.name),
  );
  await expect(page.getByText(`Version ${release.version}`, { exact: true })).toBeVisible();
  await expect(page.getByText("This download is for Windows PCs")).toHaveCount(0);

  const pricing = page.getByRole("region", { name: /^Free for typing/ });
  await expect(pricing).toContainText("14 days");
  await expect(pricing).toContainText("Bank transfer only");
  await expect(pricing).toContainText("manually attach your receipt");
  const privacyQuestion = page.getByText("Does my text go online?");
  const answer = page.locator("#questions").getByText(/Settings → Updates/);
  await expect(answer).toBeHidden();
  await privacyQuestion.press("Enter");
  await expect(answer).toBeVisible();
  await privacyQuestion.press("Space");
  await expect(answer).toBeHidden();
  await expect(page.locator("main")).not.toContainText(/eZ Cash|by card|Run anyway/i);
  const support = page.locator("#support");
  await expect(support.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
    "href",
    "https://wa.me/94724396242",
  );
  await expect(support.getByRole("link", { name: "support@useglaux.com" })).toHaveAttribute(
    "href",
    "mailto:support@useglaux.com",
  );

  await page.getByText("Check the files (SHA-256)").click();
  await expect(page.getByText(release.files.setup.sha256.toUpperCase())).toBeVisible();

  for (const asset of ["/akuru/editor.webp", "/akuru/icon.svg", "/og-akuru.png"]) {
    expect((await page.request.get(asset)).ok(), asset).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test("Akuru lists the approved prices on each plan and in search metadata", async ({ page }) => {
  await page.goto("/akuru/");
  const plans = page.locator("#pricing .akuru-plan");
  await expect(plans.locator("h3")).toHaveText([/^Free/, /^Pro/, /^Shop/]);
  await expect(plans.locator(".akuru-plan__price")).toHaveText([
    "LKR 0",
    "LKR 250 a month",
    "LKR 600 a month",
  ]);
  await expect(plans.locator(".akuru-plan__note")).toHaveText([
    "Also available after the trial",
    "or LKR 2,500 a year",
    "or LKR 6,000 a year",
  ]);
  await expect(plans.last()).toContainText("20% less than three separate Pro licences");
  const metadata = await page.locator('script[type="application/ld+json"]').textContent();
  const schema: unknown = JSON.parse(metadata ?? "null");
  expect(schema).toMatchObject({
    "@type": "SoftwareApplication",
    name: "Glaux Akuru",
    description: expect.stringContaining("conversion between FM Abhaya and Unicode"),
    isAccessibleForFree: true,
    image: "https://useglaux.com/og-akuru.png",
    screenshot: "https://useglaux.com/akuru/editor.webp",
    offers: [
      { name: "Free", priceCurrency: "LKR", price: "0" },
      { name: "Pro, 1 PC, monthly", priceCurrency: "LKR", price: "250" },
      { name: "Pro, 1 PC, yearly", priceCurrency: "LKR", price: "2500" },
      { name: "Shop, up to 3 PCs, monthly", priceCurrency: "LKR", price: "600" },
      { name: "Shop, up to 3 PCs, yearly", priceCurrency: "LKR", price: "6000" },
    ],
  });
});

test("the optional Sinhala demo loads with controls and without autoplay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/akuru/");
  const player = page.locator("video");
  if (!existsSync("public/akuru/demo.mp4")) {
    await expect(player).toHaveCount(0);
    await expect(page.getByRole("link", { name: "See examples" })).toHaveAttribute(
      "href",
      "#fixes",
    );
    return;
  }
  const supported = await page.evaluate(() =>
    document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028"'),
  );
  test.skip(!supported, "This browser does not support H.264");
  await expect(player).toHaveAttribute("src", "/akuru/demo.mp4");
  await expect(player).toHaveJSProperty("controls", true);
  await expect(player).toHaveJSProperty("autoplay", false);
  await expect(player).toHaveJSProperty("videoWidth", 1920);
  await expect(player).toHaveJSProperty("videoHeight", 1080);
  await expect(player).toHaveJSProperty("duration", 60);
  await page.getByRole("link", { name: "Watch demo" }).click();
  await expect(player).toBeInViewport({ ratio: 0.99 });
  await expect(player).toHaveJSProperty("paused", true);
});

test("the Akuru hero links to the examples if the video fails", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/akuru/demo.mp4", (route) => route.abort());
  await page.goto("/akuru/");
  await page.getByRole("link", { name: "See examples" }).click();
  await expect(page.locator("#fixes")).toBeFocused();
  await expect(page.locator('video, a[href="#demo"]')).toHaveCount(0);
  await expect(page.locator("#fixes h3").first()).toBeInViewport();
});

test("a newer release on the download host replaces the one the site was built with", async ({
  page,
}) => {
  const file = (name: string, digit: string) => ({
    name,
    bytes: 120_000_000,
    sha256: digit.repeat(64),
  });
  await serveRelease(page, {
    version: "9.8.7",
    date: "2030-01-02",
    files: {
      setup: file("Glaux-Akuru-Setup-9.8.7.exe", "a"),
      portable: file("Glaux-Akuru-Portable-9.8.7.exe", "b"),
    },
  });
  await page.goto("/akuru/");
  await expect(page.getByText("Version 9.8.7", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Download for Windows" })).toHaveAttribute(
    "href",
    installerUrl("Glaux-Akuru-Setup-9.8.7.exe"),
  );
  await expect(page.getByText("9.8.7, 2 January 2030")).toBeVisible();
});

test("a broken release list leaves the bundled release in place", async ({ page }) => {
  await serveRelease(page, { version: "latest", files: {} });
  const answered = page.waitForResponse("**/akuru/release.json");
  await page.goto("/akuru/");
  await answered;
  await expect(page.getByText(`Version ${release.version}`, { exact: true })).toBeVisible();
});

test.describe("on a phone", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    userAgent:
      "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36",
  });

  test("Akuru keeps the Windows download visible on short phones", async ({ page }) => {
    await page.goto("/akuru/");
    await expect(page.getByText("This download is for Windows PCs")).toBeVisible();
    const installer = page.getByRole("link", { name: "Download for Windows" });
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [320, 568],
      [568, 320],
    ]) {
      await page.setViewportSize({ width, height });
      await expect(installer).toBeInViewport({ ratio: 0.99 });
      await expect(page.locator("#installer-spec")).toBeInViewport({ ratio: 0.99 });
    }
  });

  test("visitors can copy the Akuru page for their PC without copying an installer URL", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: (url: string) => {
            document.body.dataset.copied = url;
          },
        },
      });
    });
    await page.goto("/akuru/");
    await page.getByRole("button", { name: "Copy page link" }).click();
    await expect(page.locator("body")).toHaveAttribute(
      "data-copied",
      "https://useglaux.com/akuru/",
    );
    await expect(page.getByRole("status")).toHaveText("Link copied.");
  });
});

test("products come first and only available products have links", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link").first()).toHaveAttribute("href", "#products");
  await expect(page.locator("#top + #products")).toBeAttached();
  await expect(page.locator("#products h3")).toHaveText([
    "Glaux Ledger",
    "Glaux Akuru",
    "Glaux Markets",
  ]);
  const available = page.getByRole("list", { name: "Available now" });
  await expect(available.getByRole("link")).toHaveText([
    "Open Glaux Ledger",
    "Download Glaux Akuru",
  ]);
  const ledger = available.locator(".product", { hasText: "Glaux Ledger" });
  await expect(ledger).toContainText("English and Sinhala");
  await expect(ledger).toContainText(/unpaid bills/i);
  await expect(ledger).not.toContainText(/voice|receipt/i);
  const markets = page.locator(".product", { hasText: "Glaux Markets" });
  await expect(markets).toContainText("Development ongoing");
  await expect(markets).not.toContainText(/live/i);
  await expect(markets.locator("a")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(/Sri Lankan|More to come|Risk-first/i);
});

test("the hero offers both products alongside the Glaux owl", async ({ page }) => {
  await page.goto("/");
  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toContainText("GLAUX");
  await expect(title).toContainText("Bookkeeping & Sinhala typing");
  await expect(title).toContainText("Software for everyday work.");
  const hero = page.locator("#top");
  await expect(hero.locator(".btn")).toHaveText("Open Glaux Ledger");
  await expect(hero.locator(".btn")).toHaveAttribute("href", "https://ledger.useglaux.com");
  await expect(hero.getByRole("link", { name: "Download Glaux Akuru" })).toHaveAttribute(
    "href",
    "/akuru/",
  );
  await expect(hero.getByRole("link", { name: "Scroll" })).toHaveAttribute("href", "#products");
  await expect(page.locator(".mark-stage svg.mark-stage__mark")).toBeVisible();
  // The mark is vector artwork. Nothing on the page needs a canvas or WebGL.
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("reduced motion shows everything at once and animates nothing", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".mark-stage svg.mark-stage__mark")).toBeVisible();
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  const running = await page.evaluate(
    () => document.getAnimations().filter((animation) => animation.playState === "running").length,
  );
  expect(running).toBe(0);
});

test("content below the fold arrives when it is scrolled to", async ({ page }) => {
  await page.goto("/");
  const row = page.locator(".product", { hasText: "Glaux Ledger" });
  await row.scrollIntoViewIfNeeded();
  await expect(row).toHaveCSS("opacity", "1");
});

for (const path of ["/", "/akuru/", "/terms/", "/privacy/"]) {
  test(`${path} carries the Glaux logo in its header, its footer and its tab`, async ({ page }) => {
    await page.goto(path);
    const brand = page.locator(".site-header").getByRole("link", { name: "Glaux home" });
    await expect(brand).toBeVisible();
    await expect(brand.locator("svg")).toBeVisible();
    await expect(brand).toContainText("GLAUX");
    const lockup = page.locator(".footer").getByRole("link", { name: "Glaux home" });
    await expect(lockup.locator("svg")).toBeAttached();
    await expect(lockup).toContainText("Bookkeeping & Sinhala typing");
    const products = page.locator(".footer__col").filter({
      has: page.getByRole("heading", { name: "Products", exact: true }),
    });
    await expect(products.locator("li")).toHaveText([
      "Glaux Ledger",
      "Glaux Akuru",
      "Glaux Markets Development ongoing",
    ]);
    await expect(products.getByRole("link", { name: "Glaux Ledger" })).toHaveAttribute(
      "href",
      "https://ledger.useglaux.com",
    );
    await expect(products.getByRole("link", { name: "Glaux Akuru" })).toHaveAttribute(
      "href",
      "/akuru/",
    );
    await expect(products.getByRole("link")).toHaveCount(2);
    await expect(page.locator("a").filter({ hasText: /Markets/ })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Markets/ })).toHaveCount(0);
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
      "href",
      "/favicon.svg",
    );
  });
}

test("the brand assets are served", async ({ page }) => {
  for (const asset of [
    "/favicon.svg",
    "/favicon-32.png",
    "/apple-touch-icon.png",
    "/brand-icon-512.png",
    "/og-image.png",
    "/og-akuru.png",
  ]) {
    expect((await page.request.get(asset)).ok(), asset).toBeTruthy();
  }
});

test.describe("on a narrow screen", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the links fold into a menu that opens, closes and navigates", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    const menu = page.getByRole("navigation", { name: "Menu" });
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeHidden();
    await expect(menu).toBeHidden();

    await toggle.click();
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    // The page behind an open menu takes neither focus nor taps.
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");

    await toggle.click();
    await expect(menu.getByRole("link").first()).toHaveAttribute("href", "#products");
    await menu.getByRole("link", { name: "Products" }).click();
    await expect(menu).toBeHidden();
    await expect(page.locator("#products")).toBeInViewport();
  });

  test("both hero actions fit on short phones in either orientation", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const actions = page.locator(".hero__cta a");
    await expect(actions).toHaveCount(2);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [
      [320, 568],
      [568, 320],
    ]) {
      await page.setViewportSize({ width, height });
      for (const link of await actions.all()) {
        await expect(link).toBeInViewport({ ratio: 0.99 });
      }
    }
  });

  test("nothing is wider than the screen", async ({ page }) => {
    for (const path of ["/", "/akuru/", "/terms/", "/privacy/"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBe(0);
    }
  });
});

// vite preview does not apply public/_headers, so the policy Cloudflare Pages
// will send is attached here by hand. A directive that is too tight shows up
// as a refused request, which Chromium reports as a console error.
const productionCsp = /^\s*Content-Security-Policy:\s*(.+)$/m.exec(
  readFileSync("public/_headers", "utf8"),
)?.[1];

for (const path of ["/", "/akuru/", "/terms/"]) {
  test(`${path} runs under the production Content-Security-Policy`, async ({ page }) => {
    expect(productionCsp).toBeTruthy();
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript(() => {
      document.addEventListener("securitypolicyviolation", (event) => {
        console.error(`CSP violation: ${event.violatedDirective} blocked ${event.blockedURI}`);
      });
    });
    await page.route("**/*", async (route) => {
      if (route.request().resourceType() !== "document") return route.fallback();
      const response = await route.fetch();
      await route.fulfill({
        response,
        headers: { ...response.headers(), "content-security-policy": productionCsp! },
      });
    });

    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".site-header .brand svg")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(errors).toEqual([]);
  });
}

for (const legalPage of [
  { path: "/terms/", heading: "Terms of Use" },
  { path: "/privacy/", heading: "Privacy Policy" },
]) {
  test(`${legalPage.heading} is directly addressable`, async ({ page }) => {
    await page.goto(legalPage.path);
    await expect(page.getByRole("heading", { level: 1, name: legalPage.heading })).toBeVisible();
    await expect(page.getByText("Effective 1 August 2026")).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to company" })).toHaveAttribute("href", "/");
  });
}

for (const path of ["/", "/akuru/"]) {
  test(`${path} has no automatically detectable accessibility violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
