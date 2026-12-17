import { test, expect, type Page } from "@playwright/test";

const EMOJI_REGEX = /\p{Extended_Pictographic}/u;
const EM_DASH_REGEX = /\u2014/;

async function assertCleanPage(page: Page) {
  const bodyText = await page.locator("body").innerText();
  expect(EMOJI_REGEX.test(bodyText), "Unexpected emoji in rendered DOM").toBe(
    false
  );
  expect(
    EM_DASH_REGEX.test(bodyText),
    "Unexpected em dash in rendered DOM"
  ).toBe(false);
  expect(
    bodyText.includes("Built with Next.js"),
    "Unexpected Next.js footer credit"
  ).toBe(false);

  const overflow = await page.evaluate(() => {
    return (
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth
    );
  });
  expect(
    overflow,
    `Horizontal overflow detected (${overflow}px)`
  ).toBeLessThanOrEqual(1);
}

test.describe("Victorian Silicon Portfolio E2E Suite", () => {
  test("Landing page (/): mountain quote box, centered-to-left portrait, caption, bio + contact links, no Built to Build section", async ({
    page,
    request,
    isMobile,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");

    // Compact mountain quote cover banner
    await expect(page.getByTestId("quote-cover-banner")).toContainText(
      "Early to bed, early to rise, work like hell, and advertise."
    );

    // Separate Built to Build section removed
    await expect(
      page.getByRole("heading", { name: /Built to Build/i })
    ).toHaveCount(0);

    // Portrait is immediately visible near top below quote with location caption
    const portraitCol = page.getByTestId("side-portrait-column");
    const portrait = portraitCol.locator("img");
    await expect(portrait).toBeVisible();
    await expect(portraitCol).toContainText("Alpine Ridge, Summit Overlook");
    await expect
      .poll(async () =>
        portrait.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0
        )
      )
      .toBe(true);

    // On desktop, verify bio is hidden at top (opacity 0) while portrait is centered,
    // then portrait settles left and bio fades in after scrolling
    if (!isMobile) {
      const bioContent = page.getByTestId("home-bio-content");
      const initialOpacity = await bioContent.evaluate((el) =>
        Number(getComputedStyle(el).opacity)
      );
      expect(initialOpacity).toBe(0);

      const boxBefore = await portraitCol.boundingBox();
      await page.evaluate(() => window.scrollTo(0, 420));
      await expect
        .poll(async () =>
          bioContent.evaluate((el) => Number(getComputedStyle(el).opacity))
        )
        .toBeGreaterThan(0.95);
      const boxAfter = await portraitCol.boundingBox();
      expect(boxBefore && boxAfter && boxAfter.x < boxBefore.x - 50).toBe(true);
    }

    // Updated slogan + quote box under portrait + Bio + contact links directly beneath bio
    await expect(portraitCol).toContainText("Built to Build");
    await expect(portraitCol).toContainText(
      "I lead people, build systems, and turn ambitious ideas into reality."
    );
    await expect(
      page.getByRole("heading", { name: /Who I Am/i, level: 1 })
    ).toBeVisible();
    await expect(page.getByTestId("home-bio-content")).toContainText(
      "engineer by training, a leader by habit, and a builder by ambition"
    );
    const contactLinks = page.getByTestId("bio-contact-links");
    await contactLinks.scrollIntoViewIfNeeded();
    await expect(contactLinks).toBeVisible();
    await expect(page.getByTestId("home-twin-button")).toHaveAttribute(
      "href",
      "/twin"
    );
    await expect(contactLinks.getByRole("link", { name: /LinkedIn/i })).toBeVisible();
    await expect(contactLinks.getByRole("link", { name: /GitHub/i })).toBeVisible();
    await expect(contactLinks.getByRole("link", { name: /Email/i })).toBeVisible();

    await expect(
      page.getByTestId("life-milestones").locator("article")
    ).toHaveCount(4);

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("uvm_report");
    expect(bodyText).not.toContain("3.6 / 4.0");
    expect(bodyText).not.toContain("IELTS");

    // Verify CV.pdf responds 200 OK
    const cvRes = await request.get("/CV.pdf");
    expect(cvRes.status()).toBe(200);
    expect(cvRes.headers()["content-type"]).toContain("pdf");

    // Verify 4 simple chapter portals (including Digital Twin)
    const portals = page.getByTestId("chapter-portals").locator("a");
    await expect(portals).toHaveCount(4);

    await assertCleanPage(page);
    expect(errors).toEqual([]);
  });

  test("Navigation bar works across desktop and mobile", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");

    if (isMobile) {
      const menuBtn = page.getByRole("button", {
        name: /open navigation menu/i,
      });
      await expect(menuBtn).toBeVisible();
      await menuBtn.click();
      const mobileNav = page.getByRole("navigation", {
        name: /mobile navigation/i,
      });
      await expect(mobileNav).toBeVisible();
      await mobileNav.getByRole("link", { name: /Career/i }).click();
    } else {
      const desktopNav = page.getByRole("navigation", {
        name: /primary navigation/i,
      });
      await desktopNav.getByRole("link", { name: /Career/i }).click();
    }

    await expect(page).toHaveURL(/\/career$/);
    await expect(page.getByTestId("active-track-heading")).toHaveText(
      "Digital Design & Verification"
    );
  });

  test("Career page (/career): Digital Verification default, interactive workbench, and bottom track switcher", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/career");
    await expect(page.getByTestId("active-track-heading")).toHaveText(
      "Digital Design & Verification"
    );

    await page
      .getByRole("tab", { name: /32-Bit 5-Stage Pipelined MIPS32/i })
      .click();
    await expect(page.getByTestId("active-specimen-plate")).toContainText(
      "105.7 MHz"
    );

    const switcher = page.getByTestId("track-switcher");
    await switcher.scrollIntoViewIfNeeded();
    await switcher
      .getByRole("button", { name: /Embedded & Hardware/i })
      .click();
    await expect(page.getByTestId("active-track-heading")).toHaveText(
      "Embedded & Hardware"
    );
    await expect(page.getByText(/Low Voltage Hardware Engineer/i)).toBeVisible();

    await assertCleanPage(page);
    expect(errors).toEqual([]);
  });

  test("Extracurriculars page (/extracurriculars): cover photo grid, 6 featured trip photos, and chapters", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/extracurriculars");

    const coverGrid = page.getByTestId("activity-cover-grid");
    await expect(coverGrid.locator("img")).toHaveCount(16);

    await page.getByRole("button", { name: /Open All 20 Photos/i }).click();
    await expect(coverGrid.locator("img")).toHaveCount(20);

    await coverGrid.locator("button").first().click();
    const lightbox = page.getByTestId("activity-lightbox");
    await expect(lightbox).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(lightbox).not.toBeVisible();

    // Featured trip 6-photo scrapbook
    const featured = page.getByTestId("featured-trip-section");
    await featured.scrollIntoViewIfNeeded();
    const thumbs = page.getByTestId("featured-trip-thumbnails").locator("button");
    await expect(thumbs).toHaveCount(6);
    await featured.getByRole("button", { name: /next featured trip photo/i }).click();
    await expect(page.getByTestId("featured-trip-caption")).toContainText(
      "Keynote roundtable"
    );

    // Interactive campus chapters
    const folio = page.getByTestId("journey-chapter-folio");
    await folio.scrollIntoViewIfNeeded();
    await expect(folio).toContainText("Starting From Scratch");
    await folio.getByRole("button", { name: /^Next$/i }).click();
    await expect(folio).toContainText("Finding My Stride");

    await assertCleanPage(page);
    expect(errors).toEqual([]);
  });

  test("Personal page (/personal): 13-image filmstrip, 5 hobbies, and interactive thoughts notebook", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/personal");
    await expect(page.getByTestId("filmstrip-frame")).toHaveCount(13);

    await expect(page.getByTestId("hobbies-grid").locator("article")).toHaveCount(
      5
    );

    const notebook = page.getByTestId("thoughts-notebook");
    await notebook.scrollIntoViewIfNeeded();
    await expect(notebook).toContainText("Titles Fade, the Progression Stays");

    await notebook.getByRole("button", { name: /Next Note/i }).click();
    await expect(notebook).toContainText("What a Week Abroad Changed");

    const bodyText = await page.locator("body").innerText();
    expect(bodyText.toLowerCase()).not.toContain("reactions");
    expect(bodyText).not.toContain("Read on LinkedIn");
    expect(bodyText).not.toContain("Starter Essay");

    await assertCleanPage(page);
    expect(errors).toEqual([]);
  });

  test("Digital Twin page (/twin): Home CTA navigation, starter prompts, and chat response", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.route("**/api/twin", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          reply:
            "I built a full UVM testbench from scratch for an AXI4 slave and found 9 real RTL bugs.",
          topics: ["Digital Verification Training & AXI4 UVM Project"],
          model: "nvidia/nemotron-3-ultra-550b-a55b:free",
        }),
      });
    });

    await page.goto("/");
    const twinButton = page.getByTestId("home-twin-button");
    await twinButton.scrollIntoViewIfNeeded();
    await twinButton.click();

    await expect(page).toHaveURL(/\/twin$/);
    await expect(
      page.getByRole("heading", { name: /Talk to Alex/i, level: 1 })
    ).toBeVisible();
    await expect(page.getByTestId("twin-starter-prompts")).toBeVisible();

    await page
      .getByRole("button", { name: /What bugs did you catch in your AXI4 UVM project/i })
      .click();

    await expect(page.getByTestId("twin-messages")).toContainText(
      "found 9 real RTL bugs"
    );
    await expect(page.getByTestId("twin-messages")).not.toContainText("Memory:");
    await expect(page.locator("body")).not.toContainText(
      "Relevant memories are pulled on demand"
    );

    await assertCleanPage(page);
    expect(errors).toEqual([]);
  });
});
