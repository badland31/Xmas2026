import { writeGreeting } from "./greetings.js";

const TONE_CODES = { funny: 0, warm: 1, chaotic: 2, sincere: 3 };
const TONES = ["funny", "warm", "chaotic", "sincere"];

function toBase64Url(bytes) {
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function fromBase64Url(packed) {
  const padded = packed.replaceAll("-", "+").replaceAll("_", "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  const bin = atob(padded + pad);
  return Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
}

function writeString(chunks, value, max) {
  const bytes = new TextEncoder().encode(String(value || "").slice(0, max));
  chunks.push(bytes.length);
  bytes.forEach((b) => chunks.push(b));
}

function readString(bytes, offset, max) {
  if (offset >= bytes.length) return { value: "", offset };
  const len = Math.min(bytes[offset], max);
  const start = offset + 1;
  const end = Math.min(start + len, bytes.length);
  return {
    value: new TextDecoder().decode(bytes.slice(start, end)),
    offset: end,
  };
}

function cardFromSeed(data) {
  const greeting = writeGreeting({
    audience: data.audience,
    tone: data.tone,
    recipient: data.recipient,
    sender: data.sender,
    seed: data.seed,
  });
  return {
    recipient: data.recipient,
    sender: data.sender,
    audience: data.audience,
    tone: data.tone,
    note: data.note,
    headline: greeting.headline,
    body: greeting.body,
    leftCaption: greeting.leftCaption,
    seed: greeting.seed,
  };
}

function encodeLegacy(card) {
  const payload = {
    r: card.recipient,
    s: card.sender,
    a: card.audience,
    t: card.tone,
    n: card.note,
    h: card.headline,
    b: card.body,
    c: card.leftCaption,
  };
  return toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
}

function canUseCompact(card) {
  if (card.seed == null) return false;
  const reproduced = writeGreeting({
    audience: card.audience,
    tone: card.tone,
    recipient: card.recipient,
    sender: card.sender,
    seed: card.seed,
  });
  return reproduced.headline === card.headline && reproduced.body === card.body;
}

export function encodeCard(card) {
  if (!canUseCompact(card)) return encodeLegacy(card);
  const chunks = [];
  const audienceBit = card.audience === "family" ? 1 : 0;
  const toneBits = TONE_CODES[card.tone] ?? 0;
  const seed = (card.seed ?? 0) >>> 0;
  chunks.push(2, (audienceBit << 2) | toneBits);
  chunks.push((seed >>> 24) & 255, (seed >>> 16) & 255, (seed >>> 8) & 255, seed & 255);
  writeString(chunks, card.recipient, 80);
  writeString(chunks, card.sender, 80);
  const note = new TextEncoder().encode(String(card.note || "").slice(0, 280));
  chunks.push((note.length >>> 8) & 255, note.length & 255);
  note.forEach((b) => chunks.push(b));
  return toBase64Url(Uint8Array.from(chunks));
}

function decodeLegacy(packed) {
  const bytes = fromBase64Url(packed);
  const data = JSON.parse(new TextDecoder().decode(bytes));
  if (!data || typeof data !== "object") return null;
  return {
    recipient: String(data.r || "").slice(0, 80),
    sender: String(data.s || "").slice(0, 80),
    audience: data.a === "family" ? "family" : "friends",
    tone: TONES.includes(data.t) ? data.t : "funny",
    note: String(data.n || "").slice(0, 280),
    headline: String(data.h || "").slice(0, 140),
    body: String(data.b || "").slice(0, 600),
    leftCaption: String(data.c || "").slice(0, 80),
  };
}

function decodeCompact(packed) {
  const bytes = fromBase64Url(packed);
  if (bytes.length < 8 || bytes[0] !== 2) return null;
  const flags = bytes[1];
  const seed = ((bytes[2] << 24) | (bytes[3] << 16) | (bytes[4] << 8) | bytes[5]) >>> 0;
  let offset = 6;
  const recipient = readString(bytes, offset, 80);
  offset = recipient.offset;
  const sender = readString(bytes, offset, 80);
  offset = sender.offset;
  if (offset + 1 >= bytes.length) return null;
  const noteLen = (bytes[offset] << 8) | bytes[offset + 1];
  offset += 2;
  const note = new TextDecoder().decode(bytes.slice(offset, offset + Math.min(noteLen, 280)));
  return cardFromSeed({
    recipient: recipient.value,
    sender: sender.value,
    audience: flags & 4 ? "family" : "friends",
    tone: TONES[flags & 3] || "funny",
    note: note.slice(0, 280),
    seed,
  });
}

export function decodeCard(hash) {
  if (!hash) return null;
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const params = new URLSearchParams(raw);
  try {
    const compact = params.get("k") || (raw.startsWith("k=") ? raw.slice(2) : "");
    if (compact) return decodeCompact(compact);
    const packed = params.get("c") || (raw.startsWith("c=") ? raw.slice(2) : "");
    if (!packed) return null;
    return decodeLegacy(packed);
  } catch {
    return null;
  }
}

export function cardUrl(card) {
  const url = new URL(window.location.href);
  url.hash = canUseCompact(card) ? `k=${encodeCard(card)}` : `c=${encodeLegacy(card)}`;
  return url.toString();
}

export function smsHref(message, url) {
  const body = `${message}\n${url}`;
  return `sms:?&body=${encodeURIComponent(body)}`;
}

export function shortShareText(card, url) {
  const to = card.recipient.trim() || "you";
  const from = card.sender.trim() || "a friend";
  const lead =
    card.tone === "sincere"
      ? `${from} made ${to} a Christmas card, and meant every word.`
      : card.tone === "warm"
        ? `${from} made ${to} a Christmas card from a warm, slightly messy living room.`
        : card.tone === "chaotic"
          ? `${from} made ${to} a Christmas card. The cat is still in the tree.`
          : `${from} made ${to} a Christmas card. The cat is still in the tree. Open before the cookie files a complaint.`;
  return `${lead}\n${url}`;
}
