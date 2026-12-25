export function encodeCard(card) {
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
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = "";
  bytes.forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

export function decodeCard(hash) {
  if (!hash) return null;
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const params = new URLSearchParams(raw);
  const packed = params.get("c") || (raw.startsWith("c=") ? raw.slice(2) : "");
  if (!packed) return null;
  try {
    const padded = packed.replaceAll("-", "+").replaceAll("_", "/");
    const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
    const bin = atob(padded + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== "object") return null;
    return {
      recipient: String(data.r || "").slice(0, 80),
      sender: String(data.s || "").slice(0, 80),
      audience: data.a === "family" ? "family" : "friends",
      tone: ["funny", "warm", "chaotic", "sincere"].includes(data.t) ? data.t : "funny",
      note: String(data.n || "").slice(0, 280),
      headline: String(data.h || "").slice(0, 140),
      body: String(data.b || "").slice(0, 600),
      leftCaption: String(data.c || "").slice(0, 80),
    };
  } catch {
    return null;
  }
}

export function cardUrl(card) {
  const url = new URL(window.location.href);
  url.hash = `c=${encodeCard(card)}`;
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
