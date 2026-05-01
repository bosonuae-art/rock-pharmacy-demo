/**
 * Playwright-driven QA + screenshot capture for the Rock Pharmacy demo.
 *
 * Prereq: a server is serving the demo at http://localhost:4173 (npm run preview)
 *         OR at http://localhost:5173 (npm run dev).
 *
 * Usage: node scripts/qa.mjs [baseUrl]
 *
 * Output:
 *   - Five PNG screenshots saved to ../screenshots/
 *   - QA results printed to stdout (also captured by the calling shell)
 *   - Exit code 0 on success, 1 on any check failure
 */

import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCREENSHOTS_DIR = resolve(__dirname, "..", "..", "screenshots");
const BASE_URL = process.argv[2] ?? "http://localhost:4173";

const FAILURES = [];
const NOTES = [];

function check(label, ok, note = "") {
  const status = ok ? "✓" : "✗";
  const line = `  ${status} ${label}${note ? ` — ${note}` : ""}`;
  console.log(line);
  if (!ok) FAILURES.push(label);
}

function note(label) {
  NOTES.push(label);
  console.log(`  • ${label}`);
}

async function main() {
  await mkdir(SCREENSHOTS_DIR, { recursive: true });

  const browser = await chromium.launch();
  const consoleErrors = [];
  const pageErrors = [];

  // ----- Desktop pass: 1440×900 -----
  console.log(`\n[1/3] Desktop pass at ${BASE_URL} — 1440×900`);
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const desktop = await desktopCtx.newPage();

  desktop.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  desktop.on("pageerror", (err) => pageErrors.push(err.message));

  await desktop.goto(BASE_URL, { waitUntil: "networkidle" });

  // ----- Programmatic checks -----
  console.log("\n  Programmatic checks:");

  // Title + meta
  const title = await desktop.title();
  check(
    "<title> contains 'Rock Pharmacy' and 'Boerne'",
    title.includes("Rock Pharmacy") && title.includes("Boerne"),
    title,
  );

  const metaDesc = await desktop
    .locator('meta[name="description"]')
    .getAttribute("content");
  check(
    "meta description present and >= 100 chars",
    !!metaDesc && metaDesc.length >= 100,
    metaDesc ? `${metaDesc.length} chars` : "missing",
  );

  // OG tags
  const ogTitle = await desktop
    .locator('meta[property="og:title"]')
    .getAttribute("content");
  check("og:title present", !!ogTitle);

  // Headings
  const h1Count = await desktop.locator("h1").count();
  check("exactly one <h1>", h1Count === 1, `found ${h1Count}`);

  const h2Count = await desktop.locator("h2").count();
  check("at least 5 <h2> sections", h2Count >= 5, `found ${h2Count}`);

  // tel: links
  const telLinks = desktop.locator('a[href^="tel:"]');
  const telCount = await telLinks.count();
  check("at least one tel: link", telCount >= 1, `found ${telCount}`);

  for (let i = 0; i < telCount; i++) {
    const href = await telLinks.nth(i).getAttribute("href");
    if (href !== "tel:8303575052") {
      check(`tel link #${i + 1} has correct number`, false, href ?? "(null)");
    }
  }
  if (telCount > 0)
    check(`all ${telCount} tel: hrefs are tel:8303575052`, true);

  // Refill links
  const refillLinks = desktop.locator(
    'a[href*="portal.digitalpharmacist.com"]',
  );
  const refillCount = await refillLinks.count();
  check(
    "at least one Digital Pharmacist refill link",
    refillCount >= 1,
    `found ${refillCount}`,
  );
  for (let i = 0; i < refillCount; i++) {
    const target = await refillLinks.nth(i).getAttribute("target");
    const rel = await refillLinks.nth(i).getAttribute("rel");
    check(
      `refill link #${i + 1} opens new tab`,
      target === "_blank",
      `target=${target}`,
    );
    check(
      `refill link #${i + 1} has rel noopener noreferrer`,
      !!rel && rel.includes("noopener") && rel.includes("noreferrer"),
      `rel=${rel ?? "(null)"}`,
    );
  }

  // Directions link
  const directionsLink = desktop.locator(
    'a[href*="google.com/maps/search"]',
  );
  const directionsCount = await directionsLink.count();
  check(
    "Google Maps directions link present",
    directionsCount >= 1,
    `found ${directionsCount}`,
  );

  // No raw [CONFIRM WITH OWNER] in rendered text
  const bodyText = await desktop.locator("body").innerText();
  check(
    "no '[CONFIRM' string in rendered text",
    !bodyText.includes("[CONFIRM"),
    bodyText.includes("[CONFIRM") ? "FOUND IN PUBLIC COPY" : "clean",
  );
  check(
    "no 'needsConfirmation' in rendered text",
    !bodyText.includes("needsConfirmation"),
  );

  // No PHI input fields
  const inputs = desktop.locator(
    'input[type="text"], input[type="email"], input[type="number"], input[type="date"], textarea',
  );
  const inputCount = await inputs.count();
  check("zero PHI-collection inputs on page", inputCount === 0, `found ${inputCount}`);

  // JSON-LD schema
  const ldScripts = await desktop
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  check("at least one JSON-LD script", ldScripts.length >= 1);

  let pharmacySchema = null;
  for (const text of ldScripts) {
    try {
      const parsed = JSON.parse(text);
      if (parsed["@type"] === "Pharmacy") pharmacySchema = parsed;
    } catch {
      check("JSON-LD parses cleanly", false, "parse error");
    }
  }
  check("Pharmacy schema present", !!pharmacySchema);

  if (pharmacySchema) {
    check(
      "schema has name, address, telephone, url",
      !!pharmacySchema.name &&
        !!pharmacySchema.address &&
        !!pharmacySchema.telephone &&
        !!pharmacySchema.url,
    );
    check(
      "schema OMITS openingHours (owner-confirmation gate)",
      !("openingHours" in pharmacySchema),
    );
    check(
      "schema OMITS image (owner-confirmation gate)",
      !("image" in pharmacySchema),
    );
    check(
      "schema OMITS geo (owner-confirmation gate)",
      !("geo" in pharmacySchema),
    );
    check(
      "schema OMITS sameAs (owner-confirmation gate)",
      !("sameAs" in pharmacySchema),
    );
  }

  // Tab order — confirm at least one focusable CTA
  await desktop.keyboard.press("Tab");
  const focused = await desktop.evaluate(() => document.activeElement?.tagName);
  check("Tab focuses an element", !!focused, `focused: ${focused}`);

  // Testimonial content tripwire — if a future maintainer pastes in a
  // riskier review, this fires loudly. Words list mirrors the rule in
  // CLAUDE.md ("Reviews discipline"). Tripwire, not a content filter:
  // strict block on a small set of obvious medical-content tokens.
  const blocklist = [
    "birth control",
    "diabetes",
    "insulin",
    "metformin",
    "lisinopril",
    "xanax",
    "oxycodone",
    "cancer",
    "depression",
    "anxiety",
  ];
  const testimonialQuotes = await desktop
    .locator('[aria-roledescription="carousel"] blockquote')
    .allInnerTexts();
  check(
    "testimonials section has at least one quote",
    testimonialQuotes.length >= 1,
    `found ${testimonialQuotes.length}`,
  );
  const flaggedQuotes = testimonialQuotes
    .map((q, i) => {
      const lower = q.toLowerCase();
      const hits = blocklist.filter((w) => lower.includes(w));
      return hits.length ? `quote#${i + 1}: ${hits.join(", ")}` : null;
    })
    .filter(Boolean);
  check(
    "no medical-content tokens in any testimonial quote",
    flaggedQuotes.length === 0,
    flaggedQuotes.length ? flaggedQuotes.join(" | ") : "clean",
  );

  // ----- Screenshots -----
  console.log("\n  Capturing desktop screenshots:");

  await desktop.screenshot({
    path: resolve(SCREENSHOTS_DIR, "desktop-home.png"),
    fullPage: true,
  });
  note("desktop-home.png (1440 × full page)");

  // Section-only crops via element bounding box
  for (const [filename, selector] of [
    ["services-section.png", "#services"],
    ["owner-story-section.png", "#owner"],
    ["footer-contact.png", "#contact"],
  ]) {
    const el = desktop.locator(selector).first();
    await el.scrollIntoViewIfNeeded();
    await el.screenshot({
      path: resolve(SCREENSHOTS_DIR, filename),
    });
    note(`${filename}`);
  }

  await desktopCtx.close();

  // ----- Mobile pass: 390×844 (iPhone 13/14/15) -----
  console.log("\n[2/3] Mobile pass — 390×844");
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
  });
  const mobile = await mobileCtx.newPage();

  mobile.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[mobile] ${msg.text()}`);
  });
  mobile.on("pageerror", (err) =>
    pageErrors.push(`[mobile] ${err.message}`),
  );

  await mobile.goto(BASE_URL, { waitUntil: "networkidle" });
  await mobile.screenshot({
    path: resolve(SCREENSHOTS_DIR, "mobile-home.png"),
    fullPage: true,
  });
  note("mobile-home.png (390 × full page)");

  // Mobile CTA reachability — at least one phone CTA must be visible
  // (the desktop variant is `hidden md:flex` so it's in DOM but not visible).
  const mobilePhones = mobile.locator('a[href="tel:8303575052"]');
  const mobilePhoneCount = await mobilePhones.count();
  let visiblePhones = 0;
  for (let i = 0; i < mobilePhoneCount; i++) {
    if (await mobilePhones.nth(i).isVisible()) visiblePhones++;
  }
  check(
    "mobile: at least one visible phone CTA",
    visiblePhones >= 1,
    `${visiblePhones}/${mobilePhoneCount} visible`,
  );

  const mobileRefills = mobile.locator(
    'a[href*="portal.digitalpharmacist.com"]',
  );
  let visibleRefills = 0;
  const refillsTotal = await mobileRefills.count();
  for (let i = 0; i < refillsTotal; i++) {
    if (await mobileRefills.nth(i).isVisible()) visibleRefills++;
  }
  check(
    "mobile: at least one visible refill CTA",
    visibleRefills >= 1,
    `${visibleRefills}/${refillsTotal} visible`,
  );

  await mobileCtx.close();

  // ----- Console / page-error summary -----
  console.log("\n[3/3] Console + error summary:");
  check(
    "zero console errors during page load",
    consoleErrors.length === 0,
    consoleErrors.length ? consoleErrors.join(" | ") : "clean",
  );
  check(
    "zero pageerror events",
    pageErrors.length === 0,
    pageErrors.length ? pageErrors.join(" | ") : "clean",
  );

  await browser.close();

  // ----- Final report -----
  console.log("\n────────────────────────────────────────");
  if (FAILURES.length === 0) {
    console.log(`✓ All checks passed. ${NOTES.length} screenshots saved.`);
    process.exit(0);
  } else {
    console.log(`✗ ${FAILURES.length} check(s) failed:`);
    FAILURES.forEach((f) => console.log(`    - ${f}`));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Unexpected error:", err);
  process.exit(2);
});
