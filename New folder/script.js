"use strict";

const $ = id => document.getElementById(id);

/* MUSIC */
const music = $("bgMusic");
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  music.volume = 0.35;
  music.play().catch(() => musicStarted = false);
}

document.addEventListener("pointerdown", startMusic, { once: true });

/* FIRST LETTER */
const firstLetter = `Meri Mafia, ❤️

Sab se pehle to bohat bohat happy birthday! 🥳

Pata hai, aaj ka din tumhare liye khaas hai, lekin mere liye bhi kam special nahi. Kyun ke aaj us insan ka birthday hai jiski khushi mere liye bohat maayne rakhti hai. ❤️

Madam G, aaj bas itna kehna hai ke hamesha apni pyari si muskurahat ke saath rehna. Aur haan, aaj ke din koi nakhre nahi... cake ka sab se bara piece tumhara! 😂🎂

Abhi to surprise shuru hua hai. Aagay bhi tumhare liye kuch khaas rakha hai.

Chalo, ab cake ki taraf chalte hain! ❤️`;

/* ENDING LETTER */
const endingLetter = `Meri Mafia, ❤️

Madam G, kaash aaj main tumhare paas hota... tumhare saamne baith kar tumhara birthday celebrate karta, tumhein ye surprise apne haathon se dikhata aur tumhari khushi apni aankhon se dekhta. 🥺

Lekin kya karoon, main aa nahi sakta. Meri kuch majbooriyan hain. Faasla zaroor hai, magar meri feelings mein koi kami nahi.

Mafia, tum mere liye sirf ek dost nahi ho. Tum woh shakhs ho jiske liye mere dil mein bohat khaas jagah hai. Main tumse bohat pyaar karta hoon, aur shayad lafzon mein kabhi poori tarah bata bhi na sakoon ke tum mere liye kitni ahmiyat rakhti ho. ❤️

Tumhein shayad andaza bhi nahi ke maine ye website kitne pyaar, kitni mehnat aur kitne shoq se banayi hai. Iska har page banate waqt meri bas ek hi khwahish thi: tum ise dekho aur tumhare chehre par khushi aa jaye.

Kaash ye surprise screen ke bajaye main tumhare saamne khud lekar aa pata. Lekin filhaal meri taraf se ye choti si koshish qabool kar lena. 🥺❤️

Umeed hai tumhein acha laga hoga. Allah tumhari zindagi ko khushiyon, sukoon aur kamyabi se bhar de.

Happy 19th Birthday, Mafia! ❤️🎂

Tumhara,

Apka piyara Faraz... 💗`;

/* SCREEN CONTROL */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });

  $(id).classList.remove("hidden");
  $(id).scrollTop = 0;
}

/* CONFETTI */
function confettiBurst(amount = 70) {
  const colors = ["#ff477e", "#ffd166", "#ffffff", "#e7a1ff", "#ff8c69"];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 2) + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";

    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

/* PARTICLES */
const particleCanvas = $("particles");
const particleCtx = particleCanvas.getContext("2d");
let particles = [];

function resizeParticles() {
  particleCanvas.width = innerWidth * devicePixelRatio;
  particleCanvas.height = innerHeight * devicePixelRatio;
  particleCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.5 + 0.15,
    alpha: Math.random() * 0.6 + 0.2
  }));
}

function animateParticles() {
  particleCtx.clearRect(0, 0, innerWidth, innerHeight);

  particles.forEach(p => {
    p.y -= p.speed;

    if (p.y < -5) {
      p.y = innerHeight + 5;
      p.x = Math.random() * innerWidth;
    }

    particleCtx.beginPath();
    particleCtx.fillStyle = `rgba(255,220,235,${p.alpha})`;
    particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    particleCtx.fill();
  });

  requestAnimationFrame(animateParticles);
}

/* FIREWORKS */
function fireworks() {
  const bursts = [];

  for (let b = 0; b < 7; b++) {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.65;
    const colors = ["#ff8cac", "#ffd166", "#ffffff", "#ff477e"];

    for (let i = 0; i < 25; i++) {
      const angle = Math.PI * 2 * i / 25;
      const speed = 1.5 + Math.random() * 3;

      bursts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 55,
        color: colors[b % colors.length]
      });
    }
  }

  function draw() {
    bursts.forEach(p => {
      if (p.life <= 0) return;

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.life--;

      particleCtx.globalAlpha = p.life / 55;
      particleCtx.fillStyle = p.color;
      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      particleCtx.fill();
    });

    particleCtx.globalAlpha = 1;

    if (bursts.some(p => p.life > 0)) {
      requestAnimationFrame(draw);
    }
  }

  draw();
}

/* BALLOON GAME */
const balloonCanvas = $("balloonCanvas");
const balloonCtx = balloonCanvas.getContext("2d");

let balloons = [];
let popped = 0;
let gameStarted = false;

const balloonColors = [
  "#ffb5ca", "#ffffff", "#e94b73",
  "#ffd1dc", "#ff6b91", "#f5c5a5"
];

function resizeBalloons() {
  balloonCanvas.width = innerWidth * devicePixelRatio;
  balloonCanvas.height = innerHeight * devicePixelRatio;
  balloonCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  drawBalloons();
}

function createBalloons() {
  balloons = [];

  for (let i = 0; i < 12; i++) {
    balloons.push({
      x: 35 + Math.random() * (innerWidth - 70),
      y: innerHeight + Math.random() * innerHeight,
      radius: 27 + Math.random() * 8,
      color: balloonColors[i % balloonColors.length],
      speed: 0.65 + Math.random() * 0.65,
      sway: Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      popped: false
    });
  }

  drawBalloons();
}

function drawBalloon(b) {
  if (b.popped) return;

  balloonCtx.save();
  balloonCtx.translate(b.x, b.y);

  balloonCtx.beginPath();
  balloonCtx.ellipse(0, 0, b.radius * 0.78, b.radius, 0, 0, Math.PI * 2);
  balloonCtx.fillStyle = b.color;
  balloonCtx.shadowColor = "#0006";
  balloonCtx.shadowBlur = 12;
  balloonCtx.fill();

  balloonCtx.shadowBlur = 0;

  balloonCtx.beginPath();
  balloonCtx.ellipse(
    -b.radius * 0.25,
    -b.radius * 0.3,
    b.radius * 0.13,
    b.radius * 0.27,
    -0.5,
    0,
    Math.PI * 2
  );
  balloonCtx.fillStyle = "#ffffff99";
  balloonCtx.fill();

  balloonCtx.beginPath();
  balloonCtx.moveTo(-5, b.radius * 0.9);
  balloonCtx.lineTo(0, b.radius * 1.12);
  balloonCtx.lineTo(5, b.radius * 0.9);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();

  balloonCtx.beginPath();
  balloonCtx.moveTo(0, b.radius * 1.1);
  balloonCtx.quadraticCurveTo(10, b.radius * 1.5, 0, b.radius * 2.1);
  balloonCtx.strokeStyle = "#fff8";
  balloonCtx.lineWidth = 1.2;
  balloonCtx.stroke();

  balloonCtx.restore();
}

function drawBalloons() {
  balloonCtx.clearRect(0, 0, innerWidth, innerHeight);
  balloons.forEach(drawBalloon);
}

function animateBalloons() {
  if (gameStarted) {
    balloons.forEach(b => {
      if (b.popped) return;

      b.y -= b.speed;
      b.phase += 0.025;
      b.x += Math.sin(b.phase) * 0.45;

      if (b.y < -b.radius * 2.2) {
        b.y = innerHeight + b.radius * 2;
        b.x = 35 + Math.random() * (innerWidth - 70);
      }

      b.x = Math.max(b.radius, Math.min(innerWidth - b.radius, b.x));
    });

    drawBalloons();
  }

  requestAnimationFrame(animateBalloons);
}

function popBalloon(event) {
  if (!gameStarted) return;

  const rect = balloonCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (b.popped) continue;

    const dx = x - b.x;
    const dy = y - b.y;

    if (Math.hypot(dx, dy) < b.radius * 1.3) {
      b.popped = true;
      popped++;

      $("counter").textContent = `${popped} / 12 COMPLETED`;
      $("bar").style.width = (popped / 12 * 100) + "%";

      confettiBurst(12);

      if (popped === 12) {
        gameStarted = false;
        balloonCanvas.style.pointerEvents = "none";

        $("main").classList.remove("show");
        $("progress").classList.remove("show");

        setTimeout(() => {
          showScreen("finish");
          confettiBurst(100);
        }, 600);
      }

      break;
    }
  }
}

balloonCanvas.addEventListener("pointerdown", popBalloon);

function startBalloonGame() {
  popped = 0;
  $("counter").textContent = "0 / 12 COMPLETED";
  $("bar").style.width = "0%";

  createBalloons();
  gameStarted = true;

  $("main").classList.add("show");
  $("progress").classList.add("show");
  balloonCanvas.style.pointerEvents = "auto";
}

/* COUNTDOWN */
let count = 3;

const countdown = setInterval(() => {
  count--;

  if (count > 0) {
    $("number").textContent = count;
  } else {
    clearInterval(countdown);
    $("intro").classList.add("hidden");

    setTimeout(startBalloonGame, 700);
  }
}, 1000);

/* LETTER TYPING */
function typeText(element, text, signature, button) {
  element.textContent = "";
  signature.style.display = "none";
  button.style.display = "none";

  let index = 0;

  function typeNext() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      const char = text.charAt(index);
      index++;

      const delay = char === "\n" ? 100 : 23;
      setTimeout(typeNext, delay);
    } else {
      signature.style.display = "flex";
      button.style.display = "block";
      confettiBurst(20);
    }
  }

  typeNext();
}

/* FIRST ENVELOPE */
let firstOpened = false;

$("envelope").addEventListener("click", () => {
  if (firstOpened) return;
  firstOpened = true;

  $("envelope").classList.add("open");
  $("envelopeHint").textContent = "Ye raha tumhara chota sa message ❤️";

  setTimeout(() => {
    $("letterPaper").style.display = "block";

    typeText(
      $("letterText"),
      firstLetter,
      $("letterSignature"),
      $("letterContinue")
    );
  }, 850);
});

/* FIRST LETTER TO CAKE */
$("continue").addEventListener("click", () => {
  showScreen("letterScreen");
});

$("letterContinue").addEventListener("click", () => {
  showScreen("cakeScreen");
  startCake();
});

/* ============================================
   CAKE DRAWING — 3 TIER REALISTIC CAKE
   ============================================ */
const cakeCanvas = $("cakeCanvas");
const cakeCtx = cakeCanvas.getContext("2d");

let cakeCut = false;
let cutting = false;
let cutStart = null;
let cutPath = [];
let knifeAngle = 0;
let sliceProgress = 0;
let sliceAnimating = false;

let cakeLayout = null;

function computeCakeLayout() {
  const cx = innerWidth / 2;
  const baseY = innerHeight * 0.62;

  const w1 = Math.min(innerWidth * 0.62, 330);
  const w2 = w1 * 0.68;
  const w3 = w1 * 0.42;

  const h1 = 78;
  const h2 = 66;
  const h3 = 56;

  const topY = baseY - h1 - h2 - h3;
  const midY = baseY - h1 - h2;
  const botY = baseY - h1;

  cakeLayout = {
    cx, baseY,
    w1, w2, w3,
    h1, h2, h3,
    topY, midY, botY
  };
}

function resizeCake() {
  cakeCanvas.width = innerWidth * devicePixelRatio;
  cakeCanvas.height = innerHeight * devicePixelRatio;
  cakeCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  computeCakeLayout();
  drawCake();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawTier(ctx, cx, topY, width, height, topColor, bodyColor, dripColor) {
  const half = width / 2;
  const ry = Math.max(14, width * 0.14);

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  ctx.lineTo(cx - half, topY + height);
  ctx.ellipse(cx, topY + height, half, ry, 0, Math.PI, 0, true);
  ctx.lineTo(cx + half, topY);
  ctx.closePath();

  const grad = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
  grad.addColorStop(0,    "#c96a86");
  grad.addColorStop(0.25, bodyColor);
  grad.addColorStop(0.55, "#ffe3ec");
  grad.addColorStop(0.8,  bodyColor);
  grad.addColorStop(1,    "#b05570");

  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = "rgba(0,0,0,0.06)";
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    const x = cx + i * (width / 5);
    ctx.beginPath();
    ctx.moveTo(x, topY + 4);
    ctx.lineTo(x, topY + height - 4);
    ctx.stroke();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx - half * 0.25, topY - ry * 0.25, half * 0.35, ry * 0.4, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  const dripCount = Math.max(5, Math.floor(width / 42));
  for (let i = 0; i <= dripCount; i++) {
    const t = i / dripCount;
    const x = cx - half + width * t;
    const dip = 14 + Math.sin(t * Math.PI * 5) * 10 + Math.random() * 6;
    ctx.lineTo(x, topY + dip);
  }
  ctx.lineTo(cx + half, topY);
  ctx.closePath();
  ctx.fillStyle = dripColor;
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.35)";
  for (let i = 1; i < dripCount; i++) {
    const t = i / dripCount;
    const x = cx - half + width * t;
    const dip = 14 + Math.sin(t * Math.PI * 5) * 10;
    ctx.beginPath();
    ctx.arc(x - 4, topY + dip - 4, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY + height, half, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120,40,60,0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawCurvedText(ctx, text, cx, y, maxWidth, fontSize) {
  ctx.save();
  ctx.font = `italic 600 ${fontSize}px 'Playfair Display', serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff6e9";
  ctx.strokeStyle = "rgba(160, 60, 90, 0.55)";
  ctx.lineWidth = fontSize * 0.12;

  const metrics = ctx.measureText(text);
  const textWidth = metrics.width;

  let size = fontSize;
  if (textWidth > maxWidth) {
    size = fontSize * (maxWidth / textWidth);
    ctx.font = `italic 600 ${size}px 'Playfair Display', serif`;
  }

  const radius = 520;
  const angle = (maxWidth / radius) * 0.9;
  const start = -angle / 2;

  const chars = [...text];
  const charWidths = chars.map(c => ctx.measureText(c).width);
  const total = charWidths.reduce((a, b) => a + b, 0);

  let angleCursor = start;
  chars.forEach((ch, i) => {
    const cw = charWidths[i];
    const a = angleCursor + (cw / total) * angle;
    const px = cx + Math.sin(a) * radius;
    const py = y + (1 - Math.cos(a)) * radius * 0.18;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a * 0.9);
    ctx.strokeText(ch, 0, 0);
    ctx.fillText(ch, 0, 0);
    ctx.restore();

    angleCursor += (cw / total) * angle;
  });

  ctx.restore();
}

function drawCandle(ctx, x, y, lit) {
  ctx.fillStyle = "#fff4e0";
  roundRect(ctx, x - 5, y - 40, 10, 40, 4);
  ctx.fill();

  ctx.fillStyle = "#ff8aa3";
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(x - 5, y - 34 + i * 11, 10, 4);
  }

  ctx.strokeStyle = "#4a2a2a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y - 40);
  ctx.lineTo(x, y - 47);
  ctx.stroke();

  if (lit) {
    const g = ctx.createRadialGradient(x, y - 58, 2, x, y - 58, 22);
    g.addColorStop(0, "rgba(255,200,80,0.85)");
    g.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 58, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, y - 74);
    ctx.quadraticCurveTo(x + 8, y - 56, x, y - 48);
    ctx.quadraticCurveTo(x - 8, y - 56, x, y - 74);
    ctx.fillStyle = "#ffc03d";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, y - 66);
    ctx.quadraticCurveTo(x + 4, y - 55, x, y - 51);
    ctx.quadraticCurveTo(x - 4, y - 55, x, y - 66);
    ctx.fillStyle = "#fff3b0";
    ctx.fill();
  }
}

function drawPlate(ctx, cx, y, width) {
  const w = width * 1.12;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, y + 10, w / 2, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#d9b27a";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 4, w / 2, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f3d9a4";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 4, w / 2 - 8, 13, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff0d4";
  ctx.fill();
  ctx.restore();
}

function drawCake() {
  if (!cakeLayout) computeCakeLayout();
  const L = cakeLayout;

  cakeCtx.clearRect(0, 0, innerWidth, innerHeight);

  drawPlate(cakeCtx, L.cx, L.baseY + 20, L.w1);

  drawTier(
    cakeCtx, L.cx, L.botY, L.w1, L.h1,
    "#fff5e8",
    "#f2a9c0",
    "#fff5e8"
  );

  drawCurvedText(
    cakeCtx,
    "HAPPY BIRTHDAY MAFIA",
    L.cx,
    L.botY + L.h1 * 0.56,
    L.w1 * 0.82,
    Math.min(22, L.w1 * 0.075)
  );

  cakeCtx.fillStyle = "#fff9ec";
  for (let i = -3; i <= 3; i++) {
    cakeCtx.beginPath();
    cakeCtx.arc(L.cx + i * (L.w1 / 7.5), L.botY + L.h1 * 0.84, 4.5, 0, Math.PI * 2);
    cakeCtx.fill();
  }

  drawTier(
    cakeCtx, L.cx, L.midY, L.w2, L.h2,
    "#fff5e8",
    "#e88aa6",
    "#ffe8d4"
  );

  cakeCtx.fillStyle = "#ffd9e3";
  for (let i = -2; i <= 2; i++) {
    cakeCtx.beginPath();
    cakeCtx.arc(L.cx + i * (L.w2 / 5.5), L.midY + L.h2 * 0.7, 3.6, 0, Math.PI * 2);
    cakeCtx.fill();
  }

  drawTier(
    cakeCtx, L.cx, L.topY, L.w3, L.h3,
    "#fff5e8",
    "#d96a8c",
    "#ffe8d4"
  );

  const candleY = L.topY;
  const candleSpacing = L.w3 * 0.32;
  drawCandle(cakeCtx, L.cx - candleSpacing, candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx,                 candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx + candleSpacing, candleY, !cakeCut);

  if (sliceAnimating || cakeCut) {
    drawCutSlice();
  }
}

function drawCutSlice() {
  const L = cakeLayout;
  const p = Math.min(1, sliceProgress);

  if (cutPath.length < 2) return;

  const start = cutPath[0];
  const end   = cutPath[cutPath.length - 1];

  const leftEdge  = start.x;
  const rightEdge = end.x;

  cakeCtx.save();

  cakeCtx.beginPath();
  cakeCtx.moveTo(L.cx, L.topY - 5);
  cakeCtx.lineTo(leftEdge,  L.baseY + 20);
  cakeCtx.lineTo(rightEdge, L.baseY + 20);
  cakeCtx.closePath();

  cakeCtx.fillStyle = `rgba(90, 25, 45, ${0.55 * p})`;
  cakeCtx.fill();

  cakeCtx.strokeStyle = `rgba(255, 230, 240, ${0.9 * p})`;
  cakeCtx.lineWidth = 2.5;
  cakeCtx.beginPath();
  cakeCtx.moveTo(L.cx, L.topY - 5);
  cakeCtx.lineTo(leftEdge, L.baseY + 20);
  cakeCtx.stroke();

  cakeCtx.beginPath();
  cakeCtx.moveTo(L.cx, L.topY - 5);
  cakeCtx.lineTo(rightEdge, L.baseY + 20);
  cakeCtx.stroke();

  if (p > 0.3) {
    for (let i = 0; i < 12; i++) {
      const t = (i / 12);
      const x = leftEdge + (rightEdge - leftEdge) * (0.3 + Math.random() * 0.4);
      const y = L.topY + (L.baseY - L.topY) * (0.3 + t * 0.6);
      cakeCtx.fillStyle = `rgba(255,220,180,${0.6 * p})`;
      cakeCtx.beginPath();
      cakeCtx.arc(x + Math.sin(i * 2.7) * 8, y, 2.5, 0, Math.PI * 2);
      cakeCtx.fill();
    }
  }

  cakeCtx.restore();
}

/* ============================================
   CAKE CUTTING — PHYSICS SWIPE
   ============================================ */
function startCake() {
  cakeCut = false;
  cutting = false;
  cutPath = [];
  knifeAngle = 0;
  sliceProgress = 0;
  sliceAnimating = false;

  $("cakeResult").classList.remove("show");
  $("cakeInstruction").style.display = "block";
  $("cakeInstruction").textContent =
    "Cake par finger rakho aur doosri side tak swipe karo ✨";
  $("knife").style.display = "none";
  $("knife").style.transform = "rotate(-35deg)";

  resizeCake();
}

function placeKnife(x, y, angleRad) {
  const knife = $("knife");
  knife.style.display = "block";
  knife.style.left = (x - 21) + "px";
  knife.style.top  = (y - 21) + "px";
  knife.style.transform = `rotate(${angleRad}rad)`;
}

cakeCanvas.addEventListener("pointerdown", event => {
  if (cakeCut || sliceAnimating) return;

  cutting = true;
  cutStart = { x: event.clientX, y: event.clientY };
  cutPath = [{ x: event.clientX, y: event.clientY }];

  placeKnife(event.clientX, event.clientY, -35 * Math.PI / 180);

  cakeCanvas.setPointerCapture(event.pointerId);
});

cakeCanvas.addEventListener("pointermove", event => {
  if (!cutting) return;

  const prev = cutPath[cutPath.length - 1];
  const dx = event.clientX - prev.x;
  const dy = event.clientY - prev.y;

  if (Math.hypot(dx, dy) > 2) {
    knifeAngle = Math.atan2(dy, dx) + Math.PI / 2;
    knifeAngle = knifeAngle * 0.45 - 0.6;
  }

  cutPath.push({ x: event.clientX, y: event.clientY });

  placeKnife(event.clientX, event.clientY, knifeAngle);

  if (cutPath.length > 3) {
    cakeCtx.save();
    cakeCtx.strokeStyle = "rgba(255,255,255,0.65)";
    cakeCtx.lineWidth = 3;
    cakeCtx.setLineDash([8, 6]);
    cakeCtx.beginPath();
    cakeCtx.moveTo(cutPath[0].x, cutPath[0].y);
    cutPath.forEach(p => cakeCtx.lineTo(p.x, p.y));
    cakeCtx.stroke();
    cakeCtx.restore();
  }
});

cakeCanvas.addEventListener("pointerup", event => {
  if (!cutting || cakeCut || sliceAnimating) return;
  cutting = false;

  const dx = event.clientX - cutStart.x;
  const dy = event.clientY - cutStart.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 90 || cutPath.length < 5) {
    $("knife").style.display = "none";
    cutPath = [];
    drawCake();
    return;
  }

  sliceAnimating = true;
  sliceProgress = 0;

  $("cakeInstruction").textContent = "Cake cut ho raha hai... 🔪";

  const finalX = event.clientX;
  const finalY = event.clientY;
  const fadeKnife = () => {
    const k = $("knife");
    const cur = parseFloat(k.style.left) || finalX;
    const step = 6;
    const newX = cur + step;
    k.style.left = newX + "px";
    k.style.opacity = Math.max(0, 1 - (newX - finalX) / 120);

    if (newX < finalX + 130) {
      requestAnimationFrame(fadeKnife);
    } else {
      k.style.display = "none";
      k.style.opacity = "1";
    }
  };
  requestAnimationFrame(fadeKnife);

  const startTime = performance.now();
  const duration = 650;

  function animateSlice(now) {
    const t = Math.min(1, (now - startTime) / duration);
    sliceProgress = 1 - Math.pow(1 - t, 3);

    drawCake();

    if (t < 1) {
      requestAnimationFrame(animateSlice);
    } else {
      sliceAnimating = false;
      cakeCut = true;

      $("cakeInstruction").textContent = "Cake cut ho gaya! ❤️";
      confettiBurst(120);

      setTimeout(() => {
        $("cakeResult").classList.add("show");
      }, 700);
    }
  }

  requestAnimationFrame(animateSlice);
});

cakeCanvas.addEventListener("pointercancel", () => {
  if (cutting) {
    cutting = false;
    $("knife").style.display = "none";
    cutPath = [];
    drawCake();
  }
});

/* CAKE TO ENDING */
$("cakeContinue").addEventListener("click", () => {
  showScreen("endingScreen");
  confettiBurst(100);
  fireworks();
});

/* ENDING ENVELOPE */
let endingOpened = false;

$("endingEnvelope").addEventListener("click", () => {
  if (endingOpened) return;
  endingOpened = true;

  $("endingEnvelope").classList.add("open");
  $("endingEnvelopeHint").textContent =
    "Ye tumhare liye meri aakhri baat... ❤️";

  setTimeout(() => {
    $("endingLetterPaper").style.display = "block";

    typeText(
      $("endingLetterText"),
      endingLetter,
      $("endingLetterSignature"),
      $("endingContinue")
    );
  }, 850);
});

/* FINAL BUTTON */
$("endingContinue").addEventListener("click", () => {
  confettiBurst(150);
  fireworks();

  $("endingContinue").textContent = "HAPPY BIRTHDAY MAFIA ❤️";
  $("endingContinue").disabled = true;
});

/* RESIZE */
window.addEventListener("resize", () => {
  resizeParticles();
  resizeBalloons();

  if (!$("cakeScreen").classList.contains("hidden")) {
    resizeCake();
  }
});

resizeParticles();
resizeBalloons();
animateParticles();
animateBalloons();