import { defaultCard, writeGreeting } from "./greetings.js";
import { createCardScene } from "./scene.js";
import { cardUrl, decodeCard, shortShareText, smsHref } from "./share.js";

const canvas = document.getElementById("scene");
const drawer = document.getElementById("drawer");
const sendPanel = document.getElementById("send-panel");
const toastEl = document.getElementById("toast");

const incoming = decodeCard(window.location.hash);
const recipientMode = Boolean(incoming);
let card = incoming ? { ...defaultCard(), ...incoming } : defaultCard();
if (!card.headline || !card.body) {
  const fresh = writeGreeting(card);
  card.headline = fresh.headline;
  card.body = fresh.body;
  card.leftCaption = fresh.leftCaption;
  card.seed = fresh.seed;
}

let sceneApi = null;
let soundOn = false;
let audioCtx = null;

function $(id) {
  return document.getElementById(id);
}

function toast(msg) {
  toastEl.hidden = false;
  toastEl.textContent = msg;
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => {
    toastEl.hidden = true;
  }, 1800);
}

function syncForm() {
  $("input-recipient").value = card.recipient;
  $("input-sender").value = card.sender;
  $("input-note").value = card.note;
  document.querySelectorAll("[data-audience]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.audience === card.audience);
  });
  document.querySelectorAll("[data-tone]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tone === card.tone);
  });
}

function applyCard() {
  sceneApi?.applyCardTextures(card);
  $("fallback-headline").textContent = card.headline;
  $("fallback-body").textContent = `${card.body} ${card.note || ""}`.trim();
  $("fallback-from").textContent = `From ${card.sender}`;
  $("recipient-caption").textContent = `For ${card.recipient}, from ${card.sender}`;
  if (!recipientMode) {
    const url = cardUrl(card);
    history.replaceState(null, "", url);
  }
}

function refreshGreeting() {
  let next = writeGreeting({
    audience: card.audience,
    tone: card.tone,
    recipient: card.recipient,
    sender: card.sender,
  });
  let guard = 0;
  while (
    guard < 12 &&
    next.headline === card.headline &&
    next.body === card.body
  ) {
    next = writeGreeting({
      audience: card.audience,
      tone: card.tone,
      recipient: card.recipient,
      sender: card.sender,
    });
    guard += 1;
  }
  card.headline = next.headline;
  card.body = next.body;
  card.leftCaption = next.leftCaption;
  card.seed = next.seed;
  applyCard();
  toast("A fresh greeting just landed.");
}

function readForm() {
  card.recipient = $("input-recipient").value.trim() || card.recipient;
  card.sender = $("input-sender").value.trim() || card.sender;
  card.note = $("input-note").value.trim();
  applyCard();
}

function openDrawer(showSend = false) {
  drawer.hidden = false;
  document.body.classList.add("drawer-open");
  sendPanel.hidden = !showSend;
  if (showSend) {
    fillSendPanel();
    sendPanel.scrollIntoView({ block: "nearest" });
  }
}

function fillSendPanel() {
  const url = cardUrl(card);
  const text = shortShareText(card, url);
  $("sms-preview").textContent = text;
  $("share-url").value = url;
  $("sms-link").href = smsHref(text.split("\n")[0], url);
}

async function sendByText() {
  const url = cardUrl(card);
  const text = shortShareText(card, url);
  if (navigator.share) {
    try {
      await navigator.share({ title: "The Tinsel Incident", text, url });
      toast("Share sheet opened.");
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  openDrawer(true);
}

function setRecipientChrome() {
  document.body.classList.toggle("recipient", recipientMode);
  $("btn-personalize").hidden = recipientMode;
  $("btn-send").hidden = recipientMode;
  $("btn-make-back").hidden = !recipientMode;
  $("recipient-caption").hidden = !recipientMode;
  $("kicker").textContent = recipientMode
    ? "A card arrived. Lights still blinking."
    : "Case file, Christmas Eve";
}

function beep() {
  if (!soundOn) return;
  audioCtx = audioCtx || new AudioContext();
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = "triangle";
  o.frequency.value = 660;
  g.gain.value = 0.04;
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start();
  o.stop(audioCtx.currentTime + 0.12);
}

function bind() {
  $("btn-personalize").addEventListener("click", () => openDrawer(false));
  $("btn-close-drawer").addEventListener("click", () => {
    drawer.hidden = true;
    document.body.classList.remove("drawer-open");
  });
  $("btn-refresh").addEventListener("click", refreshGreeting);
  $("btn-send").addEventListener("click", sendByText);
  $("btn-send-drawer").addEventListener("click", sendByText);
  $("btn-sound").addEventListener("click", () => {
    soundOn = !soundOn;
    $("btn-sound").textContent = soundOn ? "Sound: On" : "Sound: Off";
    beep();
  });
  $("input-recipient").addEventListener("input", readForm);
  $("input-sender").addEventListener("input", readForm);
  $("input-note").addEventListener("input", readForm);
  document.querySelectorAll("[data-audience]").forEach((btn) => {
    btn.addEventListener("click", () => {
      card.audience = btn.dataset.audience;
      syncForm();
      refreshGreeting();
    });
  });
  document.querySelectorAll("[data-tone]").forEach((btn) => {
    btn.addEventListener("click", () => {
      card.tone = btn.dataset.tone;
      syncForm();
      refreshGreeting();
    });
  });
  $("btn-card").addEventListener("click", () => {
    const open = !sceneApi.isCardOpen();
    sceneApi.setCardOpen(open);
    $("btn-card").textContent = open ? "Close card" : "Open card";
    $("btn-flip").hidden = !(open && window.innerWidth < 720);
    beep();
  });
  $("btn-shake").addEventListener("click", () => {
    sceneApi.shake();
    toast("The globe is snowing on the evidence.");
    beep();
  });
  function closeCardIfOpen() {
    if (!sceneApi.isCardOpen()) return;
    sceneApi.setCardOpen(false);
    $("btn-card").textContent = "Open card";
    $("btn-flip").hidden = true;
  }
  $("btn-globe").addEventListener("click", () => {
    closeCardIfOpen();
    sceneApi.setView("globe");
  });
  $("btn-cat").addEventListener("click", () => {
    closeCardIfOpen();
    sceneApi.setView("cat");
  });
  $("btn-view").addEventListener("click", () => {
    if (!sceneApi.isCardOpen()) {
      sceneApi.setCardOpen(true);
      $("btn-card").textContent = "Close card";
    }
    sceneApi.setView("card");
    $("btn-flip").hidden = window.innerWidth >= 720;
  });
  $("btn-flip").addEventListener("click", () => sceneApi.flipCard());
  $("btn-orbit").addEventListener("click", () => {
    closeCardIfOpen();
    sceneApi.setView("orbit");
  });
  $("btn-copy").addEventListener("click", async () => {
    await navigator.clipboard.writeText($("share-url").value);
    toast("Link copied.");
  });
  $("btn-recipient").addEventListener("click", () => {
    window.location.href = cardUrl(card);
  });
  $("btn-make-back").addEventListener("click", () => {
    window.location.hash = "";
    window.location.reload();
  });
  $("sms-link").addEventListener("click", (e) => {
    if (!$("sms-link").getAttribute("href") || $("sms-link").getAttribute("href") === "#") {
      e.preventDefault();
    }
  });
}

function boot() {
  setRecipientChrome();
  syncForm();
  bind();
  try {
    sceneApi = createCardScene(canvas, {
      onShake: () => toast("Snow on the evidence."),
      onCat: () => toast("The cat has declined to comment."),
    });
    applyCard();
    if (recipientMode) {
      sceneApi.setCardOpen(true);
      $("btn-card").textContent = "Close card";
      $("btn-flip").hidden = window.innerWidth >= 720;
    }
  } catch (err) {
    console.error(err);
    $("fallback").hidden = false;
    applyCard();
  }
}

boot();
