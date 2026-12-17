const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const autoGrabCheckbox = document.getElementById('autoGrab');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const keys = {};
const justPressed = {};
let peekBottom = false;

window.addEventListener('keydown', (e) => {
  if (!keys[e.code]) justPressed[e.code] = true;
  keys[e.code] = true;

  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Quote'].includes(e.code)) {
    e.preventDefault();
  }
  if (e.code === 'KeyV' && currentLevelIndex === 5 && gameState === 'playing') {
    peekBottom = !peekBottom;
  }
  if (e.code === 'KeyR' && (gameState === 'playing' || gameState === 'dead')) {
    startLevel(currentLevelIndex);
  }
});


window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

canvas.addEventListener('click', (e) => {
  if (!levelCompleted || victoryButtons.length === 0) return;
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);

  for (const btn of victoryButtons) {
    if (mx >= btn.x && mx <= btn.x + btn.w && my >= btn.y && my <= btn.y + btn.h) {
      btn.onClick();
      break;
    }
  }
});


const startScreen = document.getElementById('startScreen');
const levelScreen = document.getElementById('levelScreen');
const deathScreen = document.getElementById('deathScreen');
const inGameHud = document.getElementById('inGameHud');
const levelGrid = document.getElementById('levelGrid');

let gameState = 'menu'; // 'menu' | 'playing' | 'dead' | 'completed'
let butterflies = [];
let levelScore = 0;
let levelScores = JSON.parse(localStorage.getItem('coop_level_scores') || '{}');
let unlockedLevel = Number(localStorage.getItem('coop_unlocked_level') || 0);

function unlockNextLevel(completedIdx) {
  const nextIdx = completedIdx + 1;
  if (nextIdx < LEVELS.length && nextIdx > unlockedLevel) {
    unlockedLevel = nextIdx;
    localStorage.setItem('coop_unlocked_level', String(unlockedLevel));
  }
}

let runStats = JSON.parse(
  localStorage.getItem('coop_run_stats') ||
    '{"butterfliesA":0,"butterfliesB":0,"deathsA":0,"deathsB":0}'
);
let levelButterfliesA = 0;
let levelButterfliesB = 0;

function saveRunStats() {
  localStorage.setItem('coop_run_stats', JSON.stringify(runStats));
}


// Загрузить уровень и сразу начать играть
function startLevel(index) {
  initLevel(index);
  showScreen('playing');
}

// Запомнить очки, если это новый рекорд уровня
function saveScore() {
  runStats.butterfliesA += levelButterfliesA;
  runStats.butterfliesB += levelButterfliesB;
  levelButterfliesA = 0;
  levelButterfliesB = 0;
  saveRunStats();

  if (levelScore <= (levelScores[currentLevelIndex] || 0)) return;
  levelScores[currentLevelIndex] = levelScore;
  localStorage.setItem('coop_level_scores', JSON.stringify(levelScores));
  updateAlbumScores();
}

function showScreen(state) {
  gameState = state;
  startScreen.classList.toggle('hidden', state !== 'menu');
  levelScreen.classList.toggle('hidden', state !== 'levels');
  deathScreen.classList.toggle('hidden', state !== 'dead');
  inGameHud.classList.toggle('hidden', state !== 'playing');

  if (state === 'dead') {
    const lvl = LEVELS[currentLevelIndex] || {};
    const hasButterfly = (lvl.butterflies || []).length > 0;
    const best = levelScores[currentLevelIndex] || 0;

    const nameEl = document.getElementById('deathLevelName');
    const runEl = document.getElementById('deathRunScore');
    const bestEl = document.getElementById('deathBestScore');

    if (nameEl) nameEl.textContent = lvl.name || `Уровень ${currentLevelIndex + 1}`;
    if (runEl) runEl.textContent = hasButterfly ? `🦋 ${levelScore}` : '—';
    if (bestEl) bestEl.textContent = hasButterfly ? `🦋 ${best}` : '—';
  }
}

const ALBUM_SLOTS = [
  // Уровень 1: левая страница, верхний квадрат -> левая средняя лента
  {
    photo: { left: '8.7%', top: '7.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '16.8%', top: '45.5%', width: '10.5%', height: '10%' }
  },
  // Уровень 2: левая страница, центральный квадрат -> левая верхняя лента
  {
    photo: { left: '29.2%', top: '33.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '36.2%', top: '12.5%', width: '10.5%', height: '10%' }
  },
  // Уровень 3: левая страница, нижний квадрат -> левая нижняя лента
  {
    photo: { left: '8.7%', top: '59.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '36.2%', top: '76.8%', width: '10.5%', height: '10%' }
  },
  // Уровень 4: правая страница, верхний квадрат -> правая верхняя лента
  {
    photo: { left: '74.8%', top: '7.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '61.2%', top: '12.5%', width: '10.5%', height: '10%' }
  },
  // Уровень 5: правая страница, центральный квадрат -> правая средняя лента
  {
    photo: { left: '54.2%', top: '33.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '82.5%', top: '45.5%', width: '10.5%', height: '10%' }
  },
  // Уровень 6: правая страница, нижний квадрат -> правая нижняя лента
  {
    photo: { left: '74.8%', top: '59.5%', width: '16.5%', height: '33.5%' },
    badge: { left: '61.2%', top: '76.8%', width: '10.5%', height: '10%' }
  }
];


LEVELS.forEach((lvl, idx) => {
  const slot = ALBUM_SLOTS[idx];
  if (!slot) return;

  const btn = document.createElement('button');
  btn.className = 'album-photo-btn';
  Object.assign(btn.style, slot.photo);
  const previewSrc = lvl.preview || `assets/preview_${idx + 1}.png`;
  btn.style.backgroundImage = `url('${previewSrc}')`;
  btn.dataset.title = lvl.name || `Уровень ${idx + 1}`;
  btn.dataset.levelIdx = idx;
  btn.addEventListener('click', () => {
    if (idx <= unlockedLevel) startLevel(idx);
  });

  const badge = document.createElement('div');
  badge.className = 'album-butterfly-count';
  Object.assign(badge.style, slot.badge);
  badge.dataset.levelIdx = idx;

  levelGrid.appendChild(btn);
  levelGrid.appendChild(badge);
});

function updateAlbumScores() {
  document.querySelectorAll('.album-photo-btn').forEach((btn) => {
    const idx = Number(btn.dataset.levelIdx);
    const isUnlocked = idx <= unlockedLevel;
    btn.style.display = isUnlocked ? 'block' : 'none';
    btn.disabled = !isUnlocked;
  });

  document.querySelectorAll('.album-butterfly-count').forEach((el) => {
    const idx = Number(el.dataset.levelIdx);
    if (idx > unlockedLevel) {
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';

    const lvl = LEVELS[idx] || {};
    const total = (lvl.butterflies || []).length;
    if (total === 0) {
      el.textContent = '—';
      return;
    }
    const pts = levelScores[idx] || 0;
    const ptsPerButterfly = lvl.butterflies[0]?.points || 100;
    const collected = Math.min(total, Math.round(pts / ptsPerButterfly));
    el.textContent = `${collected}/${total}`;
  });
}
updateAlbumScores();

document.getElementById('playBtn').addEventListener('click', () => {
  runStats = { butterfliesA: 0, butterfliesB: 0, deathsA: 0, deathsB: 0 };
  saveRunStats();
  startLevel(0);
});

document.getElementById('openLevelsBtn').addEventListener('click', () => showScreen('levels'));
document.getElementById('backToMainBtn').addEventListener('click', () => showScreen('menu'));
document.getElementById('inGameRestartBtn').addEventListener('click', () => {
  startLevel(currentLevelIndex);
});
document.getElementById('inGameMenuBtn').addEventListener('click', () => showScreen('levels'));
document.getElementById('deathRetryBtn').addEventListener('click', () => {
  startLevel(currentLevelIndex);
});
document.getElementById('deathLevelsBtn').addEventListener('click', () => showScreen('levels'));
const CLASSES = {
  heavy: {
    name: 'Тяжеловес',
    w: 44,
    h: 58,
    speed: 230,
    jumpForce: 540,
    climbUpSpeed: 125,
    wallJumpX: 320,
    wallJumpY: 500,
    rowPower: 130,
    canPushHeavy: true,
    color: '#ff8c42'
  },
  agile: {
    name: 'Ловкач',
    w: 32,
    h: 48,
    speed: 290,
    jumpForce: 630,
    climbUpSpeed: 195,
    wallJumpX: 390,
    wallJumpY: 590,
    rowPower: 85,
    canPushHeavy: false,
    color: '#4cc9f0'
  }
};

let currentLevelIndex = 0;
let worldWidth = 1800;
let worldHeight = 900;
let platforms = [];
let crates = [];
let buttons = [];
let gates = [];
let enemies = [];
let hazards = [];
let waterZones = [];
let fans = [];
let rafts = [];
let vines = [];
let winches = [];
let keyItem = null;
let door = null;
let bench = null;
let seatedA = false;
let seatedB = false;
let playerA = null;
let playerB = null;
let levelCompleted = false;
let victoryTimer = 0;
let victoryButtons = [];


const camera = { x: 0, y: 0, zoom: 1 };

function rectsIntersect(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function distanceBetween(a, b) {
  const ax = a.x + a.w / 2;
  const ay = a.y + a.h / 2;
  const bx = b.x + b.w / 2;
  const by = b.y + b.h / 2;
  return Math.hypot(ax - bx, ay - by);
}

function getSolidObstacles() {
  const activeGates = gates.filter((g) => !g.open);
  return [...platforms, ...activeGates, ...rafts];
}

function getStandingRaft(player) {
  for (const r of rafts) {
    const feetY = player.y + player.h;
    const onTop = Math.abs(feetY - r.y) <= 4;
    const overlapX = player.x + player.w > r.x + 2 && player.x < r.x + r.w - 2;
    if (onTop && overlapX) return r;
  }
  return null;
}

class Crate {
  constructor(x, y, w, h, heavy = true) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.vx = 0;
    this.vy = 0;
    this.heavy = heavy;
  }

  update(dt) {
    const safeDt = Math.min(dt, 0.02);
    const solids = getSolidObstacles();
    this.vy += 1250 * safeDt;
    if (this.vy > 600) this.vy = 600;
    this.x += this.vx * safeDt;

    for (const p of solids) {
      if (rectsIntersect(this, p)) {
        if (this.vx > 0) this.x = p.x - this.w;
        else if (this.vx < 0) this.x = p.x + p.w;
        this.vx = 0;
      }
    }

    this.y += this.vy * safeDt;
    for (const p of solids) {
      if (rectsIntersect(this, p)) {
        if (this.vy > 0) this.y = p.y - this.h;
        else if (this.vy < 0) this.y = p.y + p.h;
        this.vy = 0;
      }
    }

    this.vx = 0;
  }

  draw() {
    const img = getReadySprite('crate');
    ctx.drawImage(getReadySprite('crate'), this.x, this.y, this.w, this.h);
  }
}
class Player {
  constructor(x, y, classKey, controls) {
    const cfg = CLASSES[classKey];
    Object.assign(this, cfg);
    this.classKey = classKey;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.controls = controls;
    this.onGround = false;
    this.wallSide = 0;
    this.grabbing = false;
    this.onVine = null;
    this.vineCooldown = 0;
    this.facing = 1;
    this.rowing = false;
    this.wallJumpTimer = 0;
  }

  update(dt, otherPlayer) {
    if (this.vineCooldown > 0) this.vineCooldown -= dt;

    const left = !!keys[this.controls.left];
    const right = !!keys[this.controls.right];
    const up = !!keys[this.controls.up];
    const down = !!keys[this.controls.down];
    const grabKey = !!keys[this.controls.grab];
    const jumpJustPressed = !!justPressed[this.controls.up];
    const actJustPressed = !!justPressed[this.controls.act];

    if (actJustPressed) {
      this.handleInteraction(otherPlayer);
    }

    const moveDir = (right ? 1 : 0) - (left ? 1 : 0);
    if (moveDir !== 0) this.facing = moveDir;
    const gravity = 1250;
    const solids = getSolidObstacles();

    if (getStandingRaft(this) && down) {
      this.rowing = true;
      this.vx = 0;
      this.vy = 0;
      if (jumpJustPressed) {
        this.rowing = false;
        this.vy = -this.jumpForce;
        this.onGround = false;
      }
      return;
    } else {
      this.rowing = false;
    }

    if (!this.onVine && !this.onGround && this.vineCooldown <= 0 && (up || grabKey)) {
      for (const v of vines) {
        const tipY = v.topY + v.length;
        const tipBox = { x: v.x - 18, y: tipY - 22, w: 36, h: 36 };
        if (rectsIntersect(this, tipBox)) {
          this.onVine = v;
          this.vx = 0;
          this.vy = 0;
          this.x = v.x - this.w / 2;
          this.y = tipY - this.h * 0.4;
          break;
        }
      }
    }

    if (this.onVine) {
      this.x = this.onVine.x - this.w / 2;
      this.y = this.onVine.topY + this.onVine.length - this.h * 0.4;
      this.vx = 0;
      this.vy = 0;

      if (jumpJustPressed) {
        if (down) {
          this.vx = moveDir * 120;
          this.vy = 50;
        } else {
          const jumpDir = moveDir !== 0 ? moveDir : this.facing;
          this.vx = jumpDir * this.speed * 1.1;
          this.vy = -this.jumpForce * 0.9;
        }
        this.onVine = null;
        this.vineCooldown = 0.28;
      }
      return;
    }

    if (this.wallJumpTimer > 0) this.wallJumpTimer -= dt;

    const wantsGrab = autoGrabCheckbox.checked ? (grabKey || moveDir === this.wallSide) : grabKey;
    this.grabbing = !this.onGround && this.wallSide !== 0 && wantsGrab;

    if (!this.onGround && this.wallSide !== 0 && jumpJustPressed) {
      this.vx = -this.wallSide * this.wallJumpX * 1.15;
      this.vy = -this.wallJumpY * 1.05;
      this.facing = -this.wallSide;
      this.grabbing = false;
      this.wallSide = 0;
      this.wallJumpTimer = 0.16;
    } else if (this.grabbing) {
      if (up && !down) this.vy = -this.climbUpSpeed;
      else if (down) this.vy = 180;
      else this.vy = 0;
    } else {
      const accel = this.onGround ? 2200 : 1400;
      if (this.wallJumpTimer <= 0) {
        if (moveDir !== 0) {
          this.vx += moveDir * accel * dt;
          if (Math.abs(this.vx) > this.speed) this.vx = moveDir * this.speed;
        } else {
          const friction = this.onGround ? 2000 : 500;
          if (Math.abs(this.vx) <= friction * dt) this.vx = 0;
          else this.vx -= Math.sign(this.vx) * friction * dt;
        }
      }

      if (jumpJustPressed && this.onGround) {
        this.vy = -this.jumpForce;
        this.onGround = false;
      }

      this.vy += gravity * dt;
      if (this.vy > 850) this.vy = 850;
    }

    for (const f of fans) {
      if (f.active && rectsIntersect(this, f)) {
        this.vx += (f.forceX || 0) * dt;
        this.vy += (f.forceY || 0) * dt;
        if (f.maxVy && this.vy < f.maxVy) this.vy = f.maxVy;
        this.onGround = false;
      }
    }

    this.x += this.vx * dt;
    this.wallSide = 0;

    for (const c of crates) {
      if (rectsIntersect(this, c)) {
        if (!c.heavy || this.canPushHeavy) {
          if (this.vx > 0) {
            c.x = this.x + this.w;
            c.vx = this.vx * 0.7;
          } else if (this.vx < 0) {
            c.x = this.x - c.w;
            c.vx = this.vx * 0.7;
          }
        } else {
          if (this.vx > 0) {
            this.x = c.x - this.w;
            this.wallSide = 1;
          } else if (this.vx < 0) {
            this.x = c.x + c.w;
            this.wallSide = -1;
          }
          this.vx = 0;
        }
      }
    }

    for (const p of solids) {
      if (rectsIntersect(this, p)) {
        if (this.vx > 0) {
          this.x = p.x - this.w;
          if (p.climbable) this.wallSide = 1;
        } else if (this.vx < 0) {
          this.x = p.x + p.w;
          if (p.climbable) this.wallSide = -1;
        }
        this.vx = 0;
      }
    }

    if (this.wallSide === 0) {
      for (const p of platforms) {
        if (!p.climbable) continue;
        const verticalOverlap = this.y + this.h > p.y + 4 && this.y < p.y + p.h - 4;
        if (!verticalOverlap) continue;
        if (Math.abs((this.x + this.w) - p.x) <= 2) this.wallSide = 1;
        if (Math.abs(this.x - (p.x + p.w)) <= 2) this.wallSide = -1;
      }
    }

    this.y += this.vy * dt;
    this.onGround = false;

    for (const c of crates) {
      if (rectsIntersect(this, c)) {
        if (this.vy > 0) {
          this.y = c.y - this.h;
          this.onGround = true;
        } else if (this.vy < 0) {
          this.y = c.y + c.h;
        }
        this.vy = 0;
      }
    }

    for (const p of solids) {
      if (rectsIntersect(this, p)) {
        if (this.vy > 0) {
          this.y = p.y - this.h;
          this.onGround = true;
        } else if (this.vy < 0) {
          this.y = p.y + p.h;
        }
        this.vy = 0;
      }
    }
  }

  handleInteraction(otherPlayer) {
    for (const w of winches) {
      if (distanceBetween(this, w) < 46) {
        const vine = vines.find((v) => v.id === w.vineId);
        if (vine) {
          vine.extended = !vine.extended;
          return;
        }
      }
    }

    if (bench && distanceBetween(this, bench) < 110) {
      if (this === playerA) seatedA = true;
      if (this === playerB) seatedB = true;
      this.vx = 0;
      this.vy = 0;
      return;
    }

    if (!keyItem) return;

    if (keyItem.holder === this) {
      if (door && !door.open && distanceBetween(this, door) < 55) {
        door.open = true;
        keyItem.used = true;
        keyItem.holder = null;
        return;
      }
      if (distanceBetween(this, otherPlayer) < 55) {
        keyItem.holder = otherPlayer;
        return;
      }
      keyItem.holder = null;
      keyItem.x = this.x + this.w / 2 - keyItem.w / 2;
      keyItem.y = this.y + this.h - keyItem.h;
      keyItem.vy = -120;
    } else if (!keyItem.holder && !keyItem.used) {
      if (distanceBetween(this, keyItem) < 48) {
        keyItem.holder = this;
      }
    }
  }

  draw() {
    const prefix = this.classKey;
    const frame = Math.floor(performance.now() / 160) % 2 + 1;
    const isSeated = (this === playerA && seatedA) || (this === playerB && seatedB);
    let img = null;

    if (this.rowing || isSeated) {
      img = getReadySprite(prefix + '_row', prefix + '_idle');
    } else if (this.grabbing || this.onVine) {
      const movingVert = Math.abs(this.vy) > 5;
      const climbKey = movingVert ? prefix + '_climb' + frame : prefix + '_climb1';
      img = getReadySprite(climbKey, prefix + '_climb1', prefix + '_idle');
    } else if (!this.onGround) {
      img = getReadySprite(prefix + '_jump', prefix + '_idle');
    } else if (Math.abs(this.vx) > 15) {
      img = getReadySprite(prefix + '_run' + frame, prefix + '_run1', prefix + '_idle');
    } else {
      img = getReadySprite(prefix + '_idle');
    }

    drawFlippedSprite(img, this.x, this.y, this.w, this.h, this.facing);
  }
}
function updateButterflies() {
  const time = performance.now() / 300;
  for (const b of butterflies) {
    if (b.collected) continue;
    b.y = b.static ? b.baseY : b.baseY + Math.sin(time + b.phase) * 8;

    if (rectsIntersect(playerA, b)) {
      b.collected = true;
      levelScore += b.points;
      levelButterfliesA++;
    } else if (rectsIntersect(playerB, b)) {
      b.collected = true;
      levelScore += b.points;
      levelButterfliesB++;
    }
  }
}


function drawButterflies() {
  const flap = Math.sin(performance.now() / 80);
  for (const b of butterflies) {
    if (b.collected) continue;

    const frame = Math.floor(performance.now() / 120) % 3 + 1;
    const img = getReadySprite('butterfly' + frame, 'butterfly1');
    if (img) {
      ctx.drawImage(img, b.x, b.y, b.w, b.h);
      continue;
    }

    const cx = b.x + b.w / 2;
    const cy = b.y + b.h / 2;
    const wingW = 11 * Math.abs(flap) + 3;

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(cx - wingW / 2, cy - 3, wingW, 7, -0.3, 0, Math.PI * 2);
    ctx.ellipse(cx + wingW / 2, cy - 3, wingW, 7, 0.3, 0, Math.PI * 2);
    ctx.ellipse(cx - wingW / 2.2, cy + 5, wingW * 0.7, 5, 0.3, 0, Math.PI * 2);
    ctx.ellipse(cx + wingW / 2.2, cy + 5, wingW * 0.7, 5, -0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(cx - 1.5, cy - 7, 3, 14);
  }
}

function initLevel(index = 0) {
  levelButterfliesA = 0;
  levelButterfliesB = 0;
  currentLevelIndex = index;
  levelCompleted = false;
  victoryTimer = 0;
  victoryButtons = [];
  peekBottom = false;

  const data = LEVELS[index];
  worldWidth = data.width;
  worldHeight = data.height;
  canvas.style.background = data.bg;

  platforms = data.platforms.map((p) => ({ ...p }));
  crates = data.crates.map((c) => new Crate(c.x, c.y, c.w, c.h, c.heavy));
  buttons = (data.buttons || []).map((b) => ({ ...b, pressed: false }));
  gates = (data.gates || []).map((g) => ({ ...g, open: !!g.invert }));
  enemies = (data.enemies || []).map((e) => ({ ...e, dir: 1 }));
  hazards = data.hazards.map((h) => ({ ...h }));
  waterZones = (data.water || []).map((w) => ({ ...w }));
  fans = (data.fans || []).map((f) => ({ ...f, active: f.active !== false }));
  rafts = (data.rafts || []).map((r) => ({ ...r, vx: 0 }));
  vines = data.vines.map((v) => ({ ...v }));
  winches = data.winches.map((w) => ({ ...w }));

  bench = data.bench ? { ...data.bench } : null;
  seatedA = false;
  seatedB = false;
  door = data.door ? { ...data.door, open: false } : null;

  keyItem = data.key
    ? {
        x: data.key.x,
        y: data.key.y,
        w: 22,
        h: 14,
        vy: 0,
        holder: null,
        used: false
      }
    : null;

  levelScore = 0;
  butterflies = (data.butterflies || []).map((b, i) => ({
    x: b.x,
    y: b.y,
    baseY: b.y,
    w: 28,
    h: 24,
    points: b.points || 100,
    phase: i * 1.5,
    static: !!b.static,
    collected: false
  }));

  playerA = new Player(data.spawnA.x, data.spawnA.y, 'heavy', {
    up: 'KeyW',
    down: 'KeyS',
    left: 'KeyA',
    right: 'KeyD',
    grab: 'ShiftLeft',
    act: 'KeyE'
  });

  playerB = new Player(data.spawnB.x, data.spawnB.y, 'agile', {
    up: 'ArrowUp',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    right: 'ArrowRight',
    grab: 'ShiftRight',
    act: 'Quote'
  });

  updateCamera(1);
}
function updateRaft(dt) {
  for (const r of rafts) {
    const aOnRaft = getStandingRaft(playerA) === r;
    const bOnRaft = getStandingRaft(playerB) === r;

    let rowForce = 0;
    if (aOnRaft && playerA.rowing) {
      const dirA = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
      rowForce += dirA * playerA.rowPower * 1.4;
    }
    if (bOnRaft && playerB.rowing) {
      const dirB = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
      rowForce += dirB * playerB.rowPower * 1.4;
    }

    const prevX = r.x;
    r.vx += (rowForce - r.vx * 2.2) * dt * 4;
    r.x += r.vx * dt;

    if (r.x < r.minX) {
      r.x = r.minX;
      r.vx = 0;
    } else if (r.x > r.maxX) {
      r.x = r.maxX;
      r.vx = 0;
    }

    const dx = r.x - prevX;
    if (aOnRaft) playerA.x += dx;
    if (bOnRaft) playerB.x += dx;
  }
}

function updateCamera(dt) {
  const lerp = Math.min(1, dt * 6);

  if (currentLevelIndex === 5) {
    const minZoom = canvas.width / worldWidth;

    if (bench && seatedA && seatedB) {
      const targetZoom = Math.max(minZoom, Math.min(1.65, Math.max(1.25, canvas.width / 1150)));
      camera.zoom += (targetZoom - camera.zoom) * lerp;
      const viewW = canvas.width / camera.zoom;
      const viewH = canvas.height / camera.zoom;
      const focusX = bench.x + bench.w / 2;
      const focusY = bench.y + bench.h / 2 - viewH * 0.24;
      const targetX = Math.max(0, Math.min(worldWidth - viewW, focusX - viewW / 2));
      const targetY = Math.max(0, Math.min(worldHeight - viewH, focusY - viewH / 2));

      camera.x += (targetX - camera.x) * lerp;
      camera.y += (targetY - camera.y) * lerp;
      return;
    }

    const focusY = peekBottom ? worldHeight - 420 : Math.min(playerA.y, playerB.y) - 180;
    const focusX = peekBottom ? worldWidth / 2 : (playerA.x + playerB.x) / 2;

    const targetZoom = peekBottom
      ? Math.max(minZoom, Math.min(canvas.width / worldWidth, canvas.height / 1100))
      : Math.max(
          minZoom,
          Math.min(
            1,
            canvas.width / (Math.abs(playerA.x - playerB.x) + 520),
            canvas.height / (Math.abs(playerA.y - playerB.y) + 460)
          )
        );

    camera.zoom += (targetZoom - camera.zoom) * lerp;
    const viewW = canvas.width / camera.zoom;
    const viewH = canvas.height / camera.zoom;
    const targetX = Math.max(0, Math.min(worldWidth - viewW, focusX - viewW / 2));
    const targetY = Math.max(0, Math.min(worldHeight - viewH, focusY - viewH / 2));

    camera.x += (targetX - camera.x) * lerp;
    camera.y += (targetY - camera.y) * lerp;
    return;
  }


  const midX = (playerA.x + playerA.w / 2 + playerB.x + playerB.w / 2) / 2;
  const midY = (playerA.y + playerA.h / 2 + playerB.y + playerB.h / 2) / 2;

  const distX = Math.abs(playerA.x - playerB.x) + 380;
  const distY = Math.abs(playerA.y - playerB.y) + 280;

  const zoomX = canvas.width / distX;
  const zoomY = canvas.height / distY;
  const minZoom = Math.max(canvas.width / worldWidth, canvas.height / worldHeight);
  const targetZoom = Math.max(minZoom, Math.min(1.1, Math.min(zoomX, zoomY)));

  camera.zoom += (targetZoom - camera.zoom) * lerp;

  const viewW = canvas.width / camera.zoom;
  const viewH = canvas.height / camera.zoom;

  const targetX = Math.max(0, Math.min(worldWidth - viewW, midX - viewW / 2));
  const targetY = Math.max(0, Math.min(worldHeight - viewH, midY - viewH / 2));

  camera.x += (targetX - camera.x) * lerp;
  camera.y += (targetY - camera.y) * lerp;
}

// Где кнопка нарисована на экране. Эта же область и нажимается.
function getButtonRect(b, img = getReadySprite(`${b.sprite || 'button'}_up`, 'button_up')) {
  // Нет картинки: берём размеры из levels.js
  if (!img) return { x: b.x, y: b.y, w: b.w, h: b.h };

  // Есть картинка: высота не больше 20, пропорции сохраняются
  const ratio = img.width / img.height;
  const h = Math.min(Math.round(b.w / ratio), 20);
  const w = Math.round(h * ratio);
  return { x: b.x + (b.w - w) / 2, y: b.y + b.h - h, w, h };
}

function updateButtonsAndGates() {
  for (const b of buttons) {
    const triggerArea = getButtonRect(b);
    const pressedByPlayer =
      rectsIntersect(playerA, triggerArea) || rectsIntersect(playerB, triggerArea);
    const pressedByCrate = crates.some((c) => rectsIntersect(c, triggerArea));
    b.pressed = b.crateOnly ? pressedByCrate : (pressedByPlayer || pressedByCrate);
  }

  for (const g of gates) {
    const linked = buttons.filter((b) => b.id === g.id);
    if (linked.length === 0) continue;
    const pressed = linked.some((b) => b.pressed);
    g.open = g.invert ? !pressed : pressed;
  }

  for (const f of fans) {
    const linked = buttons.filter((b) => b.id === f.id);
    if (linked.length === 0) continue;
    const pressed = linked.some((b) => b.pressed);
    const invert = linked.some((b) => b.invert);
    f.active = invert ? !pressed : pressed;
  }
}


function updateEnemies(dt) {
  for (const e of enemies) {
    if (e.orbit) {
      e.angle = (e.angle || 0) + e.speed * dt;
      const prevX = e.x;
      e.x = e.cx + Math.cos(e.angle) * e.rx - e.w / 2;
      e.y = e.cy + Math.sin(e.angle) * e.ry - e.h / 2;
      e.dir = e.x >= prevX ? 1 : -1;
      continue;
    }
    e.x += e.speed * e.dir * dt;
    if (e.x <= e.minX) {
      e.x = e.minX;
      e.dir = 1;
    } else if (e.x + e.w >= e.maxX) {
      e.x = e.maxX - e.w;
      e.dir = -1;
    }
  }
}

function updateVines(dt) {
  for (const v of vines) {
    const target = v.extended ? v.maxLen : v.minLen;
    if (Math.abs(v.length - target) > 1) {
      const sign = Math.sign(target - v.length);
      v.length += sign * 190 * dt;
    } else {
      v.length = target;
    }
  }
}

function updateKey(dt) {
  if (!keyItem || keyItem.used) return;

  if (keyItem.holder) {
    keyItem.x = keyItem.holder.x + keyItem.holder.w / 2 - keyItem.w / 2;
    keyItem.y = keyItem.holder.y - 18;
    keyItem.vy = 0;
  } else {
    keyItem.vy += 1000 * dt;
    keyItem.y += keyItem.vy * dt;

    for (const p of getSolidObstacles()) {
      if (rectsIntersect(keyItem, p) && keyItem.vy > 0) {
        keyItem.y = p.y - keyItem.h;
        keyItem.vy = 0;
      }
    }
  }
}
function drawWaterAndRaft() {
  for (const w of waterZones) {
    ctx.fillStyle = 'rgba(0, 150, 199, 0.55)';
    ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.fillStyle = '#48cae4';
    ctx.fillRect(w.x, w.y, w.w, 5);
  }

  for (const r of rafts) {
    ctx.drawImage(getReadySprite('raft'), r.x, r.y, r.w, r.h);
  }
}

function drawButtonsAndGates() {
  for (const b of buttons) {
    const base = b.sprite || 'button';
    const img = b.pressed
      ? getReadySprite(`${base}_down`, 'button_down', `${base}_up`, 'button_up')
      : getReadySprite(`${base}_up`, 'button_up');

    if (img) {
     const r = getButtonRect(b, img);
     ctx.drawImage(img, r.x, r.y, r.w, r.h);
     continue;
   }

    ctx.fillStyle = b.color;
    const h = b.pressed ? 3 : b.h;
    ctx.fillRect(b.x, b.y + (b.h - h), b.w, h);
  }



  for (const g of gates) {
    if (g.open) {
      ctx.strokeStyle = g.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(g.x, g.y, g.w, g.h);
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = g.color;
      ctx.fillRect(g.x, g.y, g.w, g.h);
    }
  }
}

function drawEnemies() {
  const frame = Math.floor(performance.now() / 180) % 2 + 1;
  const lvlNum = currentLevelIndex + 1;
  for (const e of enemies) {
    const isFlying = e.orbit || e.flying;
    const kind = isFlying ? 'flyer' : 'crawler';
    const base = e.sprite || `lvl${lvlNum}_${kind}`;
    const img = getReadySprite(
      `${base}${frame}`,
      `${base}1`,
      `${kind}${frame}`,
      `${kind}1`,
      `enemy${frame}`,
      'enemy1'
    );
    drawFlippedSprite(img, e.x, e.y, e.w, e.h, e.dir);
  }
}

function drawVinesAndWinches() {
  for (const v of vines) {
    ctx.strokeStyle = '#52b788';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(v.x, v.topY);
    ctx.lineTo(v.x, v.topY + v.length);
    ctx.stroke();

    ctx.fillStyle = '#74c69d';
    for (let y = v.topY + 24; y < v.topY + v.length - 10; y += 36) {
      ctx.beginPath();
      ctx.ellipse(v.x + 6, y, 6, 3, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#06d6a0';
    ctx.beginPath();
    ctx.arc(v.x, v.topY + v.length, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const w of winches) {
    const vine = vines.find((v) => v.id === w.vineId);
    const active = !!(vine && vine.extended);
    const base = w.sprite || 'winch';
    const img = active
      ? getReadySprite(`${base}_on`, 'winch_on', `${base}_off`, 'winch_off')
      : getReadySprite(`${base}_off`, 'winch_off');

    if (img) {
      ctx.drawImage(img, w.x, w.y, w.w, w.h);
      continue;
    }

    ctx.fillStyle = w.color || '#6c757d';
    ctx.fillRect(w.x, w.y, w.w, w.h);
    ctx.fillStyle = active ? '#52b788' : '#ffd166';
    ctx.fillRect(w.x + 6, w.y + 8, w.w - 12, 8);
  }
}
function drawHazards() {
  for (const h of hazards) {
    const tex = h.sprite ? getReadySprite(h.sprite) : null;
    if (tex && tex.width > 0) {
      const drawH = tex.height;
      const drawY = h.y + h.h - drawH;
      const tileW = tex.width;
      for (let tx = h.x; tx < h.x + h.w; tx += tileW) {
        const drawW = Math.min(tileW, h.x + h.w - tx);
        ctx.drawImage(tex, 0, 0, drawW, tex.height, tx, drawY, drawW, drawH);
      }
      continue;
    }

    ctx.fillStyle = '#e63946';
    ctx.fillRect(h.x, h.y + 6, h.w, h.h - 6);
    for (let sx = h.x; sx < h.x + h.w; sx += 14) {
      ctx.beginPath();
      ctx.moveTo(sx, h.y + 6);
      ctx.lineTo(sx + 7, h.y - 4);
      ctx.lineTo(sx + 14, h.y + 6);
      ctx.fill();
    }
  }
}

function drawKey() {
  if (!keyItem || keyItem.used) return;
  const img = getReadySprite('key');
  if (img) {
    ctx.drawImage(img, keyItem.x, keyItem.y, keyItem.w, keyItem.h);
    return;
  }
  ctx.save();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(keyItem.x + 6, keyItem.y + 7, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(keyItem.x + 10, keyItem.y + 5, 12, 4);
  ctx.fillRect(keyItem.x + 17, keyItem.y + 9, 3, 4);
  ctx.restore();
}

function drawDoor() {
  if (!door) return;
  const lvlNum = currentLevelIndex + 1;
  const state = door.open ? 'door_open' : 'door_closed';
  const img = getReadySprite(`lvl${lvlNum}_${state}`, state);
  if (img) {
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (srcW > 0 && srcH > 0) {
      const drawH = Math.max(door.h, 76);
      const drawW = Math.round(drawH * (srcW / srcH));
      const drawX = door.x + (door.w - drawW) / 2;
      const drawY = door.y + door.h - drawH;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      return;
    }
  }
  ctx.fillStyle = door.open ? '#06d6a0' : '#3d405b';
  ctx.beginPath();
  ctx.roundRect(door.x, door.y, door.w, door.h, [18, 18, 0, 0]);
  ctx.fill();

  ctx.strokeStyle = door.open ? '#9ef01a' : '#8d99ae';
  ctx.lineWidth = 3;
  ctx.stroke();

  if (!door.open) {
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(door.x + door.w / 2, door.y + 32, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBench() {
  if (!bench) return;
  const img = getReadySprite('bench');
  if (img) {
    ctx.drawImage(img, bench.x, bench.y, bench.w, bench.h);
    return;
  }
  ctx.fillStyle = '#7f4f24';
  ctx.fillRect(bench.x, bench.y, bench.w, 26);
  ctx.fillRect(bench.x + 12, bench.y + 32, bench.w - 24, 14);
  ctx.fillStyle = '#4a2c11';
  ctx.fillRect(bench.x + 28, bench.y + 46, 16, bench.h - 46);
  ctx.fillRect(bench.x + bench.w - 44, bench.y + 46, 16, bench.h - 46);
}

function drawFans() {
  const time = performance.now() / 150;
  for (const f of fans) {
    const isHorizontal = Math.abs(f.forceX || 0) > Math.abs(f.forceY || 0);
    const blowsRight = (f.forceX || 0) > 0;

    ctx.fillStyle = f.active ? (currentLevelIndex === 3 ? '#06d6a0' : '#4cc9f0') : '#4a5568';
    if (isHorizontal) {
      const boxX = blowsRight ? f.x : f.x + f.w - 14;
      ctx.fillRect(boxX, f.y + 10, 14, f.h - 20);
    } else {
      ctx.fillRect(f.x + 10, f.y + f.h - 14, f.w - 20, 14);
    }

    if (!f.active) continue;

    ctx.fillStyle = currentLevelIndex === 3 ? 'rgba(6, 214, 160, 0.14)' : 'rgba(76, 201, 240, 0.14)';
    ctx.fillRect(f.x, f.y, f.w, f.h);

    ctx.strokeStyle = currentLevelIndex === 3 ? 'rgba(110, 231, 183, 0.55)' : 'rgba(144, 224, 239, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (isHorizontal) {
      for (let y = f.y + 20; y < f.y + f.h - 10; y += 28) {
        const offset = (time * 55 + y) % f.w;
        if (blowsRight) {
          const xPos = f.x + offset;
          ctx.moveTo(xPos, y);
          ctx.lineTo(Math.min(f.x + f.w, xPos + 55), y);
        } else {
          const xPos = f.x + f.w - offset;
          ctx.moveTo(xPos, y);
          ctx.lineTo(Math.max(f.x, xPos - 55), y);
        }
      }
    } else {
      for (let x = f.x + 25; x < f.x + f.w - 15; x += 35) {
        const offset = (time * 40 + x) % f.h;
        const yPos = f.y + f.h - offset;
        ctx.moveTo(x, yPos);
        ctx.lineTo(x, Math.max(f.y, yPos - 40));
      }
    }
    ctx.stroke();
  }
}
initLevel(0);
let lastTime = performance.now();

function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (gameState === 'playing') {
    if (!levelCompleted) {
      updateVines(dt);
      updateEnemies(dt);
      updateRaft(dt);
      playerA.update(dt, playerB);
      playerB.update(dt, playerA);
      for (const c of crates) c.update(dt);
      updateButtonsAndGates();
      updateKey(dt);
      updateButterflies();
    }
    updateCamera(dt);

    if (levelCompleted) {
      victoryTimer += dt;
    }

    updateCamera(dt);

    if (levelCompleted) {
      victoryTimer += dt;
    }

    const deadA =
      hazards.some((h) => rectsIntersect(playerA, h)) ||
      enemies.some((e) => rectsIntersect(playerA, e)) ||
      waterZones.some((w) => rectsIntersect(playerA, w)) ||
      playerA.y > worldHeight ||
      (currentLevelIndex === 5 && playerA.y < 150);

    const deadB =
      hazards.some((h) => rectsIntersect(playerB, h)) ||
      enemies.some((e) => rectsIntersect(playerB, e)) ||
      waterZones.some((w) => rectsIntersect(playerB, w)) ||
      playerB.y > worldHeight ||
      (currentLevelIndex === 5 && playerB.y < 150);

    if (deadA || deadB) {
      if (deadA) runStats.deathsA++;
      if (deadB) runStats.deathsB++;
      saveRunStats();
      showScreen('dead');
    }


    const hitHazard = hazards.some((h) => rectsIntersect(playerA, h) || rectsIntersect(playerB, h));
    const hitEnemy = enemies.some((e) => rectsIntersect(playerA, e) || rectsIntersect(playerB, e));
    const fellInWater = waterZones.some((w) => rectsIntersect(playerA, w) || rectsIntersect(playerB, w));
    const fellInPit =
      playerA.y > worldHeight ||
      playerB.y > worldHeight ||
      (currentLevelIndex === 5 && (playerA.y < 150 || playerB.y < 150));

    if (hitHazard || hitEnemy || fellInWater || fellInPit) {
      showScreen('dead');
    }

    if (bench) {
      if (seatedA) {
        playerA.x = bench.x + 65;
        playerA.y = bench.y + 32 - playerA.h;
        playerA.facing = 1;
      }
      if (seatedB) {
        playerB.x = bench.x + bench.w - 65 - playerB.w;
        playerB.y = bench.y + 32 - playerB.h;
        playerB.facing = -1;
      }

      if (seatedA && seatedB && !levelCompleted) {
        saveScore();
        levelCompleted = true;
      }
    } else if (door && door.open && rectsIntersect(playerA, door) && rectsIntersect(playerB, door)) {
      saveScore();
      unlockNextLevel(currentLevelIndex);
      updateAlbumScores();

      if (currentLevelIndex + 1 < LEVELS.length) {
        initLevel(currentLevelIndex + 1);
      } else {
        levelCompleted = true;
        showScreen('completed');
      }
    }
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.scale(camera.zoom, camera.zoom);
  ctx.translate(-camera.x, -camera.y);

  const skyImg = getReadySprite(`bg_${currentLevelIndex}_sky`);
  const farImg = getReadySprite(`bg_${currentLevelIndex}_far`);
  const midImg = getReadySprite(`bg_${currentLevelIndex}_mid`);

  if (skyImg || farImg || midImg) {
    if (skyImg) {
      ctx.drawImage(skyImg, camera.x * 0.9, camera.y * 0.9, worldWidth, worldHeight);
    }

    if (farImg) {
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.drawImage(farImg, camera.x * 0.65 - 40, camera.y * 0.65 - 20, worldWidth + 80, worldHeight + 40);
      ctx.restore();
    }

    const levelHaze = [
      ['rgba(186, 218, 255, 0.18)', 'rgba(219, 234, 254, 0.05)'],
      ['rgba(34, 84, 61, 0.28)',    'rgba(16, 42, 31, 0.10)'],
      ['rgba(14, 116, 144, 0.26)',  'rgba(8, 51, 68, 0.12)'],
      ['rgba(148, 163, 184, 0.22)', 'rgba(51, 65, 85, 0.08)'],
      ['rgba(67, 56, 202, 0.22)',   'rgba(15, 23, 42, 0.14)'],
      ['rgba(56, 189, 248, 0.18)',  'rgba(15, 23, 42, 0.12)']
    ];
    const [topColor, bottomColor] = levelHaze[currentLevelIndex] || levelHaze[0];
    const haze = ctx.createLinearGradient(0, worldHeight * 0.2, 0, worldHeight);
    haze.addColorStop(0, topColor);
    haze.addColorStop(1, bottomColor);
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, worldWidth, worldHeight);

    if (midImg) {
      ctx.drawImage(midImg, camera.x * 0.3 - 30, camera.y * 0.3 - 15, worldWidth + 60, worldHeight + 30);
    }
  } else {
    const bgImg = getReadySprite('bg_' + currentLevelIndex);
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, worldWidth, worldHeight);
    }
  }

  for (const p of platforms) {
    const tex = p.sprite ? getReadySprite(p.sprite) : null;
    const ready = !!(tex && tex.complete && tex.naturalWidth > 0);
    const isWall = p.climbable || p.h > p.w || (p.sprite && (p.sprite.includes('wall') || p.sprite.includes('climb')));
    const isFloor = p.sprite && p.sprite.includes('floor');

    if (ready) {
      if (isFloor) {
        if (tex.naturalWidth === p.w && tex.naturalHeight === p.h) {
          ctx.drawImage(tex, p.x, p.y, p.w, p.h);
        } else {
          const tileW = tex.naturalWidth;
          for (let tx = p.x; tx < p.x + p.w; tx += tileW) {
            const drawW = Math.min(tileW, p.x + p.w - tx);
            ctx.drawImage(tex, 0, 0, drawW, tex.naturalHeight, tx, p.y, drawW, p.h);
          }
        }
        continue;
      }

      if (isWall) {
        ctx.drawImage(tex, p.x, p.y, p.w, p.h);
        continue;
      }

      const topPadding = p.sprite && p.sprite.includes('plat') ? 7 : 0;
      ctx.drawImage(tex, p.x, p.y - topPadding, p.w, p.h + topPadding);
      continue;
    }

    if (p.climbable) {
      ctx.fillStyle = '#c1121f';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = '#ff4d6d';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
    } else {
      const levelColors = ['#2d3446', '#283d32', '#23394d', '#332940', '#262b38', '#1f2636'];
      ctx.fillStyle = levelColors[currentLevelIndex] || '#2d3446';
      ctx.fillRect(p.x, p.y, p.w, p.h);
    }
  }


  drawVinesAndWinches();
  drawButtonsAndGates();
  drawHazards();
  drawDoor();
  for (const c of crates) c.draw();
  drawEnemies();
  drawFans();
  drawBench();
  playerA.draw();
  playerB.draw();
  drawWaterAndRaft();
  drawKey();
  drawButterflies();

  if (bench && !levelCompleted) {
    ctx.save();
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    if (!seatedA && distanceBetween(playerA, bench) < 110) {
      ctx.fillText('[E] Сесть на лавочку', bench.x + bench.w / 2, bench.y - 12);
    } else if (!seatedB && distanceBetween(playerB, bench) < 110) {
      ctx.fillText("['] Сесть на лавочку", bench.x + bench.w / 2, bench.y - 12);
    }
    ctx.restore();
  }

  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.textAlign = 'center';

  for (const w of winches) {
    if (distanceBetween(playerA, w) < 46) {
      ctx.fillText('[E] Лебёдка', w.x + w.w / 2, w.y - 8);
    } else if (distanceBetween(playerB, w) < 46) {
      ctx.fillText("['] Лебёдка", w.x + w.w / 2, w.y - 8);
    }
  }

  if (keyItem) {
    if (!keyItem.holder && !keyItem.used) {
      if (distanceBetween(playerA, keyItem) < 48) {
        ctx.fillText('[E] Взять ключ', keyItem.x + 11, keyItem.y - 10);
      }
      if (distanceBetween(playerB, keyItem) < 48) {
        ctx.fillText("['] Взять ключ", keyItem.x + 11, keyItem.y - 10);
      }
    } else if (
      keyItem.holder &&
      door &&
      !door.open &&
      distanceBetween(keyItem.holder, door) < 55
    ) {
      const btn = keyItem.holder === playerA ? 'E' : "'";
      ctx.fillText('[' + btn + '] Открыть дверь', door.x + door.w / 2, door.y - 10);
    }
  }

  ctx.restore();

  const fgFrame = getReadySprite('fg_' + currentLevelIndex);
  if (fgFrame) {
    const scale = Math.max(canvas.width / fgFrame.width, canvas.height / fgFrame.height);
    const drawW = fgFrame.width * scale;
    const drawH = fgFrame.height * scale;
    const drawX = (canvas.width - drawW) / 2;
    ctx.drawImage(fgFrame, drawX, 0, drawW, drawH);
  }

  if (currentLevelIndex === 5 && gameState === 'playing' && !levelCompleted) {
    ctx.save();
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.textAlign = 'left';
    ctx.fillText(
      peekBottom ? '[V] Вернуться к игрокам' : '[V] Осмотреть низ',
      18,
      canvas.height - 18
    );
    ctx.restore();
  }


  if (levelCompleted) {
    const totalScore = Object.values(levelScores).reduce((sum, n) => sum + n, 0);
    const cx = canvas.width / 2;
    const panelH = Math.min(canvas.height * 0.56, 370);

    // Полупрозрачная градиентная плашка только сверху — лавочка снизу полностью видна
    const topShade = ctx.createLinearGradient(0, 0, 0, panelH + 40);
    topShade.addColorStop(0, 'rgba(15, 23, 42, 0.88)');
    topShade.addColorStop(0.82, 'rgba(15, 23, 42, 0.72)');
    topShade.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = topShade;
    ctx.fillRect(0, 0, canvas.width, panelH + 40);

    ctx.textAlign = 'center';

    const totalButterflies = runStats.butterfliesA + runStats.butterfliesB;
    const totalDeaths = runStats.deathsA + runStats.deathsB;

    const lines = [
      {
        delay: 0.5,
        text: 'Игра пройдена!',
        color: '#06d6a0',
        font: 'bold 34px system-ui, sans-serif',
        y: 62
      },
      {
        delay: 1.2,
        text: `Кошка: бабочек 🦋 ${runStats.butterfliesA} · смертей 💀 ${runStats.deathsA}`,
        color: '#ff8c42',
        font: 'bold 19px system-ui, sans-serif',
        y: 112
      },
      {
        delay: 1.9,
        text: `Заяц: бабочек 🦋 ${runStats.butterfliesB} · смертей 💀 ${runStats.deathsB}`,
        color: '#4cc9f0',
        font: 'bold 19px system-ui, sans-serif',
        y: 148
      },
      {
        delay: 2.6,
        text: `Итого за игру: 🦋 ${totalButterflies} · смертей 💀 ${totalDeaths}`,
        color: '#ffd166',
        font: 'bold 20px system-ui, sans-serif',
        y: 192
      }
    ];


    for (const line of lines) {
      if (victoryTimer < line.delay) continue;
      const alpha = Math.min(1, (victoryTimer - line.delay) / 0.45);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = line.color;
      ctx.font = line.font;
      ctx.fillText(line.text, cx, line.y);
      ctx.restore();
    }

    // Рабочие кнопки появляются после всех строк (через 3.2 с)
    victoryButtons = [];
    if (victoryTimer >= 3.2) {
      const btnAlpha = Math.min(1, (victoryTimer - 3.2) / 0.4);
      const btnW = 190;
      const btnH = 44;
      const gap = 18;
      const btnY = 228;

      const btnRestart = {
        x: cx - btnW - gap / 2,
        y: btnY,
        w: btnW,
        h: btnH,
        label: '↻ Заново (R)',
        bg: '#06d6a0',
        fg: '#0f172a',
        onClick: () => startLevel(currentLevelIndex)
      };
      const btnMenu = {
        x: cx + gap / 2,
        y: btnY,
        w: btnW,
        h: btnH,
        label: '≡ В меню',
        bg: '#334155',
        fg: '#f8fafc',
        onClick: () => showScreen('menu')
      };
      victoryButtons = [btnRestart, btnMenu];

      ctx.save();
      ctx.globalAlpha = btnAlpha;
      ctx.font = 'bold 16px system-ui, sans-serif';
      for (const b of victoryButtons) {
        ctx.fillStyle = b.bg;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 10);
        ctx.fill();

        ctx.fillStyle = b.fg;
        ctx.fillText(b.label, b.x + b.w / 2, b.y + 28);
      }
      ctx.restore();
    }
  }

  for (const code in justPressed) {
    delete justPressed[code];
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
