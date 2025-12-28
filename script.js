/* =========================
   GLOBAL STATE
========================= */
let flippedCount = 0;

/* =========================
   HELPERS
========================= */
function hideAll() {
  document.querySelectorAll(".card").forEach(c => c.classList.add("hidden"));
}

function show(id) {
  document.getElementById(id).classList.remove("hidden");
}

function pauseAllSongs() {
  ["song1", "song2", "song3"].forEach(id => {
    const s = document.getElementById(id);
    if (s && !s.paused) s.pause();
  });
}

/* =========================
   PASSWORD
========================= */
function checkPass() {
  const pass = document.getElementById("pass").value.trim().toLowerCase();
  if (pass === "nikku") {
    hideAll();
    show("envelope");
  } else {
    alert("This love is only for Nikku 💖");
  }
}

/* =========================
   LETTER TYPING
========================= */
const letterText = `My dearest Nikku,

Every moment with you feels like a beautiful dream that I never want to wake up from.
You are the most precious person in my life.
Every day with you is a gift, and I’m grateful for every second we share together.
You make me want to be the best version of myself.

With all my love,
Always yours 💕`;

let charIndex = 0;

function openLetter() {
  hideAll();
  show("letter");
  charIndex = 0;
  document.getElementById("typedText").innerHTML = "";
  typeEffect();
}

function typeEffect() {
  if (charIndex < letterText.length) {
    document.getElementById("typedText").innerHTML += letterText.charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 35);
  }
}

/* =========================
   MUSIC SECTIONS
========================= */
function openMusic1() {
  hideAll();
  show("music1");
  pauseAllSongs();
}

function openMusic2() {
  hideAll();
  show("music2");
  pauseAllSongs();
}

function openMusic3() {
  hideAll();
  show("music3");
  pauseAllSongs();
}

function playMusic(id) {
  pauseAllSongs();
  document.getElementById(id).play().catch(() => {
    alert("Tap ▶ Play to start the song");
  });
}

function pauseMusic(id) {
  document.getElementById(id).pause();
}

/* =========================
   FLIP CARDS
========================= */
function openCards() {
  hideAll();
  show("cards");
}

function flip(card) {
  if (!card.classList.contains("flipped")) {
    card.classList.add("flipped");
    flippedCount++;
  }

  if (flippedCount === 3) {
    setTimeout(() => {
      hideAll();
      show("final-letter");
    }, 800);
  }
}

/* =========================
   FINAL LETTER
========================= */
function sealLetter() {
  hideAll();
  show("sealed");
}

function restart() {
  flippedCount = 0;
  document.querySelectorAll(".flip-card").forEach(c =>
    c.classList.remove("flipped")
  );
  hideAll();
  show("intro");
}

/* =========================
   FLOATING KISSES & HUGS
========================= */
function createFloatingIcon(type) {
  const icon = document.createElement("span");
  icon.innerHTML = type === "kiss" ? "💋" : "🤗";
  icon.classList.add(type === "kiss" ? "glow-kiss" : "glow-hug");

  icon.style.left = Math.random() * 90 + "vw";
  icon.style.top = "90vh";
  icon.style.fontSize = 20 + Math.random() * 25 + "px";

  document.body.appendChild(icon);

  const drift = (Math.random() - 0.5) * 200;
  const duration = 4000 + Math.random() * 2000;

  icon.animate(
    [
      { transform: "translate(0,0)", opacity: 1 },
      { transform: `translate(${drift}px, -120vh)`, opacity: 0 }
    ],
    { duration, easing: "ease-out" }
  );

  setTimeout(() => icon.remove(), duration);
}

/* Continuous background kisses */
setInterval(() => {
  createFloatingIcon("kiss");
}, 400);

/* Button-triggered love */
function sendKissHug() {
  for (let i = 0; i < 6; i++) {
    createFloatingIcon("kiss");
    createFloatingIcon("hug");
  }
  alert("💋🤗 Love sent to Nikku!");
}

/* =========================
   START MUSIC BUTTON (SAFE)
========================= */
document.getElementById("startMusicBtn").addEventListener("click", () => {
  openMusic1();
});
