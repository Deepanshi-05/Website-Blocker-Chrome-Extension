// ----- glitter -----
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stars = Array.from({ length: 80 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 1.5,
  a: Math.random()
}));

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(173,216,255,${s.a})`;
    ctx.fill();
    s.a += (Math.random() - 0.5) * 0.05;
    s.a = Math.max(0.2, Math.min(1, s.a));
  });

  requestAnimationFrame(drawStars);
}
drawStars();

// ----- rotating quotes -----
const quotes = [
  "Discipline today creates freedom tomorrow.",
  "Focus now. Flex later.",
  "Your future self is watching you.",
  "One focused session can change everything.",
  "Ticket Kat Jayega Tera."
];

let i = 0;
const quoteEl = document.getElementById("quote");

setInterval(() => {
  i = (i + 1) % quotes.length;
  quoteEl.textContent = quotes[i];
}, 5000);

const video = document.getElementById("focusVideo");

document.body.addEventListener("click", () => {
  video.muted = false;
  video.play();
}, { once: true });
