const LEVELS = [
     // УРОВЕНЬ 1: РУИНЫ (1800 x 900) — проверенная проходимая геометрия + ассеты lvl1_*
  {
    name: 'Уровень 1: Руины',
    width: 1800,
    height: 900,
    bg: '#1b1f2a',
platforms: [
      // Пол (y = 860) и потолок
      { x: 0, y: 860, w: 1800, h: 40, climbable: false, sprite: 'lvl1_floor' },
      { x: 0, y: 0, w: 1800, h: 20, climbable: false },

      // КРАСНЫЕ СТЕНЫ ПО КРАЯМ (единственный путь наверх!)
      { x: 0, y: 500, w: 24, h: 360, climbable: true, sprite: 'lvl1_climb' },
      { x: 1776, y: 500, w: 24, h: 360, climbable: true, sprite: 'lvl1_climb' },

      // Нижние уступы у башен: высота 180 px от пола (фиолетовые стрелки 1 и 2 — Заяц НЕ допрыгнет с пола!)
      { x: 160, y: 680, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 1480, y: 680, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },

      // Верхние боковые уступы у красных стен: шаг 100 px выше нижних (синие стрелки)
      { x: 24, y: 580, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 1616, y: 580, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },

      // Левая Г-образная башня: крыша на y = 480 (шаг 100 px — синяя стрелка, Кошка легко запрыгивает)
      { x: 320, y: 480, w: 24, h: 380, climbable: false, sprite: 'lvl1_wall' },
      { x: 320, y: 480, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 480, y: 480, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },

      // Правая Г-образная башня: крыша на y = 480 (шаг 100 px — синяя стрелка)
      { x: 1456, y: 480, w: 24, h: 380, climbable: false, sprite: 'lvl1_wall' },
      { x: 1320, y: 480, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 1160, y: 480, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },

      // Верхняя левая платформа с ящиком: y = 380 (шаг 100 px от крыши башни — синяя стрелка, Кошка допрыгнет!)
      { x: 420, y: 380, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 580, y: 380, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },



      // Верхняя правая платформа с ключом: y = 335 (шаг 145 px от крыши башни — зелёная стрелка, ТОЛЬКО Заяц допрыгнет!)
      { x: 1020, y: 335, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },

      // Центральный козырёк над синей дверью + бортики для удержания ящика
      { x: 740, y: 660, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
      { x: 900, y: 660, w: 160, h: 24, climbable: false, sprite: 'lvl1_plat' },
    ],
    crates: [
      { x: 475, y: 316, w: 46, h: 64, heavy: true }
    ],
    buttons: [
      { id: 'centerDoors', x: 865, y: 652, w: 70, h: 8, color: '#ff70a6', crateOnly: true }
    ],
    gates: [
      { id: 'centerDoors', x: 752, y: 684, w: 20, h: 176, color: '#06d6a0' },
      { id: 'centerDoors', x: 1028, y: 684, w: 20, h: 176, color: '#06d6a0' }
    ],
    enemies: [],
    hazards: [],
    vines: [],
    winches: [],
    door: { x: 878, y: 796, w: 44, h: 64 },
    key: { x: 1089, y: 305 },
    butterflies: [
      { x: 1460, y: 260, points: 100 }
    ],
    spawnA: { x: 160, y: 790 },
    spawnB: { x: 1580, y: 800 }
  },

   // УРОВЕНЬ 2: ДЖУНГЛИ (1800 x 900) — Кошка стартует наверху слева, Заяц внизу слева
  {
    name: 'Уровень 2: Джунгли',
    width: 1800,
    height: 900,
    bg: '#15221b',
    platforms: [
      // Внешний периметр
      { x: 0, y: 0, w: 1800, h: 20, climbable: false },
      { x: 0, y: 860, w: 1800, h: 40, climbable: false, sprite: 'lvl2_floor' },
      { x: 0, y: 0, w: 24, h: 900, climbable: false },
      { x: 1776, y: 0, w: 24, h: 900, climbable: false },

      // Верхняя длинная полка слева (старт Кошки + левый рычаг)
      { x: 24, y: 155, w: 1230, h: 24, climbable: false, sprite: 'lvl2_plat' },

      // Левая нижняя стенка с козырьком (отсек Зайца)
      { x: 380, y: 470, w: 160, h: 24, climbable: false, sprite: 'lvl2_plat' },
      { x: 516, y: 470, w: 24, h: 390, climbable: false, sprite: 'lvl2_wall' },

      // Две центральные платформы над шипами
      { x: 680, y: 550, w: 210, h: 24, climbable: false, sprite: 'lvl2_plat' },
      { x: 990, y: 475, w: 210, h: 24, climbable: false, sprite: 'lvl2_plat' },

      // Правая разделительная стена с площадкой сверху
      { x: 1280, y: 495, w: 120, h: 24, climbable: false, sprite: 'lvl2_plat' },
      { x: 1328, y: 495, w: 24, h: 365, climbable: false, sprite: 'lvl2_wall' },

      // Правая верхняя комната с ключом (верхний потолок + полка под ключ)
      { x: 1430, y: 75, w: 346, h: 24, climbable: false, sprite: 'lvl2_plat' },
      { x: 1580, y: 230, w: 196, h: 24, climbable: false, sprite: 'lvl2_plat' },

      // Правый нижний выступ с рычагом
      { x: 1580, y: 705, w: 196, h: 24, climbable: false, sprite: 'lvl2_plat' }
    ],
    crates: [],
    buttons: [
      // Кнопка на полу справа: при нажатии ОТКЛЮЧАЕТ верхний вентилятор
      { id: 'topWind', x: 1420, y: 852, w: 54, h: 8, color: '#06d6a0', invert: true }
    ],
    gates: [],
    enemies: [
      // 3 жука-летяги между платформами над ямой с шипами
      { orbit: true, cx: 610, cy: 580, rx: 0, ry: 55, angle: 0, speed: 2.2, w: 40, h: 32 },
      { orbit: true, cx: 940, cy: 500, rx: 0, ry: 55, angle: 2.1, speed: 2.2, w: 40, h: 32 },
      { orbit: true, cx: 1245, cy: 540, rx: 0, ry: 55, angle: 4.2, speed: 2.2, w: 40, h: 32}
    ],
    hazards: [
      // Шипы на дне центральной ямы
      { x: 540, y: 844, w: 788, h: 16, sprite: 'lvl2_spikes' }
    ],
    vines: [
      // Левая лиана (крепится снизу левой верхней полки)
      { id: 0, x: 120, topY: 179, length: 45, minLen: 45, maxLen: 560, extended: false },
      // Правая лиана (крепится снизу правой верхней полки перед ключом)
      { id: 1, x: 1510, topY: 99, length: 45, minLen: 45, maxLen: 640, extended: false }
    ],
    winches: [
      // Красный/розовый рычаг наверху слева (для левой лианы)
      { x: 230, y: 127, w: 28, h: 28, vineId: 0 },
      // Красный/розовый рычаг на правом уступе (для правой лианы)
      { x: 1710, y: 677, w: 28, h: 28, vineId: 1 }
    ],
    fans: [
      // Синий вентилятор наверху справа: дует влево, но сила подобрана так, чтобы можно было пройти к рычагу/ключу
      { id: 'topWind', x: 400, y: 75, w: 900, h: 90, forceX: -3000, forceY: 0, active: true }
    ],
    butterflies: [
      // Синяя бабочка (+100 очков) под верхней полкой
      { x: 445, y: 400, points: 100 }
    ],
    door: { x: 1660, y: 796, w: 44, h: 64 },
    key: { x: 1665, y: 200 },
    spawnA: { x: 75, y: 97 },   // Кошка (светло-синий квадрат наверху слева)
    spawnB: { x: 95, y: 800 }   // Заяц (тёмно-синий квадрат внизу слева)
  },



  // УРОВЕНЬ 3: ВОДА (1800 x 900) — с бабочкой в правом верхнем углу
  {
    name: 'Уровень 3: Вода',
    width: 1800,
    height: 900,
    bg: '#132230',
    platforms: [
      { x: 0, y: 0, w: 1800, h: 20, climbable: false },
      { x: 0, y: 0, w: 24, h: 900, climbable: false },
      { x: 1776, y: 0, w: 24, h: 900, climbable: false },

      // Нижние берега (380x165 и 456x165)
      { x: 24, y: 735, w: 380, h: 165, climbable: false, sprite: 'lvl3_floor_380x165' },
      { x: 1320, y: 735, w: 456, h: 165, climbable: false, sprite: 'lvl3_floor_456x165' },

      // Площадка с дверью слева (160x31) и правая ступенька (196x31)
      { x: 24, y: 635, w: 160, h: 24, climbable: false, sprite: 'lvl3_plat_160x31' },
      { x: 1580, y: 635, w: 196, h: 24, climbable: false, sprite: 'lvl3_plat_196x31' },

      // Центральный мост-корыто со вторым водоёмом
      { x: 416, y: 20, w: 24, h: 584, climbable: false, sprite: 'lvl3_wall_24x584' },
      { x: 416, y: 580, w: 1020, h: 24, climbable: false, sprite: 'lvl3_plat_1020x31' },
      { x: 440, y: 550, w: 24, h: 30, climbable: false, sprite: 'lvl3_wall_24x30' },
      { x: 1340, y: 550, w: 24, h: 30, climbable: false, sprite: 'lvl3_wall_24x30' },

      // Правая верхняя полка с коробкой (306x31)
      { x: 1450, y: 480, w: 306, h: 24, climbable: false, sprite: 'lvl3_plat_306x31' },

      // Комната с жёлтым ключом и воротами (480x31 и 24x419)
      { x: 560, y: 415, w: 480, h: 24, climbable: false, sprite: 'lvl3_plat_480x31' },
      { x: 1016, y: 20, w: 24, h: 419, climbable: false, sprite: 'lvl3_wall_24x419' },

      // Продление центрального моста (120x31), ступенька (150x31) и верхняя полка (280x31)
      { x: 1400, y: 580, w: 120, h: 24, climbable: false, sprite: 'lvl3_plat_120x31' },
      { x: 1320, y: 385, w: 150, h: 24, climbable: false, sprite: 'lvl3_plat_150x31' },
      { x: 1040, y: 295, w: 280, h: 24, climbable: false, sprite: 'lvl3_plat_280x31' }
    ],
    water: [
      { x: 404, y: 750, w: 916, h: 150 },
      { x: 464, y: 556, w: 876, h: 24 }
    ],
    rafts: [
      { x: 430, y: 737, w: 155, h: 22, minX: 410, maxX: 1160, floating: true },
      { x: 1300, y: 544, w: 155, h: 22, minX: 470, maxX: 1180, floating: true }
    ],
    crates: [
      { x: 1560, y: 416, w: 46, h: 64, heavy: true },
      { x: 1210, y: 231, w: 46, h: 64, heavy: true }
    ],
    buttons: [
      { id: 'greenDoor', x: 1680, y: 472, w: 50, h: 8, color: '#06d6a0', crateOnly: true },
      { id: 'limeBridge', x: 1080, y: 287, w: 50, h: 8, color: '#aacc00', crateOnly: true }
    ],
    gates: [
      { id: 'greenDoor', x: 640, y: 290, w: 18, h: 100, color: '#06d6a0' },
      { id: 'limeBridge', x: 184, y: 580, w: 232, h: 24, color: '#aacc00' }
    ],
    enemies: [],
    hazards: [],
    vines: [],
    winches: [],
    butterflies: [
      // Синяя бабочка в правом верхнем углу (достижима прыжком с верхней полки или ступеньки)
      { x: 1510, y: 135, points: 100 }
    ],
    door: { x: 60, y: 571, w: 44, h: 64 },
    key: { x: 740, y: 360 },
    spawnA: { x: 240, y: 675 },
    spawnB: { x: 310, y: 685 }
  },


  // УРОВЕНЬ 4: ВЕТРА (1800 x 900) — по новой схеме с 3 вентиляторами, 2 розовыми кнопками и жуками
  {
    name: 'Уровень 4: Ветра',
    width: 1800,
    height: 900,
    bg: '#181c28',
    platforms: [
      { x: 0, y: 0, w: 1800, h: 20, climbable: false },
      { x: 0, y: 0, w: 20, h: 900, climbable: false },
      { x: 1780, y: 0, w: 20, h: 900, climbable: false },

      // Нижние блоки (300x160 и 320x160)
      { x: 20, y: 740, w: 300, h: 160, climbable: false, sprite: 'lvl4_floor_300x160' },
      { x: 1460, y: 740, w: 320, h: 160, climbable: false, sprite: 'lvl4_floor_320x160' },

      // Три нижние ступеньки (170x27 и 180x27)
      { x: 480, y: 690, w: 170, h: 20, climbable: false, sprite: 'lvl4_plat_170x27' },
      { x: 800, y: 650, w: 180, h: 20, climbable: false, sprite: 'lvl4_plat_180x27' },
      { x: 1160, y: 710, w: 170, h: 20, climbable: false, sprite: 'lvl4_plat_170x27' },

      // L-образная платформа (стена 24x130 и полка 310x29)
      { x: 580, y: 340, w: 24, h: 130, climbable: true, sprite: 'lvl4_climb_24x130' },
      { x: 580, y: 450, w: 310, h: 22, climbable: false, sprite: 'lvl4_plat_310x29' },

      // Промежуточная платформа у бабочки (170x27)
      { x: 260, y: 310, w: 170, h: 20, climbable: false, sprite: 'lvl4_plat_170x27' },

      // Верхняя левая с ключом (170x29) и верхняя правая с дверью (320x29)
      { x: 20, y: 200, w: 170, h: 22, climbable: false, sprite: 'lvl4_plat_170x29' },
      { x: 1460, y: 190, w: 320, h: 22, climbable: false, sprite: 'lvl4_plat_320x29' }
    ],
    crates: [],
    buttons: [
      // Нижняя розовая кнопка на правом блоке (активирует все 3 потока воздуха для напарника)
      { id: 'windPath', x: 1670, y: 732, w: 75, h: 8, color: '#ff70a6' },
      // Верхняя розовая кнопка перед дверью (активирует потоки для второго игрока)
      { id: 'windPath', x: 1480, y: 182, w: 95, h: 8, color: '#ff70a6' }
    ],
    gates: [],
    fans: [
      // 1. Нижний зелёный вентилятор на правом блоке (дует вверх в средний поток)
      { id: 'windPath', x: 1480, y: 340, w: 150, h: 400, forceX: 0, forceY: -1950, maxVy: -480, active: false },

     // 2. Средний зелёный вентилятор у правой стены (заходит на L-платформу всего на ~70 px: с 890 до 820)
      { id: 'windPath', x: 820, y: 310, w: 960, h: 120, forceX: -2100, forceY: -1250, maxVy: -40, active: false },


      // 3. Верхний левый зелёный вентилятор у ключа (дует вправо к верхней двери)
      { id: 'windPath', x: 20, y: 40, w: 1440, h: 130, forceX: 2200, forceY: -1250, maxVy: -40, active: false }
    ],
    enemies: [
      // Два красных жука между нижними ступеньками
      { orbit: true, cx: 725, cy: 600, rx: 0, ry: 45, angle: 0, speed: 2.1, w: 28, h: 22 },
      { orbit: true, cx: 1070, cy: 620, rx: 0, ry: 45, angle: 3.1, speed: 2.1, w: 28, h: 22 }
    ],
    hazards: [
      // Шипы по всему дну центральной ямы под жуками (от x = 320 до x = 1460)
      { x: 320, y: 884, w: 1140, h: 16, sprite: 'lvl2_spikes' }
    ],

    vines: [],
    winches: [],
    butterflies: [
      // Синяя бабочка слева под платформой с ключом
      { x: 135, y: 340, points: 100 }
    ],
    door: { x: 1690, y: 126, w: 44, h: 64 },
    key: { x: 85, y: 170 },
    spawnA: { x: 80, y: 682 },   // Кошка (светло-синий квадрат)
    spawnB: { x: 160, y: 692 }   // Заяц (тёмно-синий квадрат)
  },
  // УРОВЕНЬ 5: ФИНАЛ (1800 x 900) — розовая кнопка справа от палки, проходимый путь Зайца к рычагу и длинный маршрут нижнего жука
  {
    name: 'Уровень 5: Финал',
    width: 1800,
    height: 900,
    bg: '#161922',
    platforms: [
      // Границы уровня и пол (1800x40)
      { x: 0, y: 0, w: 1800, h: 20, climbable: false },
      { x: 0, y: 860, w: 1800, h: 40, climbable: false, sprite: 'lvl5_floor_1800x40' },
      { x: 0, y: 0, w: 24, h: 900, climbable: false },
      { x: 1776, y: 0, w: 24, h: 900, climbable: false },

      // Верхняя левая платформа с жёлтым ключом (190x29)
      { x: 80, y: 150, w: 190, h: 22, climbable: false, sprite: 'lvl5_plat_190x29' },

      // Полка с серым ящиком и салатовым рычагом (370x29)
      { x: 350, y: 385, w: 370, h: 22, climbable: false, sprite: 'lvl5_plat_370x29' },

      // Нижняя центральная платформа-ступенька (280x29)
      { x: 690, y: 530, w: 280, h: 22, climbable: false, sprite: 'lvl5_plat_280x29' },

      // Верхняя центральная платформа с дверью (320x29) + левая стенка (24x130)
      { x: 920, y: 110, w: 24, h: 130, climbable: false, sprite: 'lvl5_wall_24x130' },
      { x: 920, y: 240, w: 320, h: 22, climbable: false, sprite: 'lvl5_plat_320x29' },

      // Коричневая вертикальная палка для лазания (24x433)
      { x: 1110, y: 262, w: 24, h: 433, climbable: true, sprite: 'lvl5_climb_24x433' },

      // Нижняя правая ступенька (170x29)
      { x: 1360, y: 525, w: 170, h: 22, climbable: false, sprite: 'lvl5_plat_170x29' },

      // Правая платформа с красным жуком (226x29)
      { x: 1550, y: 415, w: 226, h: 22, climbable: false, sprite: 'lvl5_plat_226x29' },

      // Верхняя правая ступенька (170x29)
      { x: 1295, y: 315, w: 170, h: 22, climbable: false, sprite: 'lvl5_plat_170x29' }
    ],

    crates: [
      // Тяжёлый серый ящик (Кошка толкает его вправо через ступеньки на розовую кнопку)
      { x: 495, y: 275, w: 72, h: 110, heavy: true }
    ],
    buttons: [
      // Розовая кнопка справа от коричневой стены (как на референсе!)
      { id: 'finalGate', x: 1165, y: 852, w: 95, h: 8, color: '#ff70a6', crateOnly: true }
    ],
    gates: [
      // Розовая преграда справа на платформе с дверью (одного цвета с кнопкой)
      { id: 'finalGate', x: 1216, y: 140, w: 20, h: 100, color: '#ff70a6' }
    ],
    fans: [],
    enemies: [
      // Нижний красный жирный жук: ходит от спавна (x: 280) до самого правого края (x: 1750)
      { x: 500, y: 822, w: 48, h: 38, minX: 280, maxX: 1750, speed: 120 },
      // Верхний красный жук на правой платформе
      { x: 1680, y: 377, w: 48, h: 38, minX: 1560, maxX: 1765, speed: 95 }

    ],
    hazards: [],
    vines: [
      // Зелёная лиана сверху слева: спускается до y = 755, чтобы Кошка зацепилась с пола
      { id: 0, x: 175, topY: 172, length: 32, minLen: 32, maxLen: 583, extended: false }
    ],
    winches: [
      // Салатовый рычаг около ящика (включает зелёную лиану)
      { x: 650, y: 357, w: 28, h: 28, vineId: 0 }
    ],
    butterflies: [
      // Неподвижная синяя бабочка под платформой с дверью
      { x: 1045, y: 280, points: 100, static: true }
    ],
    door: { x: 965, y: 176, w: 44, h: 64 },
    key: { x: 155, y: 120 },
    spawnA: { x: 110, y: 802 },  // Кошка
    spawnB: { x: 195, y: 812 }   // Заяц
  },
  {
    name: 'Уровень 6: Финал (Вершина)',
    width: 1800,
    height: 2700,
    bg: '#141821',
    platforms: [
      // Границы уровня и пол (1800x40)
      { x: 0, y: 0, w: 1800, h: 24, climbable: false },
      { x: 0, y: 2660, w: 1800, h: 40, climbable: false, sprite: 'lvl6_floor_1800x40' },
      { x: 0, y: 0, w: 24, h: 2700, climbable: false },
      { x: 1776, y: 0, w: 24, h: 2700, climbable: false },

      // Нижняя центральная ступенька над шипами (320x31)
      { x: 830, y: 1510, w: 320, h: 24, climbable: false, sprite: 'lvl6_plat_320x31' },

      // Правый массивный выступ с розовым рычагом (366x110)
      { x: 1410, y: 1380, w: 366, h: 110, climbable: false, sprite: 'lvl6_wall_366x110' },

      // Правая ступенька и две средние полки (перепад между y = 1205 и y = 1110 — ровно 95 px)
      { x: 1130, y: 1255, w: 190, h: 24, climbable: false, sprite: 'lvl6_plat_190x31' },
      { x: 350, y: 1205, w: 320, h: 24, climbable: false, sprite: 'lvl6_plat_320x31' },
      { x: 710, y: 1110, w: 320, h: 24, climbable: false, sprite: 'lvl6_plat_320x31' },

      // Промежуточная ступенька (190x31)
      { x: 470, y: 1015, w: 190, h: 24, climbable: false, sprite: 'lvl6_plat_190x31' },

      // Левая полка с креплением лианы снизу (340x31)
      { x: 24, y: 920, w: 340, h: 24, climbable: false, sprite: 'lvl6_plat_340x31' },

      // Верхний каскад подъёма
      { x: 440, y: 825, w: 190, h: 24, climbable: false, sprite: 'lvl6_plat_190x31' },
      { x: 710, y: 730, w: 320, h: 24, climbable: false, sprite: 'lvl6_plat_320x31' },
      { x: 1110, y: 635, w: 210, h: 24, climbable: false, sprite: 'lvl6_plat_210x31' },
      { x: 240, y: 635, w: 190, h: 24, climbable: false, sprite: 'lvl6_plat_190x31' },

      // Правый верхний козырёк у малого вентилятора (356x31)
      { x: 1420, y: 540, w: 356, h: 24, climbable: false, sprite: 'lvl6_plat_356x31' },

      // Верхняя центральная платформа с лавочкой (450x31)
      { x: 675, y: 540, w: 450, h: 24, climbable: false, sprite: 'lvl6_plat_450x31' }
    ],

    crates: [
      // Тяжёлый ящик внизу (толкает Кошка на лазурную кнопку)
      { x: 480, y: 2550, w: 72, h: 110, heavy: true }
    ],
    buttons: [
      // Маленькая лазурная кнопка справа внизу (включает оба вентилятора)
      { id: 'climbWind', x: 1190, y: 2652, w: 56, h: 8, color: '#22d3ee', crateOnly: true }
    ],
    gates: [],
    fans: [
      // Нижний вертикальный вентилятор: левый край (x: 1330) выходит мимо выступа x: 1410 и поднимает до y: 1290
      { id: 'climbWind', x: 1330, y: 1290, w: 395, h: 1370, forceX: 0, forceY: -1950, maxVy: -520, active: false },

      // Верхний малый горизонтальный вентилятор у правой стены (дует влево)
      { id: 'climbWind', x: 1440, y: 510, w: 336, h: 120, forceX: -1200, forceY: 0, active: false }
    ],
    enemies: [
      // 3 красных летающих жука на верхних пролётах
      { orbit: true, cx: 775, cy: 890, rx: 0, ry: 45, angle: 0, speed: 2.1, w: 28, h: 24 },
      { orbit: true, cx: 580, cy: 520, rx: 0, ry: 45, angle: 2.1, speed: 2.2, w: 28, h: 24 },
      { orbit: true, cx: 1050, cy: 440, rx: 0, ry: 40, angle: 4.2, speed: 2.2, w: 28, h: 24 }
    ],
    hazards: [
      // Широкий блок шипов по центру (748 x 99)
      { x: 526, y: 1710, w: 748, h: 99, sprite: 'lvl2_spikes' }
    ],
    vines: [
      { id: 0, x: 195, topY: 944, length: 36, minLen: 36, maxLen: 1617, extended: false }
    ],
    winches: [
      // Розовый рычаг на правом выступе (активирует лиану)
      { x: 1585, y: 1344, w: 24, h: 36, vineId: 0, color: '#ff70a6' }
    ],
    butterflies: [
      { x: 380, y: 1460, points: 100 },
      { x: 1540, y: 760, points: 100 }
    ],
    bench: { x: 760, y: 472, w: 280, h: 68 },
    door: null,
    key: null,
    spawnA: { x: 110, y: 2602 }, // Кошка
    spawnB: { x: 205, y: 2612 }  // Заяц
  }
];
