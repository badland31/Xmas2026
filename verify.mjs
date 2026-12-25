import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "http://127.0.0.1:5173/";
const MEDIA = "/cursor/stores/bc-a95819cf-1672-43e7-a84e-7254ada1d87d/media";
const OUT = "/tmp/card-verify";

await mkdir(OUT, { recursive: true });
await mkdir(MEDIA, { recursive: true });

const browser = await chromium.launch({
  executablePath: "/usr/local/bin/google-chrome",
  headless: true,
  timeout: 20000,
  args: ["--no-sandbox", "--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"],
});

const errors = [];

async function capture(page, path) {
  const client = await page.context().newCDPSession(page);
  const { data } = await client.send("Page.captureScreenshot", { format: "png" });
  await writeFile(path, Buffer.from(data, "base64"));
  await client.detach();
}

async function runDesktop() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (err) => errors.push(`desktop: ${err.message}`));
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);
  await capture(page, `${OUT}/desktop_studio.png`);
  await capture(page, `${MEDIA}/cloud_card_desktop.png`);

  await page.evaluate(() => {
    document.querySelector("#btn-personalize").click();
    const set = (id, value) => {
      const el = document.querySelector(id);
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    };
    set("#input-recipient", "Maya");
    set("#input-sender", "Jordan");
    document.querySelector('[data-audience="family"]').click();
    document.querySelector('[data-tone="warm"]').click();
    set("#input-note", "Saved you a cookie and a seat by the fire.");
  });
  const headlineBefore = await page.evaluate(() => location.hash);
  await page.evaluate(() => document.querySelector("#btn-refresh").click());
  await page.waitForTimeout(300);
  const headlineAfter = await page.evaluate(() => location.hash);
  await capture(page, `${OUT}/desktop_customize.png`);

  await page.evaluate(() => document.querySelector("#btn-send-drawer").click());
  await page.waitForTimeout(400);
  const share = await page.locator("#share-url").inputValue();
  const sms = await page.locator("#sms-link").getAttribute("href");
  const preview = await page.locator("#sms-preview").textContent();
  await capture(page, `${OUT}/desktop_send.png`);

  await page.evaluate(() => document.querySelector("#btn-close-drawer").click());
  await page.evaluate(() => document.querySelector("#btn-card").click());
  await page.waitForTimeout(1400);
  await capture(page, `${OUT}/desktop_opened.png`);

  await page.evaluate(() => document.querySelector("#btn-cat").click());
  await page.waitForTimeout(800);
  await capture(page, `${OUT}/desktop_catcam.png`);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 2,
  );
  const fallbackHidden = await page.locator("#fallback").isHidden();
  await page.close();
  return {
    share,
    sms,
    preview,
    overflow,
    fallbackHidden,
    greetingChanged: headlineBefore !== headlineAfter,
  };
}

async function runPhone() {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (err) => errors.push(`phone: ${err.message}`));
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);
  await capture(page, `${OUT}/phone_studio.png`);
  await capture(page, `${MEDIA}/cloud_card_phone.png`);

  await page.evaluate(() => document.querySelector("#btn-personalize").click());
  await page.waitForTimeout(300);
  await capture(page, `${OUT}/phone_customize.png`);
  const greetingA = await page.evaluate(() => location.hash);
  await page.evaluate(() => document.querySelector("#btn-refresh").click());
  await page.waitForTimeout(250);
  const greetingB = await page.evaluate(() => location.hash);
  await page.evaluate(() => document.querySelector("#btn-send-drawer").click());
  await page.waitForTimeout(400);
  await capture(page, `${OUT}/phone_send.png`);
  const sms = await page.locator("#sms-link").getAttribute("href");
  const share = await page.locator("#share-url").inputValue();

  await page.evaluate(() => document.querySelector("#btn-close-drawer").click());
  await page.evaluate(() => document.querySelector("#btn-card").click());
  await page.waitForTimeout(1400);
  await capture(page, `${OUT}/phone_opened.png`);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 2,
  );
  await page.close();
  return { share, sms, overflow, greetingChanged: greetingA !== greetingB };
}

async function runRecipient(url) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (err) => errors.push(`recipient: ${err.message}`));
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1800);
  const personalizeVisible = await page.locator("#btn-personalize").isVisible();
  const makeBack = await page.locator("#btn-make-back").isVisible();
  const sendVisible = await page.locator("#btn-send").isVisible();
  await capture(page, `${OUT}/phone_recipient.png`);
  await page.close();
  return { personalizeVisible, makeBack, sendVisible };
}

const desktop = await runDesktop();
const phone = await runPhone();
const recipient = desktop.share ? await runRecipient(desktop.share) : { error: "no share url" };

console.log(JSON.stringify({ desktop, phone, recipient, errors }, null, 2));
await browser.close();
if (errors.length) process.exitCode = 1;
if (!desktop.sms?.startsWith("sms:")) process.exitCode = 1;
if (!desktop.share?.includes("#c=")) process.exitCode = 1;
if (recipient.personalizeVisible || recipient.sendVisible || !recipient.makeBack) process.exitCode = 1;
