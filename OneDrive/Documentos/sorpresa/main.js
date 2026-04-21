function buildSparkles() {
  const host = document.getElementById("sparkles");
  if (!host) return;
  const n = 28;
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 5}s`;
    s.style.animationDuration = `${4 + Math.random() * 4}s`;
    host.appendChild(s);
  }
}

function initFriendPhoto() {
  const img = document.getElementById("friendPhoto");
  if (!img) return;
  img.addEventListener("error", () => {
    img.style.display = "none";
  });
}

function initCardFlip() {
  const flip = document.getElementById("cardFlip");
  if (!flip || !window.matchMedia("(hover: none)").matches) return;

  flip.addEventListener("click", (e) => {
    if (e.target.closest("button, input, a, img")) return;
    flip.classList.toggle("is-flipped");
  });
}

window.addEventListener("DOMContentLoaded", () => {
  buildSparkles();
  initFriendPhoto();
  initCardFlip();
});
