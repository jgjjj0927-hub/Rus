// Pose Game — 18+ вымысел
// Все персонажи вымышленные, взрослые

const POSES = [
  { id: 1, name: "Поза 1" },
  { id: 2, name: "Поза 2" },
  { id: 3, name: "Поза 3" },
  { id: 4, name: "Поза 4" },
  { id: 5, name: "Поза 5" },
];

const menu     = document.getElementById("menu");
const settings = document.getElementById("settings");
const game     = document.getElementById("game");
const figure   = document.getElementById("figure");
const poseName = document.getElementById("pose-name");
const speedIn  = document.getElementById("speed");
const speedVal = document.getElementById("speed-val");
const scaleIn  = document.getElementById("scale");
const scaleVal = document.getElementById("scale-val");

let currentPose = 1;
let animSpeed   = 600;
let scale       = 1.0;

// ---------- MENU ----------
document.getElementById("btn-play").addEventListener("click", () => {
  menu.classList.add("hidden");
  game.classList.remove("hidden");
  setPose(1);
});

document.getElementById("btn-settings").addEventListener("click", () => {
  menu.classList.add("hidden");
  settings.classList.remove("hidden");
});

document.getElementById("btn-back").addEventListener("click", () => {
  settings.classList.add("hidden");
  menu.classList.remove("hidden");
});

document.getElementById("btn-exit").addEventListener("click", () => {
  game.classList.add("hidden");
  menu.classList.remove("hidden");
});

// ---------- SETTINGS ----------
speedIn.addEventListener("input", () => {
  animSpeed = parseInt(speedIn.value, 10);
  speedVal.textContent = animSpeed;
  updateTransitions();
});

scaleIn.addEventListener("input", () => {
  scale = parseInt(scaleIn.value, 10) / 100;
  scaleVal.textContent = scaleIn.value;
  figure.style.transform = `translateX(-50%) scale(${scale})`;
});

// ---------- POSES ----------
document.querySelectorAll(".pose-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const pose = parseInt(btn.dataset.pose, 10);
    setPose(pose);
  });
});

function setPose(id) {
  currentPose = id;
  figure.className = `figure pose-${id}`;
  figure.style.transform = `translateX(-50%) scale(${scale})`;
  poseName.textContent = POSES.find(p => p.id === id).name;
  document.querySelectorAll(".pose-btn").forEach(b => {
    b.classList.toggle("active", parseInt(b.dataset.pose, 10) === id);
  });
  if (navigator.vibrate) navigator.vibrate(30);
}

function updateTransitions() {
  const els = [figure, ...figure.querySelectorAll("*")];
  els.forEach(el => {
    el.style.transition = `all ${animSpeed}ms cubic-bezier(.4,0,.2,1)`;
  });
}

// ---------- KEYBOARD ----------
document.addEventListener("keydown", (e) => {
  if (game.classList.contains("hidden")) return;
  if (e.key >= "1" && e.key <= "5") {
    setPose(parseInt(e.key, 10));
  }
  if (e.key === "Escape") {
    game.classList.add("hidden");
    menu.classList.remove("hidden");
  }
});

// ---------- SWIPE (мобильный) ----------
let touchStartX = 0;
let touchStartY = 0;

game.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

game.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  const dy = e.changedTouches[0].screenY - touchStartY;

  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) {
      // свайп влево → следующая поза
      const next = currentPose >= 5 ? 1 : currentPose + 1;
      setPose(next);
    } else {
      // свайп вправо → предыдущая поза
      const prev = currentPose <= 1 ? 5 : currentPose - 1;
      setPose(prev);
    }
  }
}, { passive: true });

// ---------- PREVENT ZOOM ON DOUBLE TAP ----------
let lastTouchEnd = 0;
document.addEventListener("touchend", (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, { passive: false });

// ---------- PREVENT CONTEXT MENU ----------
document.addEventListener("contextmenu", (e) => e.preventDefault());
