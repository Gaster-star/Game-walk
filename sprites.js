const SPRITES = {};

function makeTestSprite(w, h, drawFn) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  c.loaded = true;
  return c;
}

function drawCreature(ctx, w, h, bodyColor, eyeColor, state, heavy) {
  ctx.fillStyle = bodyColor;
  const bounce = state === 'run2' ? -3 : (state === 'climb2' ? -2 : 0);

  // Хвост (в стиле слизнекота из Rain World)
  ctx.beginPath();
  ctx.moveTo(6, h - 10 + bounce);
  ctx.quadraticCurveTo(0, h - 4, 2, h - 18 + bounce);
  ctx.lineTo(12, h - 14 + bounce);
  ctx.fill();

  // Тело и голова
  ctx.beginPath();
  ctx.roundRect(6, 10 + bounce, w - 10, h - 18, heavy ? 8 : 10);
  ctx.fill();

  // Ушки
  ctx.fillRect(10, 2 + bounce, 4, 10);
  ctx.fillRect(w - 12, 2 + bounce, 4, 10);

  // Глаза (смотрят вправо)
  ctx.fillStyle = eyeColor;
  ctx.fillRect(w - 11, 15 + bounce, 4, 4);
  ctx.fillRect(w - 6, 15 + bounce, 3, 4);

  // Лапки / весло по состоянию
  ctx.fillStyle = bodyColor;
  if (state === 'run1') {
    ctx.fillRect(8, h - 8, 5, 8);
    ctx.fillRect(w - 10, h - 5, 5, 5);
  } else if (state === 'run2') {
    ctx.fillRect(11, h - 5, 5, 5);
    ctx.fillRect(w - 13, h - 8, 5, 8);
  } else if (state === 'jump') {
    ctx.fillRect(6, h - 10, 6, 6);
    ctx.fillRect(w - 10, h - 12, 6, 6);
  } else if (state === 'climb1' || state === 'climb2') {
    const shift = state === 'climb1' ? 0 : 6;
    ctx.fillRect(w - 5, 12 + shift, 5, 5);
    ctx.fillRect(w - 5, 24 - shift, 5, 5);
  } else if (state === 'row') {
    ctx.fillStyle = '#d4a373';
    ctx.fillRect(w - 6, 18, 4, h - 8);
  } else {
    ctx.fillRect(9, h - 7, 5, 7);
    ctx.fillRect(w - 12, h - 7, 5, 7);
  }
}
const TEST_SPRITES = {
  heavy_idle: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'idle', true)),
  heavy_run1: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'run1', true)),
  heavy_run2: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'run2', true)),
  heavy_jump: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'jump', true)),
  heavy_climb1: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'climb1', true)),
  heavy_climb2: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'climb2', true)),
  heavy_row: makeTestSprite(32, 42, (c, w, h) => drawCreature(c, w, h, '#ff8c42', '#111318', 'row', true)),

  agile_idle: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'idle', false)),
  agile_run1: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'run1', false)),
  agile_run2: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'run2', false)),
  agile_jump: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'jump', false)),
  agile_climb1: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'climb1', false)),
  agile_climb2: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'climb2', false)),
  agile_row: makeTestSprite(22, 34, (c, w, h) => drawCreature(c, w, h, '#4cc9f0', '#111318', 'row', false)),

  crate: makeTestSprite(46, 64, (c, w, h) => {
    c.fillStyle = '#5c4d42';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#9c8978';
    c.lineWidth = 3;
    c.strokeRect(2, 2, w - 4, h - 4);
    c.beginPath();
    c.moveTo(4, 4); c.lineTo(w - 4, h - 4);
    c.moveTo(w - 4, 4); c.lineTo(4, h - 4);
    c.stroke();
  }),

  enemy1: makeTestSprite(32, 24, (c, w, h) => {
    c.fillStyle = '#9b2226';
    c.beginPath(); c.arc(w / 2, h - 6, 13, Math.PI, 0); c.fill();
    c.fillStyle = '#ffd166';
    c.fillRect(w - 10, h - 12, 4, 4);
    c.fillStyle = '#e63946';
    c.fillRect(6, h - 6, 4, 6); c.fillRect(w - 10, h - 6, 4, 6);
  }),

  enemy2: makeTestSprite(32, 24, (c, w, h) => {
    c.fillStyle = '#ae2012';
    c.beginPath(); c.arc(w / 2, h - 7, 13, Math.PI, 0); c.fill();
    c.fillStyle = '#ffd166';
    c.fillRect(w - 10, h - 13, 4, 4);
    c.fillStyle = '#e63946';
    c.fillRect(10, h - 6, 4, 6); c.fillRect(w - 14, h - 6, 4, 6);
  }),

  raft: makeTestSprite(145, 22, (c, w, h) => {
    c.fillStyle = '#7f4f24';
    c.beginPath(); c.roundRect(0, 4, w, h - 4, 6); c.fill();
    c.fillStyle = '#b08968';
    for (let x = 8; x < w - 12; x += 22) c.fillRect(x, 2, 16, 6);
  })
};

const SPRITE_PATHS = {
  heavy_idle: 'assets/heavy_idle.png', heavy_run1: 'assets/heavy_run1.png',
  heavy_run2: 'assets/heavy_run2.png', heavy_jump: 'assets/heavy_jump.png',
  heavy_climb1: 'assets/heavy_climb1.png', heavy_climb2: 'assets/heavy_climb2.png',
  heavy_row: 'assets/heavy_row.png', agile_idle: 'assets/agile_idle.png',
  agile_run1: 'assets/agile_run1.png', agile_run2: 'assets/agile_run2.png',
  agile_jump: 'assets/agile_jump.png', agile_climb1: 'assets/agile_climb1.png',
  agile_climb2: 'assets/agile_climb2.png', agile_row: 'assets/agile_row.png',
  crate: 'assets/crate.png', enemy1: 'assets/enemy1.png', enemy2: 'assets/enemy2.png',
  key: 'assets/key.png', door_closed: 'assets/door_closed.png',
  butterfly1: 'assets/butterfly1.png',
  butterfly2: 'assets/butterfly2.png',
  butterfly3: 'assets/butterfly3.png',
  lvl1_door_closed: 'assets/lvl1_door_closed.png',
  lvl1_door_open: 'assets/lvl1_door_open.png',
  lvl2_door_closed: 'assets/lvl2_door_closed.png',
  lvl2_door_open: 'assets/lvl2_door_open.png',
  lvl3_door_closed: 'assets/lvl3_door_closed.png',
  lvl3_door_open: 'assets/lvl3_door_open.png',
  lvl4_door_closed: 'assets/lvl4_door_closed.png',
  lvl4_door_open: 'assets/lvl4_door_open.png',
  lvl5_door_closed: 'assets/lvl5_door_closed.png',
  lvl5_door_open: 'assets/lvl5_door_open.png',
  lvl1_flyer1: 'assets/lvl1_flyer1.png',
  lvl1_flyer2: 'assets/lvl1_flyer2.png',
  lvl2_flyer1: 'assets/lvl2_flyer1.png',
  lvl2_flyer2: 'assets/lvl2_flyer2.png',
  lvl4_flyer1: 'assets/lvl4_flyer1.png',
  lvl4_flyer2: 'assets/lvl4_flyer2.png',
  lvl6_flyer1: 'assets/lvl6_flyer1.png',
  lvl6_flyer2: 'assets/lvl6_flyer2.png',
  lvl5_crawler1: 'assets/lvl5_crawler1.png',
  lvl5_crawler2: 'assets/lvl5_crawler2.png',
  bench: 'assets/bench.png',
  button_up: 'assets/button_up.png',
  button_down: 'assets/button_down.png',
  winch_off: 'assets/winch_off.png',
  winch_on: 'assets/winch_on.png',
  raft: 'assets/raft.png',
  // Многослойные динамичные фоны для всех 5 уровней (размер каждого слоя: 1800 × 900)
  bg_0_sky: 'assets/bg_1_sky.png', bg_0_far: 'assets/bg_1_far.png', bg_0_mid: 'assets/bg_1_mid.png',
  bg_1_sky: 'assets/bg_1_sky.png', bg_1_far: 'assets/bg_2_far.png', bg_1_mid: 'assets/bg_2_mid.png',
  bg_2_sky: 'assets/bg_1_sky.png', bg_2_far: 'assets/bg_3_far.png', bg_2_mid: 'assets/bg_3_mid.png',
  bg_3_sky: 'assets/bg_1_sky.png', bg_3_far: 'assets/bg_4_far.png', bg_3_mid: 'assets/bg_4_mid.png',
  bg_4_sky: 'assets/bg_1_sky.png', bg_4_far: 'assets/bg_5_far.png', bg_4_mid: 'assets/bg_5_mid.png',
  bg_5_sky: 'assets/bg_1_sky.png',bg_5_far: 'assets/bg_6_far.png',bg_5_mid: 'assets/bg_6_mid.png',

  // Запасные однослойные фоны (работают автоматически, если слои для уровня ещё не нарисованы)
  bg_0: 'assets/bg_1.png', bg_1: 'assets/bg_2.png', bg_2: 'assets/bg_3.png', bg_3: 'assets/bg_4.png', bg_4: 'assets/bg_5.png',

  // Рамки переднего плана на камеру для всех 5 уровней (1800 × 900)
  fg_0: 'assets/fg_1.png',
  fg_1: 'assets/fg_1.png',
  fg_2: 'assets/fg_3.png',
  fg_3: 'assets/fg_4.png',
  fg_4: 'assets/fg_1.png',
  fg_5: 'assets/fg_6.png',

  // Уровень 1 (Руины — фиолетовые)
  lvl1_plat: 'assets/lvl1_plat.png',
  lvl1_wall: 'assets/lvl1_wall.png',
  lvl1_climb: 'assets/lvl1_climb.png',
  lvl1_floor: 'assets/lvl1_floor.png',

  // Уровень 2 (Джунгли — зелёные)
  lvl2_plat: 'assets/lvl2_plat.png',
  lvl2_wall: 'assets/lvl2_wall.png',
  lvl2_floor: 'assets/lvl2_floor.png',
  lvl2_spikes: 'assets/lvl2_spikes.png',

  // === УРОВЕНЬ 3: ИНДИВИДУАЛЬНЫЕ СПРАЙТЫ 1:1 ===
  lvl3_floor_380x165: 'assets/lvl3_floor_380x165.png',
  lvl3_floor_456x165: 'assets/lvl3_floor_456x165.png',

  lvl3_wall_24x584: 'assets/lvl3_wall_24x584.png',
  lvl3_wall_24x419: 'assets/lvl3_wall_24x419.png',
  lvl3_wall_24x30: 'assets/lvl3_wall_24x30.png',

  lvl3_plat_160x31: 'assets/lvl3_plat_160x31.png',
  lvl3_plat_196x31: 'assets/lvl3_plat_196x31.png',
  lvl3_plat_1020x31: 'assets/lvl3_plat_1020x31.png',
  lvl3_plat_480x31: 'assets/lvl3_plat_480x31.png',
  lvl3_plat_306x31: 'assets/lvl3_plat_306x31.png',
  lvl3_plat_120x31: 'assets/lvl3_plat_120x31.png',
  lvl3_plat_150x31: 'assets/lvl3_plat_150x31.png',
  lvl3_plat_280x31: 'assets/lvl3_plat_280x31.png',

  // === УРОВЕНЬ 4: ИНДИВИДУАЛЬНЫЕ СПРАЙТЫ 1:1 ===
  lvl4_floor_300x160: 'assets/lvl4_floor_300x160.png',
  lvl4_floor_320x160: 'assets/lvl4_floor_320x160.png',

  lvl4_climb_24x130: 'assets/lvl4_climb_24x130.png',

  lvl4_plat_170x27: 'assets/lvl4_plat_170x27.png',
  lvl4_plat_180x27: 'assets/lvl4_plat_180x27.png',
  lvl4_plat_310x29: 'assets/lvl4_plat_310x29.png',
  lvl4_plat_170x29: 'assets/lvl4_plat_170x29.png',
  lvl4_plat_320x29: 'assets/lvl4_plat_320x29.png',

  lvl4_spikes_1140x16: 'assets/lvl4_spikes_1140x16.png',


  // Уровень 5: Финал (1:1 под каждый размер)
  lvl5_floor_1800x40: 'assets/lvl5_floor_1800x40.png',
  lvl5_climb_24x433: 'assets/lvl5_climb_24x433.png',
  lvl5_wall_24x130: 'assets/lvl5_wall_24x130.png',
  lvl5_plat_370x29: 'assets/lvl5_plat_370x29.png',
  lvl5_plat_320x29: 'assets/lvl5_plat_320x29.png',
  lvl5_plat_280x29: 'assets/lvl5_plat_280x29.png',
  lvl5_plat_226x29: 'assets/lvl5_plat_226x29.png',
  lvl5_plat_190x29: 'assets/lvl5_plat_190x29.png',
  lvl5_plat_170x29: 'assets/lvl5_plat_170x29.png',

  lvl5_door_closed: 'assets/lvl5_door_closed.png',
  lvl5_door_open: 'assets/lvl5_door_open.png',
  lvl5_crawler1: 'assets/lvl5_crawler1.png',
  lvl5_crawler2: 'assets/lvl5_crawler2.png',

  
  // Уровень 6: Финал (Вершина) (1:1 под каждый размер)
  lvl6_floor_1800x40: 'assets/lvl6_floor_1800x40.png',
  lvl6_wall_366x110: 'assets/lvl6_wall_366x110.png',
  lvl6_plat_450x31: 'assets/lvl6_plat_450x31.png',
  lvl6_plat_356x31: 'assets/lvl6_plat_356x31.png',
  lvl6_plat_340x31: 'assets/lvl6_plat_340x31.png',
  lvl6_plat_320x31: 'assets/lvl6_plat_320x31.png',
  lvl6_plat_210x31: 'assets/lvl6_plat_210x31.png',
  lvl6_plat_190x31: 'assets/lvl6_plat_190x31.png',
  lvl6_spikes_748x99: 'assets/lvl2_spikes.png',

  bench: 'assets/bench.png',
  lvl6_flyer1: 'assets/lvl6_flyer1.png',
  lvl6_flyer2: 'assets/lvl6_flyer2.png',



};

for (const [key, src] of Object.entries(SPRITE_PATHS)) {
  if (TEST_SPRITES[key]) SPRITES[key] = TEST_SPRITES[key];
  const img = new Image();
  img.onload = () => { img.loaded = true; SPRITES[key] = img; };
  img.src = src;
}

function getReadySprite(...keys) {
  for (const k of keys) {
    if (SPRITES[k] && SPRITES[k].loaded) return SPRITES[k];
  }
  return null;
}

function drawFlippedSprite(img, x, y, w, h, facing = 1) {
  ctx.save();
  if (facing === -1) {
    ctx.translate(x + w, y);
    ctx.scale(-1, 1);
    ctx.drawImage(img, 0, 0, w, h);
  } else {
    ctx.drawImage(img, x, y, w, h);
  }
  ctx.restore();
}
