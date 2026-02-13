const card = document.getElementById("card");
const buttons = document.getElementById("buttons");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const hint = document.getElementById("hint");

function moveNoButton() {
  const area = buttons.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const padding = 10;
  const maxX = area.width - btn.width - padding * 2;
  const maxY = area.height - btn.height - padding * 2;

  const x = padding + Math.random() * Math.max(0, maxX);
  const y = padding + Math.random() * Math.max(0, maxY);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.transform = "translateX(0)";
}

function heartRain(ms = 2200) {
  const layer = document.createElement("div");
  layer.className = "hearts";
  document.body.appendChild(layer);

  const endAt = Date.now() + ms;

  function spawn() {
    if (Date.now() > endAt) {
      setTimeout(() => layer.remove(), 1600);
      return;
    }

    for (let i = 0; i < 10; i++) {
      const h = document.createElement("div");
      h.className = "heart";
      h.textContent = "💗";

      const left = Math.random() * 100;
      const dur = 1.6 + Math.random() * 1.4;
      const sway = 0.6 + Math.random() * 0.6;
      const rot = `${Math.floor(-30 + Math.random() * 60)}deg`;

      h.style.left = `${left}vw`;
      h.style.setProperty("--dur", `${dur}s`);
      h.style.setProperty("--sway", `${sway}s`);
      h.style.setProperty("--rot", rot);

      layer.appendChild(h);

      setTimeout(() => h.remove(), (dur + 0.2) * 1000);
    }

    requestAnimationFrame(spawn);
  }

  requestAnimationFrame(spawn);
}

function haptic() {
  if (navigator.vibrate) navigator.vibrate([30, 20, 30]);
}

function heartBoom(clientX, clientY) {
  const layer = document.createElement("div");
  layer.className = "boom-layer";
  document.body.appendChild(layer);

  const count = 24;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "boom-heart";
    h.textContent = "💗";

    const angle = (Math.PI * 2 * i) / count;
    const r = 40 + Math.random() * 90;
    const dx = Math.cos(angle) * r;
    const dy = Math.sin(angle) * r;

    const size = 18 + Math.random() * 14;

    h.style.setProperty("--x", `${clientX}px`);
    h.style.setProperty("--y", `${clientY}px`);
    h.style.setProperty("--dx", `${dx}px`);
    h.style.setProperty("--dy", `${dy}px`);
    h.style.setProperty("--size", `${size}px`);

    layer.appendChild(h);

    setTimeout(() => h.remove(), 1000);
  }

  setTimeout(() => layer.remove(), 1100);
}

yesBtn.addEventListener("click", (e) => {
  haptic();

  const x = e.clientX || (e.touches && e.touches[0] && e.touches[0].clientX) || window.innerWidth / 2;
  const y = e.clientY || (e.touches && e.touches[0] && e.touches[0].clientY) || window.innerHeight / 2;

  heartBoom(x, y);
  heartRain(2400);

  card.innerHTML = `
    <h1 class="title">Yay! 💗</h1>
    <p style="margin: 10px 0 18px; font-size: 18px; color: rgba(43,43,43,0.78);">Happy Valentine’s Day.</p>
    <div class="photo-wrap">
      <img class="photo" src="photo.jpg" alt="photo" />
    </div>
    <button class="btn yes" style="position: static; transform: none; margin-top: 10px;" type="button" onclick="location.reload()">Again</button>
  `;
});


noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

window.addEventListener("load", () => {
  const area = buttons.getBoundingClientRect();
  noBtn.style.left = `${area.width * 0.5 + 10}px`;
  noBtn.style.top = `18px`;
  noBtn.style.transform = "translateX(0)";
  hint.textContent = "Try clicking No.";
});

document.addEventListener("touchmove", (e) => {
  const t = e.touches[0];
  const rect = noBtn.getBoundingClientRect();

  const dx = Math.abs(t.clientX - (rect.left + rect.width/2));
  const dy = Math.abs(t.clientY - (rect.top + rect.height/2));

  if (dx < 60 && dy < 60) {
    moveNoButton();
  }
});
