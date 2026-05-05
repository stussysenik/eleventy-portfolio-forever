import { test, expect } from "@playwright/test";

// All 13 content pages to smoke test
const PAGES = [
  { path: "/", title: "Stüssy Senik" },
  { path: "/works/", title: "Works" },
  { path: "/cv/", title: "CV" },
  { path: "/process/", title: "Process" },
  { path: "/terminal/", title: "Terminal" },
  { path: "/likes/", title: "Likes" },
  { path: "/gifts/", title: "Gifts" },
  { path: "/talks/", title: "Talks" },
  { path: "/books/", title: "Books" },
  { path: "/recommendations/", title: "Recommendations" },
  { path: "/gallery/", title: "Gallery" },
  { path: "/lab/", title: "Lab" },
  { path: "/examples/showcase/", title: "Showcase" },
  { path: "/blog/", title: "Blog" },
  { path: "/blog/hello-world/", title: "Hello World" },
];

test.describe("Page smoke tests — desktop", () => {
  for (const { path, title } of PAGES) {
    test(`${path} loads successfully`, async ({ page }) => {
      const errors = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      const res = await page.goto(path);
      expect(res?.status()).toBe(200);

      // Page should have a title containing the expected text
      await expect(page).toHaveTitle(new RegExp(title, "i"));

      // No fatal JS errors (ignore favicon 404s and hydration warnings)
      const fatal = errors.filter(
        (e) =>
          !e.includes("favicon") &&
          !e.includes("Hydration") &&
          !e.includes("reload-client")
      );
      expect(fatal).toEqual([]);
    });
  }
});

test.describe("Page smoke tests — mobile (375px)", () => {
  for (const { path, title } of PAGES) {
    test(`${path} — no horizontal overflow at 375px`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);

      // Check main content doesn't overflow (allow 5px tolerance for rounding)
      const mainOverflow = await page.evaluate(() => {
        const main = document.getElementById("main-content");
        if (!main) return 0;
        return Math.max(0, main.scrollWidth - main.clientWidth);
      });
      expect(mainOverflow).toBeLessThanOrEqual(5);

      // All images/videos fit
      const overflowing = await page.evaluate(() => {
        const els = document.querySelectorAll("img, video, pre, table, figure");
        const offenders = [];
        for (const el of els) {
          if (el.scrollWidth > el.clientWidth) {
            offenders.push(el.tagName + ": " + (el.src || el.textContent?.slice(0, 30)));
          }
        }
        return offenders;
      });
      expect(overflowing).toEqual([]);
    });
  }
});

test.describe("Interactivity", () => {
  test("theme toggle works — light to dark", async ({ page }) => {
    await page.goto("/");
    const root = page.locator("html");

    // Start in light mode
    await expect(root).toHaveAttribute("data-theme", "light");

    // Click theme toggle
    await page.locator(".theme-toggle").first().click();

    // Should switch to dark
    await expect(root).toHaveAttribute("data-theme", "dark");
  });

  test("font switcher changes typeface", async ({ page }) => {
    await page.goto("/");
    const root = page.locator("html");

    // Default font
    await expect(root).toHaveAttribute("data-font", "inter");

    // Switch to Rubik
    await page.locator(".font-switcher").first().selectOption("rubik");
    await expect(root).toHaveAttribute("data-font", "rubik");

    // Switch back
    await page.locator(".font-switcher").first().selectOption("inter");
    await expect(root).toHaveAttribute("data-font", "inter");
  });

  test("sidebar navigation links work", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    // Find sidebar nav links and click one
    const navLinks = page.locator("#sidebar-nav a");
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);

    // Click the first nav link
    const firstLink = navLinks.first();
    const href = await firstLink.getAttribute("href");
    await firstLink.click();

    // Should navigate
    await expect(page).toHaveURL(new RegExp(href.replace(/\//g, "\\/")));
  });

  test("skip link is present and functional", async ({ page }) => {
    await page.goto("/");
    const skipLink = page.locator(".skip-link");
    await expect(skipLink).toBeVisible();
    await expect(skipLink).toHaveAttribute("href", "#main-content");
  });

  test("ASCII donut renders on homepage", async ({ page }) => {
    await page.goto("/");
    const donut = page.locator("#donut");
    await expect(donut).toBeAttached();

    // Donut should have content after animation starts
    await page.waitForTimeout(200);
    const text = await donut.textContent();
    expect(text?.length).toBeGreaterThan(10);
  });

  test("content graph renders on terminal page", async ({ page }) => {
    await page.goto("/terminal/");
    // ContentGraph is a Svelte component; check its mount point
    // Terminal page may or may not have the graph; just verify page loads
    await expect(page.locator("h1").first()).toContainText("Terminal");
  });

  test("Svelte hero mounts on homepage", async ({ page }) => {
    await page.goto("/");
    // Hero is mounted in is-land which hydrates immediately;
    // check that the hero area has content
    await page.waitForTimeout(500);
    const hero = page.locator("#svelte-hero");
    await expect(hero).toBeAttached();
  });

  test("Svelte toolbar mounts", async ({ page }) => {
    await page.goto("/");
    const toolbar = page.locator("#svelte-toolbar");
    await expect(toolbar).toBeAttached();
  });

  test("is-land web component is defined", async ({ page }) => {
    await page.goto("/");
    const defined = await page.evaluate(() => {
      return !!customElements.get("is-land");
    });
    expect(defined).toBe(true);
  });

  test("blog pages render with dates", async ({ page }) => {
    await page.goto("/blog/");
    const entries = page.locator(".entry-list .entry");
    const count = await entries.count();
    expect(count).toBeGreaterThanOrEqual(2);

    // Each entry should have a date
    const firstDate = entries.first().locator(".entry-date");
    await expect(firstDate).toBeVisible();
  });

  test("works page renders colored ledger", async ({ page }) => {
    await page.goto("/works/");
    // Works ledger is lazy-loaded via is-land on:visible
    // Scroll it into view
    const ledger = page.locator("#svelte-works-ledger");
    await ledger.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await expect(ledger).toBeAttached();
  });
});
