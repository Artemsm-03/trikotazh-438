(function () {
  const ROUNDS = [
    {
      id: "r1",
      roundNum: 1,
      title: "Раунд 1: «Деловой тренч для олигарха»",
      mode: "build",
      base: "trench",
      tz: "«Срочно! Нужен классический плащ-тренч! На плечах — хлястики на пуговицах, сзади снизу — разрез для шага, на рукавах — утягивающие ремешки, а на груди справа — отлетная накладка от дождя!»",
      introReaction: "Не подведи! Показ через 60 секунд, а мой монитор с эскизами сгорел!",
      parts: [
        {
          id: "p_epaulettes",
          label: "Погоны",
          correct: true,
          okComment: "Идеальные погоны! Плечи держат форму как в лучших домах Лондона!"
        },
        {
          id: "p_vent",
          label: "Шлица",
          correct: true,
          okComment: "Шлица на месте! Теперь олигарх сможет широко шагать к своему вертолёту!"
        },
        {
          id: "p_tabs",
          label: "Паты",
          correct: true,
          okComment: "Паты на рукавах — чётко! Ни одна капля дождя не затечёт в манжеты!"
        },
        {
          id: "p_gunflap",
          label: "Отлетная кокетка",
          correct: true,
          okComment: "Отлетная кокетка справа — классика тренча, браво!"
        },
        {
          id: "t_fly",
          label: "Гульфик",
          correct: false,
          comment: "Ширинка на груди?! Это чтобы сердце нараспашку было?!"
        },
        {
          id: "t_jabot",
          label: "Жабо",
          correct: false,
          comment: "Мы одеваем бизнесмена, а не Людовика XIV!"
        },
        {
          id: "t_gusset",
          label: "Ластовица",
          correct: false,
          comment: "Зачем тренчу ромбы под мышками? Он не будет делать сальто!"
        },
        {
          id: "t_shoulders80",
          label: "Подплечники 80-х",
          correct: false,
          comment: "Он теперь в дверь боком не пройдет!"
        },
        {
          id: "t_kashkorse",
          label: "Кашкорсе",
          correct: false,
          comment: "Ты превратил элитный тренч в мешок для картошки!"
        },
        {
          id: "t_flounce",
          label: "Волан",
          correct: false,
          comment: "Олигарх заказывал плащ, а не пышную юбку для кордебалета!"
        },
        {
          id: "t_kangaroo",
          label: "Карман-кенгуру",
          correct: false,
          comment: "А кожаный кейс он тоже в карман-кенгуру запихнёт?!"
        }
      ]
    },
    {
      id: "r2",
      roundNum: 2,
      title: "Раунд 2: «Спорт-шик: худи для фитнес-блогера»",
      mode: "build",
      base: "hoodie",
      tz: "«Шьем худи из футера! По низу и на манжетах — эластичная резинка в крупный рубчик, чтобы не задувало. Под мышками — ромбовидные вставки для свободы движений рук. Спереди — сквозной накладной карман для рук. И обработай горловину полоской ткани по косой!»",
      introReaction: "Блогер уже включил стрим! Быстрее собирай худи из футера!",
      parts: [
        {
          id: "p_kashkorse_rib",
          label: "Кашкорсе (ластик)",
          correct: true,
          okComment: "Отличное кашкорсе 2×2! И пояс, и манжеты сидят плотно и упруго!"
        },
        {
          id: "p_gusset_ok",
          label: "Ластовица",
          correct: true,
          okComment: "Ромбы-ластовицы под мышками — теперь хоть жим лёжа, хоть сальто!"
        },
        {
          id: "p_kangaroo_ok",
          label: "Карман-кенгуру",
          correct: true,
          okComment: "Сквозной карман-кенгуру на животе — туда и шейкер, и телефон влезут!"
        },
        {
          id: "p_biastape",
          label: "Косая бейка",
          correct: true,
          okComment: "Косая бейка обогнула вырез горловины без единого залома — красота!"
        },
        {
          id: "t_welt_tiny",
          label: "Листочка",
          correct: false,
          comment: "Туда даже один палец не влезет, какой кенгуру?!"
        },
        {
          id: "t_flounce_h",
          label: "Волан",
          correct: false,
          comment: "Это худи для качка или пачка для лебединого озера?!"
        },
        {
          id: "t_standcollar",
          label: "Воротник-стойка на пуговицах",
          correct: false,
          comment: "Отлично, теперь он сможет сразу со штангой на совещание!"
        },
        {
          id: "t_selvedge",
          label: "Кромка",
          correct: false,
          comment: "Ты оставил технологическую кромку на самом видном месте!"
        },
        {
          id: "t_epaulettes_h",
          label: "Погоны",
          correct: false,
          comment: "Погоны на толстовку?! Может, ещё эполеты с бахромой добавишь?"
        },
        {
          id: "t_vent_h",
          label: "Шлица",
          correct: false,
          comment: "Разрез-шлица на спортивном худи? Да его же продует на первой пробежке!"
        }
      ]
    },
    {
      id: "r3",
      roundNum: 3,
      title: "Раунд 3: «Идеальные брюки (Сложный уровень)»",
      mode: "build",
      base: "trousers",
      tz: "«Заказчик требует идеальные брюки! Спереди — стандартная застежка на молнию с откоском. На задней половинке — карман в рамку с одной узкой обтачной полоской. По верхнему срезу — притачной пояс со шлевками. И заложи складки у пояса спереди!»",
      introReaction: "Сложный заказ! Собери классические брюки и не перепутай детали!",
      parts: [
        {
          id: "p_fly_shield",
          label: "Гульфик и откосок",
          correct: true,
          okComment: "Чистый гульфик с аккуратным откоском — молния спрятана по ГОСТу!"
        },
        {
          id: "p_welt_pocket",
          label: "Карман с листочкой",
          correct: true,
          okComment: "Тонкий прорезной карман с одной листочкой на задней половинке — высший класс!"
        },
        {
          id: "p_waistband_loops",
          label: "Притачной пояс со шлевками",
          correct: true,
          okComment: "Пояс притачан, шлёвки ровно через равные шаги — ремень ляжет идеально!"
        },
        {
          id: "p_pleats",
          label: "Защипы",
          correct: true,
          okComment: "Благородные защипы у пояса спереди — посадка стала по-настоящему дорогой!"
        },
        {
          id: "t_yoke_knees",
          label: "Кокетка",
          correct: false,
          comment: "Кокетка на коленях? Новый тренд?"
        },
        {
          id: "t_rib_cuff",
          label: "Манжета-рибана",
          correct: false,
          comment: "Это классические брюки, а не пижама!"
        },
        {
          id: "t_placket_leg",
          label: "Планка",
          correct: false,
          comment: "Брюки на 20 пуговицах — мечта стриптизера!"
        },
        {
          id: "t_raglan_leg",
          label: "Рукав реглан",
          correct: false,
          comment: "Куда ты пришил рукав?!"
        },
        {
          id: "t_jabot_p",
          label: "Жабо",
          correct: false,
          comment: "Кружевное жабо из ширинки?! Кажется, наш ателье-директор теряет сознание!"
        },
        {
          id: "t_hood_p",
          label: "Капюшон",
          correct: false,
          comment: "Капюшон на поясе брюк?! Это запасной карман для затылка?"
        }
      ]
    },
    {
      id: "r4",
      roundNum: 4,
      title: "Раунд 4: «Финальный босс: Детектор брака»",
      mode: "defect",
      base: "jumper",
      tz: "«Тревога! Стажёр испортил джемпер перед самым выходом на подиум! Найди и назови все 4 дефекта на манекене по красным маркерам-лупам, чтобы мгновенно их починить!»",
      introReaction: "Режим ОТК наоборот: назови 4 брака с манекена, пока критики не увидели!",
      parts: [
        {
          id: "d_skew",
          label: "Перекос петельных рядов",
          correct: true,
          okComment: "Точно, перекос петельных рядов! Выровняли полотно строго горизонтально!"
        },
        {
          id: "d_needlecut",
          label: "Прорубка трикотажа",
          correct: true,
          okComment: "Верно, прорубка от толстой иглы вдоль шва! Заменили иглу и восстановили петли!"
        },
        {
          id: "d_dropped",
          label: "Спуск петель",
          correct: true,
          okComment: "Да, вертикальная стрелка спуска петель от горловины! Подняли все петли крючком!"
        },
        {
          id: "d_asymmetry",
          label: "Несимметричность парных деталей",
          correct: true,
          okComment: "Именно! Правый рукав был длиннее левого — выровняли оба рукава до миллиметра!"
        },
        {
          id: "f_pilling",
          label: "Пиллинг",
          correct: false,
          comment: "Катышков тут нет! Посмотри на кривые полосы и дырки у проймы!"
        },
        {
          id: "f_shine",
          label: "Ласы от ВТО",
          correct: false,
          comment: "При чём тут блеск от утюга?! Тут петли вниз бегут и рукава разной длины!"
        },
        {
          id: "f_shrink",
          label: "Усадка полотна",
          correct: false,
          comment: "Джемпер не сел после стирки — у него явные технологические дефекты кроя и вязки!"
        },
        {
          id: "f_shade",
          label: "Разнооттеночность кромки",
          correct: false,
          comment: "Цвет нормальный! Глянь на лупы: одна прямо на рукаве, другая у шва!"
        },
        {
          id: "f_rapport",
          label: "Несовпадение раппорта клетки",
          correct: false,
          comment: "На джемпере даже клетки нет — есть только перекос, прорубка, спуск и рукава!"
        },
        {
          id: "f_lining",
          label: "Смещение подкладки",
          correct: false,
          comment: "В трикотажном джемпере нет подкладки! Ищи реальный брак вязки!"
        }
      ]
    }
  ];

  const fState = {
    roundIdx: 0,
    timeLeft: 60,
    timerId: null,
    reputation: 100,
    score: 0,
    totalMutants: 0,
    pickedIds: [], // order preserved for layering
    shuffledParts: [],
    roundEnded: false,
    finishedAll: false,
    mood: "neutral",
    moodTimeoutId: null,
    shaking: false,
    roundSubmittedCm: {}
  };

  let audioCtx = null;

  function isSoundEnabled() {
    if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.isSoundOn === "function") {
      return window.QUEST_BRIDGE.isSoundOn();
    }
    return true;
  }

  function playSewingSound(kind) {
    if (!isSoundEnabled()) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      const now = audioCtx.currentTime;

      if (kind === "stitch" || kind === "mutant") {
        // Mechanical sewing machine burst: 6 crisp needle clicks + low motor hum
        const pulses = 6;
        for (let i = 0; i < pulses; i++) {
          const t = now + i * 0.036;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = i % 2 === 0 ? "square" : "triangle";
          osc.frequency.setValueAtTime(kind === "stitch" ? 920 + (i % 3) * 90 : 420 - i * 25, t);
          osc.frequency.exponentialRampToValueAtTime(180, t + 0.022);
          gain.gain.setValueAtTime(0.055, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.024);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t);
          osc.stop(t + 0.026);
        }

        const motor = audioCtx.createOscillator();
        const mGain = audioCtx.createGain();
        motor.type = "sawtooth";
        motor.frequency.setValueAtTime(108, now);
        mGain.gain.setValueAtTime(0.028, now);
        mGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        motor.connect(mGain);
        mGain.connect(audioCtx.destination);
        motor.start(now);
        motor.stop(now + 0.25);

        if (kind === "mutant") {
          // Comic boing/buzz after stitch
          const err = audioCtx.createOscillator();
          const eGain = audioCtx.createGain();
          err.type = "sawtooth";
          err.frequency.setValueAtTime(240, now + 0.16);
          err.frequency.linearRampToValueAtTime(125, now + 0.36);
          eGain.gain.setValueAtTime(0.08, now + 0.16);
          eGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
          err.connect(eGain);
          eGain.connect(audioCtx.destination);
          err.start(now + 0.16);
          err.stop(now + 0.39);
        }
      } else if (kind === "rip") {
        // Seam ripper "vzhhhk"
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (kind === "win") {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const t = now + i * 0.085;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.09, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t);
          osc.stop(t + 0.24);
        });
      }
    } catch (_) {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setDirectorMood(mood, tempDurationMs) {
    if (fState.moodTimeoutId) {
      clearTimeout(fState.moodTimeoutId);
      fState.moodTimeoutId = null;
    }
    fState.mood = mood;
    renderDirectorAvatar();

    if (tempDurationMs) {
      fState.moodTimeoutId = setTimeout(() => {
        if (!fState.roundEnded) {
          fState.mood = fState.timeLeft <= 15 ? "panic" : "neutral";
          renderDirectorAvatar();
        }
      }, tempDurationMs);
    }
  }

  function renderDirectorAvatar() {
    const card = document.getElementById("frankDirectorCard");
    const svg = document.getElementById("frankDirectorSvg");
    const moodBadge = document.getElementById("frankMoodBadge");
    if (!svg || !card) return;

    const mood = fState.mood;
    card.dataset.mood = mood;

    const moodLabels = {
      neutral: "В ожидании шедевра",
      panic: "ПАНИКА! Время тает!",
      facepalm: "ФЕЙСПАЛМ ОТ КОШМАРА",
      delight: "ВОСТОРГ! На подиум!"
    };
    if (moodBadge) moodBadge.textContent = moodLabels[mood] || moodLabels.neutral;

    let brows = `<path d="M31 37 Q38 34 44 37" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
                 <path d="M56 37 Q62 34 69 37" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    let eyes = `<circle cx="38" cy="44" r="3" fill="#16202A"/><circle cx="62" cy="44" r="3" fill="#16202A"/>`;
    let mouth = `<path d="M41 61 Q50 64 59 61" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    let extras = "";

    if (mood === "panic") {
      brows = `<path d="M30 33 L44 38" stroke="#C93B33" stroke-width="2.8" stroke-linecap="round"/>
               <path d="M70 33 L56 38" stroke="#C93B33" stroke-width="2.8" stroke-linecap="round"/>`;
      eyes = `<circle cx="38" cy="44" r="5" fill="#fff" stroke="#16202A" stroke-width="1.8"/><circle cx="38" cy="44" r="2" fill="#16202A"/>
              <circle cx="62" cy="44" r="5" fill="#fff" stroke="#16202A" stroke-width="1.8"/><circle cx="62" cy="44" r="2" fill="#16202A"/>`;
      mouth = `<ellipse cx="50" cy="63" rx="6" ry="7" fill="#C93B33" stroke="#16202A" stroke-width="2"/>`;
      extras = `<path d="M78 24 C81 30 82 34 78 36 C74 34 75 30 78 24 Z" fill="#4BA3E3" stroke="#16202A" stroke-width="1.3"/>
                <path d="M21 29 C19 34 18 37 21 39 C24 37 23 34 21 29 Z" fill="#4BA3E3" stroke="#16202A" stroke-width="1.3"/>`;
    } else if (mood === "facepalm") {
      brows = `<path d="M31 38 L44 35" stroke="#16202A" stroke-width="2.5" stroke-linecap="round"/>
               <path d="M56 35 L69 38" stroke="#16202A" stroke-width="2.5" stroke-linecap="round"/>`;
      eyes = `<path d="M33 44 L43 44" stroke="#16202A" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M57 44 L67 44" stroke="#16202A" stroke-width="2.6" stroke-linecap="round"/>`;
      mouth = `<path d="M40 64 Q50 58 60 64" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      // Hand slapping over eyes/forehead
      extras = `<g transform="translate(26, 26)">
                  <path d="M12 30 C8 16 10 4 16 3 C20 3 21 13 21 15 C22 7 25 2 29 3 C33 4 33 14 33 16 C35 9 38 6 41 7 C44 9 43 22 40 31 Z" fill="#F2C8A7" stroke="#16202A" stroke-width="2"/>
                </g>`;
    } else if (mood === "delight") {
      brows = `<path d="M30 33 Q38 28 45 33" stroke="#136A4E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
               <path d="M55 33 Q62 28 70 33" stroke="#136A4E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      eyes = `<path d="M33 44 Q38 39 43 44" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
              <path d="M57 44 Q62 39 67 44" stroke="#16202A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M38 58 Q50 70 62 58 Z" fill="#FAF9F5" stroke="#16202A" stroke-width="2"/>`;
      extras = `<path d="M16 20 L19 25 L24 26 L19 29 L18 34 L15 29 L10 28 L15 25 Z" fill="#F0C239" stroke="#16202A" stroke-width="1"/>
                <path d="M84 18 L86 22 L91 23 L86 26 L85 30 L82 26 L77 25 L82 22 Z" fill="#F0C239" stroke="#16202A" stroke-width="1"/>`;
    }

    svg.innerHTML = `
      <rect x="6" y="6" width="88" height="88" rx="10" fill="${mood === "panic" ? "#fdeceb" : mood === "delight" ? "#dff2ea" : "#ECEAE2"}" stroke="#16202A" stroke-width="2.5"/>
      <!-- Neck & Turtleneck -->
      <path d="M36 74 H64 L74 92 H26 Z" fill="#16202A"/>
      <!-- Scarf -->
      <path d="M34 74 L50 86 L66 74" fill="none" stroke="#F0C239" stroke-width="4" stroke-linejoin="round"/>
      <!-- Face -->
      <ellipse cx="50" cy="48" rx="22" ry="25" fill="#F4CEAF" stroke="#16202A" stroke-width="2.2"/>
      <!-- Stylish Hair & Glasses Rim -->
      <path d="M28 40 C26 22 40 16 54 18 C67 19 73 28 72 40 C66 28 36 27 28 40 Z" fill="#16202A"/>
      <rect x="30" y="39" width="16" height="11" rx="3" fill="none" stroke="#16202A" stroke-width="1.8"/>
      <rect x="54" y="39" width="16" height="11" rx="3" fill="none" stroke="#16202A" stroke-width="1.8"/>
      <line x1="46" y1="44" x2="54" y2="44" stroke="#16202A" stroke-width="1.8"/>
      ${brows}
      ${eyes}
      <path d="M49 48 L47 54 L52 55" fill="none" stroke="#16202A" stroke-width="1.8" stroke-linecap="round"/>
      ${mouth}
      ${extras}
    `;
  }

  function renderPartSvg(partId, round) {
    // Each SVG layer overlays crisply on viewBox="0 0 320 440"
    switch (partId) {
      // ROUND 1 CORRECT
      case "p_epaulettes":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M84 128 L120 112 L124 126 L88 142 Z" fill="#B5915B" stroke="#136A4E" stroke-width="2.4"/>
          <circle cx="115" cy="121" r="3.5" fill="#F0C239" stroke="#16202A" stroke-width="1.4"/>
          <path d="M236 128 L200 112 L196 126 L232 142 Z" fill="#B5915B" stroke="#136A4E" stroke-width="2.4"/>
          <circle cx="205" cy="121" r="3.5" fill="#F0C239" stroke="#16202A" stroke-width="1.4"/>
        </g>`;
      case "p_vent":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M150 286 H170 V346 H150 Z" fill="#C4A26B" stroke="#136A4E" stroke-width="2.2"/>
          <line x1="160" y1="288" x2="160" y2="346" stroke="#16202A" stroke-width="2.6"/>
          <path d="M153 292 L167 292 M153 300 L167 300" stroke="#136A4E" stroke-width="2"/>
          <text x="160" y="362" text-anchor="middle" font-size="10" font-weight="800" fill="#136A4E">ШЛИЦА ✓</text>
        </g>`;
      case "p_tabs":
        return `<g class="frank-part-slap is-ok-part">
          <rect x="44" y="256" width="38" height="12" rx="3" transform="rotate(14 63 262)" fill="#9E7B47" stroke="#136A4E" stroke-width="2.2"/>
          <circle cx="72" cy="264" r="3" fill="#F0C239" stroke="#16202A" stroke-width="1.2"/>
          <rect x="238" y="256" width="38" height="12" rx="3" transform="rotate(-14 257 262)" fill="#9E7B47" stroke="#136A4E" stroke-width="2.2"/>
          <circle cx="248" cy="264" r="3" fill="#F0C239" stroke="#16202A" stroke-width="1.2"/>
        </g>`;
      case "p_gunflap":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M164 128 L216 138 L212 186 C192 192 174 188 164 176 Z" fill="#DFC597" stroke="#136A4E" stroke-width="2.5"/>
          <path d="M168 173 C180 183 196 184 209 180" fill="none" stroke="#136A4E" stroke-width="1.6" stroke-dasharray="4 3"/>
          <circle cx="204" cy="172" r="3.5" fill="#16202A"/>
        </g>`;

      // ROUND 1 TRAPS (absurd!)
      case "t_fly":
        return `<g class="frank-part-slap is-bad-part" transform="rotate(-6 160 175)">
          <path d="M148 134 H172 V216 C172 224 156 226 148 216 Z" fill="#3B4957" stroke="#C93B33" stroke-width="2.6"/>
          <line x1="160" y1="138" x2="160" y2="214" stroke="#F0C239" stroke-width="3" stroke-dasharray="3 2"/>
          <circle cx="160" cy="144" r="4" fill="#F0C239" stroke="#16202A" stroke-width="1.3"/>
        </g>`;
      case "t_jabot":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M132 118 Q144 134 134 150 Q148 160 144 176 Q160 184 176 176 Q172 160 186 150 Q176 134 188 118 Z" fill="#FFFDF8" stroke="#C93B33" stroke-width="2.4"/>
          <path d="M144 128 Q160 146 176 128 M142 148 Q160 164 178 148" fill="none" stroke="#C93B33" stroke-width="1.6"/>
        </g>`;
      case "t_gusset":
        return `<g class="frank-part-slap is-bad-part">
          <polygon points="104,162 120,178 104,198 88,178" fill="#E94E77" stroke="#16202A" stroke-width="2.2"/>
          <polygon points="216,162 232,178 216,198 200,178" fill="#E94E77" stroke="#16202A" stroke-width="2.2"/>
        </g>`;
      case "t_shoulders80":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M46 112 L120 112 L114 146 L42 138 Z" fill="#C93B33" stroke="#16202A" stroke-width="2.6"/>
          <path d="M274 112 L200 112 L206 146 L278 138 Z" fill="#C93B33" stroke="#16202A" stroke-width="2.6"/>
        </g>`;
      case "t_kashkorse":
        return `<g class="frank-part-slap is-bad-part">
          <rect x="88" y="318" width="144" height="32" rx="4" fill="#8C231C" stroke="#16202A" stroke-width="2.5"/>
          <path d="M98 318 V350 M112 318 V350 M126 318 V350 M140 318 V350 M154 318 V350 M168 318 V350 M182 318 V350 M196 318 V350 M210 318 V350 M224 318 V350" stroke="#F0C239" stroke-width="2"/>
        </g>`;
      case "t_flounce":
      case "t_flounce_h":
        const fy = round.base === "trench" ? 326 : 284;
        return `<g class="frank-part-slap is-bad-part">
          <path d="M84 ${fy} Q100 ${fy + 34} 118 ${fy} Q138 ${fy + 36} 160 ${fy} Q182 ${fy + 36} 202 ${fy} Q220 ${fy + 34} 236 ${fy} L244 ${fy + 36} Q215 ${fy + 50} 195 ${fy + 34} Q160 ${fy + 52} 125 ${fy + 34} Q102 ${fy + 50} 76 ${fy + 36} Z" fill="#F9B8C6" stroke="#C93B33" stroke-width="2.4"/>
        </g>`;
      case "t_kangaroo":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M116 210 H204 L214 256 H106 Z" fill="#F0C239" stroke="#C93B33" stroke-width="2.6"/>
          <path d="M116 212 L106 254 M204 212 L214 254" stroke="#16202A" stroke-width="2" stroke-dasharray="4 2"/>
        </g>`;

      // ROUND 2 CORRECT
      case "p_kashkorse_rib":
        return `<g class="frank-part-slap is-ok-part">
          <rect x="96" y="276" width="128" height="22" rx="3" fill="#184C3B" stroke="#47D19E" stroke-width="2.4"/>
          <path d="M106 276 V298 M118 276 V298 M130 276 V298 M142 276 V298 M154 276 V298 M166 276 V298 M178 276 V298 M190 276 V298 M202 276 V298 M214 276 V298" stroke="#9BE5C8" stroke-width="1.7"/>
          <rect x="44" y="250" width="32" height="16" rx="2" transform="rotate(14 60 258)" fill="#184C3B" stroke="#47D19E" stroke-width="2.2"/>
          <rect x="244" y="250" width="32" height="16" rx="2" transform="rotate(-14 260 258)" fill="#184C3B" stroke="#47D19E" stroke-width="2.2"/>
        </g>`;
      case "p_gusset_ok":
        return `<g class="frank-part-slap is-ok-part">
          <polygon points="104,162 117,178 104,196 91,178" fill="#3B8E73" stroke="#7AECC2" stroke-width="2.3"/>
          <polygon points="216,162 229,178 216,196 203,178" fill="#3B8E73" stroke="#7AECC2" stroke-width="2.3"/>
        </g>`;
      case "p_kangaroo_ok":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M118 214 H202 L212 266 H108 Z" fill="#1F5947" stroke="#6CE0B6" stroke-width="2.4"/>
          <line x1="120" y1="218" x2="112" y2="262" stroke="#FAF9F5" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="200" y1="218" x2="208" y2="262" stroke="#FAF9F5" stroke-width="1.6" stroke-dasharray="3 2"/>
        </g>`;
      case "p_biastape":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M126 116 Q160 152 194 116" fill="none" stroke="#F0C239" stroke-width="7" stroke-linecap="round"/>
          <path d="M126 116 Q160 152 194 116" fill="none" stroke="#136A4E" stroke-width="2.2" stroke-dasharray="4 3"/>
        </g>`;

      // ROUND 2 TRAPS
      case "t_welt_tiny":
        return `<g class="frank-part-slap is-bad-part" transform="rotate(8 160 236)">
          <rect x="142" y="232" width="36" height="8" rx="1" fill="#C93B33" stroke="#16202A" stroke-width="2"/>
          <text x="160" y="253" text-anchor="middle" font-size="9" font-weight="800" fill="#C93B33">1 палец!</text>
        </g>`;
      case "t_standcollar":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M128 118 L134 90 L186 90 L192 118 L160 132 Z" fill="#FFFFFF" stroke="#C93B33" stroke-width="2.5"/>
          <circle cx="160" cy="100" r="2.6" fill="#16202A"/>
          <circle cx="160" cy="112" r="2.6" fill="#16202A"/>
        </g>`;
      case "t_selvedge":
        return `<g class="frank-part-slap is-bad-part">
          <rect x="150" y="138" width="20" height="148" fill="#FAF9F5" stroke="#C93B33" stroke-width="2"/>
          <path d="M142 150 H150 M140 166 H150 M143 182 H150 M141 200 H150 M170 158 H180 M170 176 H178 M170 194 H181 M170 218 H179" stroke="#C93B33" stroke-width="2"/>
          <text x="160" y="216" text-anchor="middle" font-size="8" font-weight="800" fill="#C93B33" transform="rotate(-90 160 216)">КРОМКА БРАК</text>
        </g>`;
      case "t_epaulettes_h":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M84 126 L122 110 L125 124 L89 140 Z" fill="#C93B33" stroke="#16202A" stroke-width="2.2"/>
          <path d="M236 126 L198 110 L195 124 L231 140 Z" fill="#C93B33" stroke="#16202A" stroke-width="2.2"/>
        </g>`;
      case "t_vent_h":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M153 262 H167 V308 H153 Z" fill="#FAF9F5" stroke="#C93B33" stroke-width="2.4"/>
          <line x1="160" y1="262" x2="160" y2="308" stroke="#C93B33" stroke-width="2.6"/>
        </g>`;

      // ROUND 3 CORRECT
      case "p_fly_shield":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M160 156 V220 C160 228 148 232 146 220" fill="none" stroke="#47D19E" stroke-width="2.8"/>
          <path d="M150 158 H162 V216 H150 Z" fill="#293642" stroke="#47D19E" stroke-width="1.8"/>
          <line x1="156" y1="162" x2="156" y2="212" stroke="#F0C239" stroke-width="2" stroke-dasharray="3 2"/>
        </g>`;
      case "p_welt_pocket":
        return `<g class="frank-part-slap is-ok-part">
          <!-- Back hip welt pocket cutout badge so user sees back pocket clearly -->
          <rect x="218" y="160" width="66" height="44" rx="4" fill="#FAF9F5" stroke="#136A4E" stroke-width="2.2"/>
          <rect x="228" y="177" width="46" height="7" fill="#136A4E" stroke="#16202A" stroke-width="1.4"/>
          <text x="251" y="198" text-anchor="middle" font-size="8" font-weight="800" fill="#136A4E">СЗАДИ ✓</text>
          <line x1="205" y1="184" x2="218" y2="182" stroke="#136A4E" stroke-width="2" stroke-dasharray="3 2"/>
        </g>`;
      case "p_waistband_loops":
        return `<g class="frank-part-slap is-ok-part">
          <rect x="108" y="132" width="104" height="22" rx="2" fill="#2A3642" stroke="#47D19E" stroke-width="2.4"/>
          <rect x="116" y="129" width="7" height="28" fill="#47D19E" stroke="#16202A" stroke-width="1.4"/>
          <rect x="142" y="129" width="7" height="28" fill="#47D19E" stroke="#16202A" stroke-width="1.4"/>
          <rect x="171" y="129" width="7" height="28" fill="#47D19E" stroke="#16202A" stroke-width="1.4"/>
          <rect x="197" y="129" width="7" height="28" fill="#47D19E" stroke="#16202A" stroke-width="1.4"/>
        </g>`;
      case "p_pleats":
        return `<g class="frank-part-slap is-ok-part">
          <path d="M126 155 L122 200 M136 155 L133 196" stroke="#6CE0B6" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M194 155 L198 200 M184 155 L187 196" stroke="#6CE0B6" stroke-width="2.4" stroke-linecap="round"/>
        </g>`;

      // ROUND 3 TRAPS
      case "t_yoke_knees":
        return `<g class="frank-part-slap is-bad-part" transform="rotate(-4 160 276)">
          <path d="M104 258 H156 L152 292 H102 Z" fill="#F0C239" stroke="#C93B33" stroke-width="2.4"/>
          <path d="M164 258 H216 L218 292 H168 Z" fill="#F0C239" stroke="#C93B33" stroke-width="2.4"/>
        </g>`;
      case "t_rib_cuff":
        return `<g class="frank-part-slap is-bad-part">
          <rect x="102" y="350" width="46" height="22" rx="4" fill="#C93B33" stroke="#16202A" stroke-width="2.2"/>
          <rect x="172" y="350" width="46" height="22" rx="4" fill="#C93B33" stroke="#16202A" stroke-width="2.2"/>
          <path d="M110 350 V372 M120 350 V372 M130 350 V372 M140 350 V372 M180 350 V372 M190 350 V372 M200 350 V372 M210 350 V372" stroke="#FAF9F5" stroke-width="1.6"/>
        </g>`;
      case "t_placket_leg":
        return `<g class="frank-part-slap is-bad-part">
          <rect x="120" y="160" width="16" height="196" fill="#FAF9F5" stroke="#C93B33" stroke-width="2"/>
          ${[172, 194, 216, 238, 260, 282, 304, 326, 344].map((cy) => `<circle cx="128" cy="${cy}" r="3.6" fill="#C93B33"/>`).join("")}
        </g>`;
      case "t_raglan_leg":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M196 132 L276 82 L290 104 L210 156 Z" fill="#D97A54" stroke="#C93B33" stroke-width="2.5"/>
          <rect x="273" y="80" width="16" height="26" transform="rotate(-32 281 93)" fill="#F0C239" stroke="#16202A" stroke-width="1.8"/>
        </g>`;
      case "t_jabot_p":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M142 156 Q132 174 146 186 Q136 202 160 212 Q184 202 174 186 Q188 174 178 156 Z" fill="#FFFDF8" stroke="#C93B33" stroke-width="2.2"/>
        </g>`;
      case "t_hood_p":
        return `<g class="frank-part-slap is-bad-part">
          <path d="M126 132 C108 92 146 72 184 88 C200 96 196 124 186 136 Z" fill="#2C6B57" stroke="#C93B33" stroke-width="2.5"/>
        </g>`;

      // ROUND 4 TRAPS: red QC sticker "МИМО!"
      default:
        if (round.mode === "defect") {
          const hashes = {
            f_pilling: { x: 132, y: 214, rot: -14 },
            f_shine: { x: 184, y: 178, rot: 12 },
            f_shrink: { x: 155, y: 248, rot: -8 },
            f_shade: { x: 112, y: 162, rot: 16 },
            f_rapport: { x: 194, y: 236, rot: -12 },
            f_lining: { x: 148, y: 146, rot: 9 }
          };
          const p = hashes[partId] || { x: 160, y: 200, rot: -10 };
          return `<g class="frank-part-slap is-bad-part" transform="translate(${p.x}, ${p.y}) rotate(${p.rot})">
            <rect x="-32" y="-12" width="64" height="24" rx="3" fill="#C93B33" stroke="#16202A" stroke-width="2"/>
            <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#FAF9F5">МИМО!</text>
          </g>`;
        }
        return "";
    }
  }

  function renderBaseMannequinSvg(round) {
    const pickedSet = new Set(fState.pickedIds);

    // Classic atelier wooden & steel mannequin stand behind clothes
    const stand = `
      <!-- Head & Wooden Finial + Neck -->
      <ellipse cx="160" cy="48" rx="6" ry="8" fill="#8C5E3C" stroke="#16202A" stroke-width="2"/>
      <rect x="148" y="56" width="24" height="22" rx="4" fill="#E6DEC8" stroke="#16202A" stroke-width="2"/>
      <!-- Stand Pole & Base -->
      <line x1="160" y1="300" x2="160" y2="412" stroke="#16202A" stroke-width="6"/>
      <ellipse cx="160" cy="416" rx="46" ry="9" fill="#2A3642" stroke="#16202A" stroke-width="2.2"/>
    `;

    let garmentBase = "";

    if (round.base === "trench") {
      garmentBase = `
        <!-- Trench Coat Silhouette -->
        <path d="M124 114 L74 134 L48 258 L78 266 L98 178 L88 336 H232 L222 178 L242 266 L272 258 L246 134 L196 114 Z" fill="#D7BC8D" stroke="#16202A" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Collar & Lapels -->
        <path d="M126 114 L148 166 L160 150 L172 166 L194 114" fill="#C4A572" stroke="#16202A" stroke-width="2.2"/>
        <!-- Double-breasted buttons & Belt -->
        <rect x="97" y="218" width="126" height="14" fill="#B5915B" stroke="#16202A" stroke-width="2"/>
        <rect x="150" y="216" width="18" height="18" fill="none" stroke="#16202A" stroke-width="2.4"/>
        <circle cx="144" cy="176" r="3.5" fill="#16202A"/><circle cx="176" cy="176" r="3.5" fill="#16202A"/>
        <circle cx="144" cy="198" r="3.5" fill="#16202A"/><circle cx="176" cy="198" r="3.5" fill="#16202A"/>
        <circle cx="144" cy="252" r="3.5" fill="#16202A"/><circle cx="176" cy="252" r="3.5" fill="#16202A"/>
      `;
    } else if (round.base === "hoodie") {
      garmentBase = `
        <!-- Hoodie Base Silhouette -->
        <path d="M124 116 L74 136 L48 252 L78 260 L98 176 L96 286 H224 L222 176 L242 260 L272 252 L246 136 L196 116 Z" fill="#2C6B57" stroke="#16202A" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Hood at back -->
        <path d="M124 116 C114 78 142 66 160 66 C178 66 206 78 196 116 C178 134 142 134 124 116 Z" fill="#215242" stroke="#16202A" stroke-width="2.3"/>
        <path d="M148 128 V162 M172 128 V162" stroke="#FAF9F5" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else if (round.base === "trousers") {
      garmentBase = `
        <!-- Upper Mannequin Bust Indicator (dimmed) -->
        <path d="M126 84 C110 88 106 114 110 136 H210 C214 114 210 88 194 84 Z" fill="#E6DEC8" stroke="#16202A" stroke-width="2"/>
        <!-- Classic Trousers -->
        <path d="M110 136 H210 L218 358 H172 L160 226 L148 358 H102 Z" fill="#34424E" stroke="#16202A" stroke-width="2.6" stroke-linejoin="round"/>
        <line x1="130" y1="164" x2="124" y2="352" stroke="#536675" stroke-width="1.5" stroke-dasharray="5 3"/>
        <line x1="190" y1="164" x2="196" y2="352" stroke="#536675" stroke-width="1.5" stroke-dasharray="5 3"/>
      `;
    } else if (round.base === "jumper") {
      const skewFixed = pickedSet.has("d_skew");
      const needleFixed = pickedSet.has("d_needlecut");
      const dropFixed = pickedSet.has("d_dropped");
      const symFixed = pickedSet.has("d_asymmetry");

      // Right sleeve is skewed longer unless symmetry defect is fixed
      const rightSleevePath = symFixed
        ? "L246 136 L272 252 L242 260 L222 176"
        : "L248 136 L290 296 L256 306 L222 176";

      const stripeAngle = skewFixed ? 0 : -14;
      const stripeStroke = skewFixed ? "#9BE5C8" : "#F0C239";

      garmentBase = `
        <!-- Knit Jumper Silhouette -->
        <path d="M124 116 L74 136 L48 252 L78 260 L98 176 L98 290 H222 L222 176 ${rightSleevePath} Z" fill="#46647B" stroke="#16202A" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="160" cy="116" rx="28" ry="11" fill="#31495C" stroke="#16202A" stroke-width="2.2"/>

        <!-- Knit rows (skewed until fixed!) -->
        <g transform="rotate(${stripeAngle} 160 212)" opacity="0.82">
          <line x1="104" y1="178" x2="216" y2="178" stroke="${stripeStroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
          <line x1="104" y1="202" x2="216" y2="202" stroke="${stripeStroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
          <line x1="104" y1="226" x2="216" y2="226" stroke="${stripeStroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
          <line x1="104" y1="250" x2="216" y2="250" stroke="${stripeStroke}" stroke-width="2.4" stroke-dasharray="6 4"/>
        </g>

        <!-- Defect 1 Marker: Skew -->
        ${
          skewFixed
            ? `<text x="160" y="272" text-anchor="middle" font-size="10" font-weight="800" fill="#7AECC2">РЯДЫ РОВНЫЕ ✓</text>`
            : `<g class="frank-defect-lens">
                 <circle cx="204" cy="216" r="14" fill="rgba(201,59,51,0.18)" stroke="#C93B33" stroke-width="2.6"/>
                 <line x1="214" y1="226" x2="226" y2="238" stroke="#C93B33" stroke-width="3.5" stroke-linecap="round"/>
                 <text x="204" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#FAF9F5">!</text>
               </g>`
        }

        <!-- Defect 2: Needle puncture holes along left armhole -->
        ${
          needleFixed
            ? `<path d="M100 132 L98 178" stroke="#7AECC2" stroke-width="2.4" stroke-dasharray="3 2"/>`
            : `<g>
                 <circle cx="99" cy="136" r="3" fill="#FAF9F5" stroke="#C93B33" stroke-width="1.6"/>
                 <circle cx="98" cy="148" r="3.4" fill="#FAF9F5" stroke="#C93B33" stroke-width="1.6"/>
                 <circle cx="97" cy="160" r="3.2" fill="#FAF9F5" stroke="#C93B33" stroke-width="1.6"/>
                 <circle cx="97" cy="172" r="3" fill="#FAF9F5" stroke="#C93B33" stroke-width="1.6"/>
                 <g class="frank-defect-lens">
                   <circle cx="88" cy="154" r="14" fill="rgba(201,59,51,0.18)" stroke="#C93B33" stroke-width="2.6"/>
                   <line x1="78" y1="164" x2="66" y2="176" stroke="#C93B33" stroke-width="3.5" stroke-linecap="round"/>
                   <text x="88" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#FAF9F5">!</text>
                 </g>
               </g>`
        }

        <!-- Defect 3: Dropped stitches ladder from neckline -->
        ${
          dropFixed
            ? `<path d="M152 130 L152 162" stroke="#7AECC2" stroke-width="2" opacity="0.6"/>`
            : `<g>
                 <rect x="147" y="128" width="10" height="86" fill="#2A3E4E" stroke="#C93B33" stroke-width="1.6"/>
                 ${[136, 146, 156, 166, 176, 186, 196, 206].map((y) => `<line x1="147" y1="${y}" x2="157" y2="${y}" stroke="#FAF9F5" stroke-width="1.8"/>`).join("")}
                 <g class="frank-defect-lens">
                   <circle cx="152" cy="154" r="14" fill="rgba(201,59,51,0.18)" stroke="#C93B33" stroke-width="2.6"/>
                   <line x1="162" y1="164" x2="174" y2="176" stroke="#C93B33" stroke-width="3.5" stroke-linecap="round"/>
                   <text x="152" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#FAF9F5">!</text>
                 </g>
               </g>`
        }

        <!-- Defect 4: Asymmetric right sleeve length -->
        ${
          symFixed
            ? `<text x="256" y="274" text-anchor="middle" font-size="9" font-weight="800" fill="#7AECC2">СИММЕТРИЯ ✓</text>`
            : `<g class="frank-defect-lens">
                 <circle cx="272" cy="296" r="14" fill="rgba(201,59,51,0.22)" stroke="#C93B33" stroke-width="2.6"/>
                 <line x1="282" y1="306" x2="294" y2="318" stroke="#C93B33" stroke-width="3.5" stroke-linecap="round"/>
                 <text x="272" y="300" text-anchor="middle" font-size="11" font-weight="800" fill="#FAF9F5">!</text>
               </g>`
        }
      `;
    }

    const attachments = fState.pickedIds.map((pid) => renderPartSvg(pid, round)).join("");
    return `${stand}${garmentBase}${attachments}`;
  }

  function startRound(idx) {
    stopTimer();
    fState.roundIdx = idx;
    const round = ROUNDS[idx];
    fState.timeLeft = 60;
    fState.pickedIds = [];
    fState.roundEnded = false;
    fState.finishedAll = false;
    fState.shuffledParts = shuffle(round.parts);
    setDirectorMood("neutral");

    renderAll();
    setReactionText(round.introReaction, "neutral");

    fState.timerId = setInterval(() => {
      if (fState.roundEnded) return;
      fState.timeLeft = Math.max(0, fState.timeLeft - 1);
      updateTimerUI();
      if (fState.timeLeft <= 15 && fState.mood === "neutral") {
        setDirectorMood("panic");
      }
      if (fState.timeLeft <= 0) {
        finishCurrentRound(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (fState.timerId) {
      clearInterval(fState.timerId);
      fState.timerId = null;
    }
  }

  function setReactionText(msg, tone) {
    const box = document.getElementById("frankReactionBox");
    const txt = document.getElementById("frankReactionText");
    if (!box || !txt) return;
    txt.textContent = msg;
    box.classList.remove("is-ok", "is-bad", "is-neutral");
    box.classList.add(tone === "ok" ? "is-ok" : tone === "bad" ? "is-bad" : "is-neutral");
  }

  function updateTimerUI() {
    const clock = document.getElementById("frankTimerClock");
    const bar = document.getElementById("frankTimerFill");
    if (clock) {
      const m = Math.floor(fState.timeLeft / 60);
      const s = fState.timeLeft % 60;
      clock.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      clock.classList.toggle("is-urgent", fState.timeLeft <= 15);
    }
    if (bar) {
      bar.style.width = Math.max(0, Math.round((fState.timeLeft / 60) * 100)) + "%";
      bar.classList.toggle("is-urgent", fState.timeLeft <= 15);
    }
  }

  function updateStatsUI() {
    const repVal = document.getElementById("frankRepValue");
    const repFill = document.getElementById("frankRepFill");
    const scorePill = document.getElementById("frankScorePill");
    const mutPill = document.getElementById("frankMutantPill");

    if (repVal) repVal.textContent = `${fState.reputation}%`;
    if (repFill) repFill.style.width = `${fState.reputation}%`;
    if (scorePill) scorePill.textContent = `Счёт: ${fState.score}`;
    if (mutPill) mutPill.textContent = `Мутантов: ${fState.totalMutants}`;
  }

  function handlePickPart(part) {
    if (fState.roundEnded) return;
    if (fState.pickedIds.includes(part.id)) return;

    fState.pickedIds.push(part.id);
    const round = ROUNDS[fState.roundIdx];
    const correctPicked = fState.pickedIds.filter((pid) => {
      const p = round.parts.find((x) => x.id === pid);
      return p && p.correct;
    }).length;

    if (part.correct) {
      fState.score += 25;
      fState.reputation = Math.min(100, fState.reputation + 4);
      playSewingSound("stitch");
      setReactionText(part.okComment, "ok");
      if (correctPicked >= 4) {
        setDirectorMood("delight");
      } else {
        setDirectorMood("delight", 1200);
      }
    } else {
      fState.totalMutants += 1;
      fState.reputation = Math.max(0, fState.reputation - 10);
      playSewingSound("mutant");
      setReactionText(part.comment, "bad");
      setDirectorMood("facepalm", 1800);

      const stage = document.getElementById("frankMannequinStage");
      if (stage) {
        stage.classList.remove("is-mutant-shake");
        void stage.offsetWidth;
        stage.classList.add("is-mutant-shake");
      }
      if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.timurSay === "function") {
        window.QUEST_BRIDGE.timurSay("Ой! Мутант на подиуме!", 2600);
      }
    }

    renderMannequinOnly();
    renderPartsGrid();
    updateStatsUI();

    if (correctPicked >= 4) {
      finishCurrentRound(false);
    }
  }

  function ripAllParts() {
    if (fState.roundEnded) return;
    if (fState.pickedIds.length === 0) {
      setReactionText("Нечего вспарывать — ты ещё ни одной нитки не проложил!", "neutral");
      return;
    }

    playSewingSound("rip");
    fState.timeLeft = Math.max(1, fState.timeLeft - 5);
    const round = ROUNDS[fState.roundIdx];
    if (round.mode === "defect") {
      // In defect mode, keep repaired true defects or reset false stickers? Prompt says reset round parts (−5 sec)
      fState.pickedIds = [];
      setReactionText("Сбросили все отметки ОТК (−5 сек)! Смотри на лупы внимательнее!", "neutral");
    } else {
      fState.pickedIds = [];
      setReactionText("Вжжжик! Всё распорото с манекена (−5 сек). Сшей заново без мутантов!", "neutral");
    }
    setDirectorMood("panic", 1400);
    updateTimerUI();
    renderMannequinOnly();
    renderPartsGrid();
  }

  function finishCurrentRound(byTimeout) {
    if (fState.roundEnded) return;
    fState.roundEnded = true;
    stopTimer();

    const round = ROUNDS[fState.roundIdx];
    const correctPicked = fState.pickedIds.filter((pid) => {
      const p = round.parts.find((x) => x.id === pid);
      return p && p.correct;
    }).length;
    const mutantPicked = fState.pickedIds.length - correctPicked;

    const timeBonus = correctPicked >= 4 ? fState.timeLeft * 2 : 0;
    fState.score += timeBonus;

    if (correctPicked >= 4 && !fState.roundSubmittedCm[round.id]) {
      fState.roundSubmittedCm[round.id] = true;
      if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.addCm === "function") {
        window.QUEST_BRIDGE.addCm(15);
      }
    }

    if (correctPicked >= 4 && mutantPicked === 0) {
      playSewingSound("win");
      setDirectorMood("delight");
      if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.timurSay === "function") {
        window.QUEST_BRIDGE.timurSay("Подиум спасён! Идеально!", 2800);
      }
    } else if (correctPicked >= 4) {
      playSewingSound("win");
      setDirectorMood("delight");
    } else {
      setDirectorMood("facepalm");
    }

    updateStatsUI();

    const banner = document.getElementById("frankRoundBanner");
    const titleEl = document.getElementById("frankBannerTitle");
    const descEl = document.getElementById("frankBannerDesc");
    const nextBtn = document.getElementById("btnFrankNextRound");

    if (byTimeout) {
      titleEl.textContent = "Время вышло — модель выбежала на подиум!";
    } else if (correctPicked >= 4 && mutantPicked === 0) {
      titleEl.textContent = "Подиум в восторге! Идеальный крой (+15 см на ленту)";
    } else if (correctPicked >= 4) {
      titleEl.textContent = "Заказ спасён, но критики заметили пару мутаций (+15 см на ленту)";
    } else {
      titleEl.textContent = "Досрочная сдача полуфабриката на подиум!";
    }

    descEl.textContent = `Собрано верных элементов: ${correctPicked} из 4 · Ошибочных мутаций в раунде: ${mutantPicked} · Бонус за скорость: +${timeBonus} очков.`;
    nextBtn.textContent =
      fState.roundIdx < ROUNDS.length - 1
        ? `Перейти к раунду ${fState.roundIdx + 2} →`
        : "Получить Сертификат Главного Технолога →";

    banner.hidden = false;
    document.getElementById("btnFrankSubmit").disabled = true;
    document.getElementById("btnFrankRipAll").disabled = true;
    renderPartsGrid();
  }

  function renderMannequinOnly() {
    const round = ROUNDS[fState.roundIdx];
    const svg = document.getElementById("frankMannequinSvg");
    if (svg) svg.innerHTML = renderBaseMannequinSvg(round);

    const correctPicked = fState.pickedIds.filter((pid) => {
      const p = round.parts.find((x) => x.id === pid);
      return p && p.correct;
    }).length;
    const countBadge = document.getElementById("frankFoundCounter");
    if (countBadge) {
      countBadge.textContent =
        round.mode === "defect"
          ? `Исправлено дефектов: ${correctPicked} / 4`
          : `Верных деталей: ${correctPicked} / 4`;
    }
  }

  function renderPartsGrid() {
    const round = ROUNDS[fState.roundIdx];
    const grid = document.getElementById("frankPartsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    fState.shuffledParts.forEach((part) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "frank-part-btn";
      const already = fState.pickedIds.includes(part.id);
      if (already) {
        btn.classList.add(part.correct ? "is-picked-ok" : "is-picked-bad");
      }
      btn.disabled = already || fState.roundEnded;
      // Pure terminology text without icons as requested
      btn.textContent = part.label;
      btn.addEventListener("click", () => handlePickPart(part));
      grid.appendChild(btn);
    });
  }

  function renderRoundPills() {
    const pills = document.getElementById("frankRoundPills");
    if (!pills) return;
    pills.innerHTML = "";
    ROUNDS.forEach((r, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "alias-pill-btn" + (idx === fState.roundIdx && !fState.finishedAll ? " is-active" : "");
      b.textContent = `Раунд ${r.roundNum}`;
      b.addEventListener("click", () => {
        if (window.FrankensteinGame) {
          fState.finishedAll = false;
          document.getElementById("frankDesk").hidden = false;
          document.getElementById("frankCertPanel").hidden = true;
          startRound(idx);
        }
      });
      pills.appendChild(b);
    });
  }

  function renderAll() {
    const round = ROUNDS[fState.roundIdx];
    document.getElementById("frankDesk").hidden = fState.finishedAll;
    document.getElementById("frankCertPanel").hidden = !fState.finishedAll;

    renderRoundPills();
    if (fState.finishedAll) return;

    document.getElementById("frankRoundTitle").textContent = round.title;
    document.getElementById("frankTzText").textContent = round.tz;
    document.getElementById("frankDrawerTitle").textContent =
      round.mode === "defect" ? "Каталог дефектов ОТК" : "Ящик с деталями";
    document.getElementById("frankModeLabel").textContent =
      round.mode === "defect" ? "Детектор брака (ОТК)" : "Сборка костюма на манекене";

    document.getElementById("frankRoundBanner").hidden = !fState.roundEnded;
    document.getElementById("btnFrankSubmit").disabled = fState.roundEnded;
    document.getElementById("btnFrankRipAll").disabled = fState.roundEnded;

    updateTimerUI();
    updateStatsUI();
    renderDirectorAvatar();
    renderMannequinOnly();
    renderPartsGrid();
  }

  function showCertificate() {
    stopTimer();
    fState.finishedAll = true;
    playSewingSound("win");
    renderRoundPills();

    document.getElementById("frankDesk").hidden = true;
    document.getElementById("frankCertPanel").hidden = false;

    const rankText =
      fState.totalMutants === 0
        ? "Безупречный гений лекал — ни одного модного мутанта!"
        : fState.totalMutants <= 4
        ? "Антикризисный закройщик — показ спасён с лёгким авангардом!"
        : "Король авангардного эпатажа — критики в шоке, но зал аплодирует стоя!";

    document.getElementById("frankCertRank").textContent = rankText;
    document.getElementById("frankCertScore").textContent = `${fState.score} очков`;
    document.getElementById("frankCertRep").textContent = `${fState.reputation}%`;
    document.getElementById("frankCertMutants").textContent = `${fState.totalMutants} шт.`;
    if (window.QUEST_BRIDGE) {
      if (typeof window.QUEST_BRIDGE.confetti === "function") window.QUEST_BRIDGE.confetti(48);
      if (typeof window.QUEST_BRIDGE.timurSay === "function") {
        window.QUEST_BRIDGE.timurSay("Код ОВЕРЛОК-2026 открыт! Введи его на ленту!", 4500);
      }
    }
  }

  function resetWholeGame() {
    fState.score = 0;
    fState.reputation = 100;
    fState.totalMutants = 0;
    fState.finishedAll = false;
    startRound(0);
  }

  function bindUI() {
    const submitBtn = document.getElementById("btnFrankSubmit");
    const ripBtn = document.getElementById("btnFrankRipAll");
    const nextBtn = document.getElementById("btnFrankNextRound");
    const restartTopBtn = document.getElementById("btnFrankRestartGame");
    const playAgainBtn = document.getElementById("btnFrankPlayAgain");
    const backBtn = document.getElementById("btnFrankBackToGames");

    if (submitBtn) submitBtn.addEventListener("click", () => finishCurrentRound(false));
    if (ripBtn) ripBtn.addEventListener("click", ripAllParts);
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (fState.roundIdx < ROUNDS.length - 1) {
          startRound(fState.roundIdx + 1);
        } else {
          showCertificate();
        }
      });
    }
    if (restartTopBtn) restartTopBtn.addEventListener("click", resetWholeGame);
    if (playAgainBtn) playAgainBtn.addEventListener("click", resetWholeGame);
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.switchGame === "function") {
          window.QUEST_BRIDGE.switchGame("croc", true);
        }
      });
    }
  }

  let initialized = false;

  window.FrankensteinGame = {
    onEnter() {
      if (!initialized) {
        initialized = true;
        bindUI();
        startRound(0);
      } else if (!fState.roundEnded && !fState.finishedAll && !fState.timerId) {
        // Resume timer if paused when user switched tabs
        fState.timerId = setInterval(() => {
          if (fState.roundEnded) return;
          fState.timeLeft = Math.max(0, fState.timeLeft - 1);
          updateTimerUI();
          if (fState.timeLeft <= 15 && fState.mood === "neutral") {
            setDirectorMood("panic");
          }
          if (fState.timeLeft <= 0) {
            finishCurrentRound(true);
          }
        }, 1000);
        renderAll();
      }
    },
    onLeave() {
      stopTimer();
    },
    isPlaying() {
      return !fState.roundEnded && !fState.finishedAll && Boolean(fState.timerId);
    },
    resetAll() {
      if (initialized) {
        fState.roundSubmittedCm = {};
        resetWholeGame();
      }
    }
  };
})();
