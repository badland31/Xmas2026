import * as THREE from "three";

function canvas(size = 512) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return { c, ctx: c.getContext("2d") };
}

function toTexture(c, repeat = 1) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function woodTexture(base = "#6b3f24", grain = "#4a2a16") {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i += 1) {
    ctx.strokeStyle = grain;
    ctx.globalAlpha = 0.08 + Math.random() * 0.18;
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    const y = Math.random() * 512;
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.04 + i) * 6 + Math.random() * 2);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return toTexture(c, 2);
}

export function floorTexture() {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#3a2418";
  ctx.fillRect(0, 0, 512, 512);
  const plank = 64;
  for (let y = 0; y < 512; y += plank) {
    const shade = 40 + ((y / plank) % 3) * 8;
    ctx.fillStyle = `rgb(${shade + 28}, ${shade + 8}, ${shade - 4})`;
    ctx.fillRect(0, y, 512, plank - 2);
    ctx.strokeStyle = "rgba(20,10,6,0.45)";
    ctx.strokeRect(0, y, 512, plank - 2);
    for (let i = 0; i < 18; i += 1) {
      ctx.strokeStyle = `rgba(20,10,6,${0.08 + Math.random() * 0.12})`;
      ctx.beginPath();
      const gy = y + Math.random() * plank;
      ctx.moveTo(0, gy);
      ctx.lineTo(512, gy + Math.random() * 4);
      ctx.stroke();
    }
  }
  return toTexture(c, 6);
}

export function wallpaperTexture() {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#2a1218";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#3a1820";
  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 32) {
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(x + 16, y + 16, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.18;
      ctx.fillRect(x + 14, y + 4, 4, 24);
    }
  }
  ctx.globalAlpha = 1;
  return toTexture(c, 4);
}

export function brickTexture() {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#5a2418";
  ctx.fillRect(0, 0, 512, 512);
  const bw = 64;
  const bh = 28;
  for (let y = 0, row = 0; y < 512; y += bh, row += 1) {
    const offset = row % 2 === 0 ? 0 : bw / 2;
    for (let x = -bw; x < 512; x += bw) {
      const r = 120 + Math.floor(Math.random() * 40);
      const g = 48 + Math.floor(Math.random() * 18);
      const b = 32 + Math.floor(Math.random() * 12);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + offset + 2, y + 2, bw - 4, bh - 4);
    }
  }
  return toTexture(c, 2);
}

export function rugTexture() {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#8b1e2d";
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = "#d4b06a";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(256, 256, 230, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 256, 200, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(212,176,106,0.18)";
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * 150, 256 + Math.sin(a) * 150, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = toTexture(c, 1);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function furTexture() {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = "#e08a3c";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i += 1) {
    ctx.strokeStyle = Math.random() > 0.5 ? "rgba(160,80,24,0.35)" : "rgba(255,196,120,0.28)";
    ctx.beginPath();
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2, y + 6);
    ctx.stroke();
  }
  ctx.fillStyle = "rgba(120,58,18,0.35)";
  for (let y = 18; y < 256; y += 28) {
    ctx.fillRect(0, y, 256, 7);
  }
  return toTexture(c, 2);
}

export function needleTexture() {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = "#1f7a3a";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i += 1) {
    ctx.strokeStyle = Math.random() > 0.5 ? "#2f9a4c" : "#145c2a";
    ctx.beginPath();
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.moveTo(x, y);
    ctx.lineTo(x + 4, y + 8);
    ctx.stroke();
  }
  return toTexture(c, 2);
}

export function snowTexture() {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = "#f4f7fb";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 400; i += 1) {
    ctx.fillStyle = `rgba(210,220,230,${Math.random() * 0.4})`;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  return toTexture(c, 2);
}

export function paperTexture() {
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#f3e2c4";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1200; i += 1) {
    ctx.fillStyle = `rgba(160,120,70,${Math.random() * 0.08})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  return toTexture(c, 1);
}

export function wrapTexture(base, stripe) {
  const { c, ctx } = canvas(256);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = stripe;
  for (let i = -256; i < 512; i += 28) {
    ctx.save();
    ctx.translate(i, 0);
    ctx.rotate(-0.4);
    ctx.fillRect(0, -40, 10, 360);
    ctx.restore();
  }
  return toTexture(c, 1);
}

export function flakeSprite() {
  const { c, ctx } = canvas(64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.beginPath();
  ctx.arc(32, 32, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(32, 32);
    ctx.lineTo(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, align = "center") {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  ctx.textAlign = align;
  lines.forEach((ln, i) => ctx.fillText(ln, x, y + i * lineHeight));
  return lines.length;
}

export function paintCardFaces(card) {
  const make = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return { c, ctx: c.getContext("2d") };
  };

  const front = make(768, 1024);
  front.ctx.fillStyle = "#1a0c10";
  front.ctx.fillRect(0, 0, 768, 1024);
  front.ctx.strokeStyle = "#d4b06a";
  front.ctx.lineWidth = 18;
  front.ctx.strokeRect(28, 28, 712, 968);
  front.ctx.fillStyle = "#f0d48a";
  front.ctx.font = "700 42px Georgia, serif";
  front.ctx.textAlign = "center";
  front.ctx.fillText("EXHIBIT A", 384, 140);
  front.ctx.font = "500 26px Georgia, serif";
  front.ctx.fillStyle = "#e8d7b0";
  front.ctx.fillText("Friendship evidence", 384, 184);

  // moon
  front.ctx.fillStyle = "#d9dde6";
  front.ctx.beginPath();
  front.ctx.arc(560, 250, 48, 0, Math.PI * 2);
  front.ctx.fill();

  // tree
  front.ctx.fillStyle = "#1f7a3a";
  front.ctx.beginPath();
  front.ctx.moveTo(300, 620);
  front.ctx.lineTo(384, 280);
  front.ctx.lineTo(468, 620);
  front.ctx.closePath();
  front.ctx.fill();
  front.ctx.fillStyle = "#c9a227";
  front.ctx.beginPath();
  front.ctx.moveTo(384, 250);
  front.ctx.lineTo(396, 278);
  front.ctx.lineTo(372, 278);
  front.ctx.fill();

  // cat blob
  front.ctx.fillStyle = "#e08a3c";
  front.ctx.beginPath();
  front.ctx.ellipse(500, 640, 70, 48, 0, 0, Math.PI * 2);
  front.ctx.fill();
  front.ctx.beginPath();
  front.ctx.arc(545, 600, 32, 0, Math.PI * 2);
  front.ctx.fill();

  front.ctx.fillStyle = "#f3e2c4";
  front.ctx.beginPath();
  front.ctx.ellipse(384, 760, 220, 36, 0, 0, Math.PI * 2);
  front.ctx.fill();

  front.ctx.fillStyle = "#e8d7b0";
  front.ctx.font = "italic 24px Georgia, serif";
  front.ctx.fillText(card.leftCaption || "The cat has declined to comment.", 384, 900);

  const left = make(768, 1024);
  left.ctx.fillStyle = "#1a0c10";
  left.ctx.fillRect(0, 0, 768, 1024);
  left.ctx.strokeStyle = "#d4b06a";
  left.ctx.lineWidth = 16;
  left.ctx.strokeRect(30, 30, 708, 964);
  left.ctx.fillStyle = "#f0d48a";
  left.ctx.font = "700 40px Georgia, serif";
  left.ctx.textAlign = "center";
  left.ctx.fillText("EXHIBIT A", 384, 130);
  left.ctx.font = "500 24px Georgia, serif";
  left.ctx.fillStyle = "#e8d7b0";
  left.ctx.fillText("Friendship evidence", 384, 172);
  left.ctx.fillStyle = "#d9dde6";
  left.ctx.beginPath();
  left.ctx.arc(560, 250, 46, 0, Math.PI * 2);
  left.ctx.fill();
  left.ctx.fillStyle = "#1f7a3a";
  left.ctx.beginPath();
  left.ctx.moveTo(300, 640);
  left.ctx.lineTo(384, 300);
  left.ctx.lineTo(468, 640);
  left.ctx.closePath();
  left.ctx.fill();
  left.ctx.fillStyle = "#e08a3c";
  left.ctx.beginPath();
  left.ctx.ellipse(510, 650, 68, 46, 0, 0, Math.PI * 2);
  left.ctx.fill();
  left.ctx.fillStyle = "#f3e2c4";
  left.ctx.beginPath();
  left.ctx.ellipse(384, 770, 210, 34, 0, 0, Math.PI * 2);
  left.ctx.fill();
  left.ctx.fillStyle = "#e8d7b0";
  left.ctx.font = "italic 24px Georgia, serif";
  wrapText(left.ctx, card.leftCaption || "The cat has declined to comment.", 384, 900, 560, 32);

  const right = make(768, 1024);
  right.ctx.fillStyle = "#f3e2c4";
  right.ctx.fillRect(0, 0, 768, 1024);
  right.ctx.strokeStyle = "#8b1e2d";
  right.ctx.lineWidth = 14;
  right.ctx.strokeRect(28, 28, 712, 968);
  right.ctx.strokeStyle = "#d4b06a";
  right.ctx.lineWidth = 3;
  right.ctx.strokeRect(46, 46, 676, 932);

  right.ctx.fillStyle = "#8b1e2d";
  right.ctx.font = "700 22px Georgia, serif";
  right.ctx.textAlign = "center";
  right.ctx.fillText("A CARD THAT ALMOST MISSED THE MAILBOX", 384, 110);

  right.ctx.fillStyle = "#2a1810";
  right.ctx.font = "700 40px Georgia, serif";
  wrapText(right.ctx, card.headline, 384, 190, 620, 48);

  right.ctx.fillStyle = "#6b3f24";
  right.ctx.font = "600 26px Georgia, serif";
  right.ctx.fillText(`For ${card.recipient || "you"}`, 384, 310);

  right.ctx.fillStyle = "#3a2418";
  right.ctx.font = "400 24px Georgia, serif";
  const bodyLines = wrapText(right.ctx, card.body, 384, 370, 600, 34);

  if (card.note) {
    right.ctx.fillStyle = "#6b2a22";
    right.ctx.font = "700 24px Georgia, serif";
    wrapText(right.ctx, card.note, 384, 390 + bodyLines * 34, 600, 32);
  }

  right.ctx.fillStyle = "#2a1810";
  right.ctx.font = "700 28px Georgia, serif";
  wrapText(right.ctx, `From ${card.sender || "a friend"}`, 384, 930, 600, 34);

  const plaque = make(512, 160);
  plaque.ctx.fillStyle = "#1a100c";
  plaque.ctx.fillRect(0, 0, 512, 160);
  plaque.ctx.strokeStyle = "#d4b06a";
  plaque.ctx.lineWidth = 8;
  plaque.ctx.strokeRect(8, 8, 496, 144);
  plaque.ctx.fillStyle = "#f0d48a";
  plaque.ctx.font = "700 36px Georgia, serif";
  plaque.ctx.textAlign = "center";
  plaque.ctx.fillText("EXHIBIT A", 256, 62);
  plaque.ctx.font = "500 18px Georgia, serif";
  plaque.ctx.fillStyle = "#e8d7b0";
  const plaqueLine = `${card.recipient || "someone special"}`.slice(0, 42);
  wrapText(plaque.ctx, plaqueLine, 256, 92, 460, 22);
  plaque.ctx.font = "500 16px Georgia, serif";
  wrapText(plaque.ctx, `from ${card.sender || "a friend"}`.slice(0, 46), 256, 128, 460, 20);

  const asTex = (c) => {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    front: asTex(front.c),
    left: asTex(left.c),
    right: asTex(right.c),
    plaque: asTex(plaque.c),
  };
}
