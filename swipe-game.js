(function () {
  const SWIPE_SECONDS = 45;

  const SWIPE_CARDS = [
    {
      id: 1,
      isGost: false,
      img: "assets/swipe/s1.jpg",
      text: "Шерстяной свитер оверсайз. Плотная кулирная гладь, ровный петельный столбик. На локте — пропущенная петля с затяжкой 3 мм.",
      hint: "Свидание начнется с распущенного рукава"
    },
    {
      id: 2,
      isGost: true,
      img: "assets/swipe/s2.jpg",
      text: "Вязаное платье миди. Кашкорсе 2х2, ровные швы без пропусков, упругий воротник, кокетка строго по центру.",
      hint: "Идеальный мэтч! Первый сорт"
    },
    {
      id: 3,
      isGost: false,
      img: "assets/swipe/s3.jpg",
      text: "Худи из футера с начёсом. На спине — перекос петельных столбиков более 15 градусов, правый рукав короче левого на 4 см.",
      hint: "Это не асимметрия, это брак кроя"
    },
    {
      id: 4,
      isGost: true,
      img: "assets/swipe/s4.jpg",
      text: "Кардиган на пуговицах из мериноса. Рельефный узор, петли обмётаны плотно, пуговицы пришиты на 4 прокола, без наплыва ниток.",
      hint: "Проверка ОТК пройдена с гордостью"
    },
    {
      id: 5,
      isGost: false,
      img: "assets/swipe/s5.jpg",
      text: "Трикотажный лонгслив. Горловина обработана бейкой, но оверлочный шов по низу пошёл волной, торчат концы цепного стежка.",
      hint: "Оверлок пошёл в пляс, такое на свидание не носят"
    },
    {
      id: 6,
      isGost: true,
      img: "assets/swipe/s6.jpg",
      text: "Плотный джемпер с косами. Переплетение ровное, все косы симметричны, усадка по ГОСТу до 2%, швы плоские без утолщений.",
      hint: "Греет душу и радует мастера цеха"
    },
    {
      id: 7,
      isGost: false,
      img: "assets/swipe/s7.jpg",
      text: "Спортивные брюки из интерлока. Спереди на бедре — локальное разрежение петель (спуск петли), грозящее превратиться в дыру при первом приседе.",
      hint: "Стрелка пошла, отмена свидания"
    },
    {
      id: 8,
      isGost: true,
      img: "assets/swipe/s8.jpg",
      text: "Кроп-топ в рубчик. Эластичное полотно, одинаковая ширина бретелей, швы закрыты, нити закреплены.",
      hint: "Мэтч! Ни одного замечания"
    },
    {
      id: 9,
      isGost: false,
      img: "assets/swipe/s9.jpg",
      text: "Мужской джемпер. На этикетке заявлено 100% хлопок, но полотно скрипит от статики, при растяжении петельный ряд деформируется и не возвращается в форму.",
      hint: "Подделка по составу, ОТК бдит"
    },
    {
      id: 10,
      isGost: true,
      img: "assets/swipe/s10.jpg",
      text: "Трикотажное худи. Нагрудный карман-кенгуру пришит ровно, строчка 4 стежка на 1 см, утяжки капюшона симметричны.",
      hint: "Пакет документов на ГОСТ подписан"
    },
    {
      id: 11,
      isGost: false,
      img: "assets/swipe/s11.jpg",
      text: "Платье-лапша. На швах проймы видны пробивки ткани иглой (дырочки от затупившейся иглы оверлока), петли начинают расползаться.",
      hint: "Игла была тупой, изделие испорчено"
    },
    {
      id: 12,
      isGost: true,
      img: "assets/swipe/s12.jpg",
      text: "Вязаный жилет в гусиную лапку. Раппорт рисунка совпадает на боковых швах, горловина укреплена силиконовой лентой, усадка нулевая.",
      hint: "Татьяна Артуровна ставит зачёт"
    },
    {
      id: 13,
      isGost: false,
      img: "assets/swipe/s13.jpg",
      text: "Футболка оверсайз. Плечевой шов растянут, кокетка ушла в сторону на 3 см, на рукаве пропущен стежок распошивальной машины.",
      hint: "Кокетка ушла — и парень уйдёт"
    },
    {
      id: 14,
      isGost: true,
      img: "assets/swipe/s14.jpg",
      text: "Кардиган крупной вязки. Каждая петля на месте, планка ровная, пуговицы сидят крепко, нити заправлены в изнанку.",
      hint: "Настоящее мастерство трикотажного дела"
    },
    {
      id: 15,
      isGost: false,
      img: "assets/swipe/s15.jpg",
      text: "Трикотажный свитшот. По низу изделия — волнистость шва из-за чрезмерного натяжения нити на оверлоке, ткань съёжилась на 12%.",
      hint: "Свитер сел до состояния детского"
    }
  ];

  let initialized = false;
  let active = false;
  let introSeen = false;
  let idx = 0;
  let correctCount = 0;
  let answeredCount = 0;
  let timeLeft = SWIPE_SECONDS;
  let timerId = null;
  let locked = false;
  let finished = false;
  let pausedByModal = false;

  let swipeAudioCtx = null;
  function playSwipeTone(kind) {
    const bridge = window.QUEST_BRIDGE;
    if (bridge && typeof bridge.isSoundOn === "function" && !bridge.isSoundOn()) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!swipeAudioCtx) swipeAudioCtx = new Ctx();
      const now = swipeAudioCtx.currentTime;
      const osc = swipeAudioCtx.createOscillator();
      const gain = swipeAudioCtx.createGain();
      osc.connect(gain);
      gain.connect(swipeAudioCtx.destination);
      if (kind === "ok") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(740, now + 0.08);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.linearRampToValueAtTime(135, now + 0.18);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      }
    } catch (_) {}
  }

  function el(id) {
    return document.getElementById(id);
  }

  function stopSwipeTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function updateSwipeHud() {
    const cEl = el("swipeCounter");
    const tEl = el("swipeTimer");
    const okEl = el("swipeCorrectPill");
    const barEl = el("swipeMeterFill");

    const shownNum = Math.min(SWIPE_CARDS.length, idx + 1);
    if (cEl) cEl.textContent = `Карточка ${shownNum} из ${SWIPE_CARDS.length}`;
    if (tEl) {
      tEl.textContent = `00:${String(Math.max(0, timeLeft)).padStart(2, "0")}`;
      tEl.classList.toggle("is-urgent", timeLeft <= 10);
    }
    if (okEl) okEl.textContent = `Верно: ${correctCount}`;
    if (barEl) {
      const pct = Math.min(100, Math.round((answeredCount / SWIPE_CARDS.length) * 100));
      barEl.style.width = `${pct}%`;
    }
  }

  function startSwipeTimer() {
    stopSwipeTimer();
    if (finished || timeLeft <= 0) return;
    timerId = setInterval(() => {
      if (!active || pausedByModal || finished) return;
      timeLeft -= 1;
      updateSwipeHud();
      if (timeLeft <= 0) {
        timeLeft = 0;
        finishSwipeGame(true);
      }
    }, 1000);
  }

  function renderCurrentCard() {
    const arena = el("swipeCardArena");
    const summary = el("swipeSummaryPanel");
    const cardEl = el("swipeActiveCard");
    if (summary) summary.hidden = true;
    if (arena) arena.hidden = false;

    const item = SWIPE_CARDS[idx];
    if (!item) {
      finishSwipeGame(false);
      return;
    }

    if (cardEl) {
      cardEl.classList.remove("is-fly-left", "is-fly-right", "is-dragging");
      cardEl.style.transform = "";
    }
    const stampRej = el("swipeStampReject");
    const stampMat = el("swipeStampMatch");
    if (stampRej) stampRej.style.opacity = "0";
    if (stampMat) stampMat.style.opacity = "0";

    const imgEl = el("swipeCardImg");
    const txtEl = el("swipeCardText");
    const hintEl = el("swipeCardHint");
    const fbEl = el("swipeFeedbackBar");

    if (imgEl) {
      imgEl.src = item.img;
      imgEl.alt = item.text;
    }
    if (txtEl) txtEl.textContent = item.text;
    if (hintEl) {
      hintEl.textContent = `Вердикт ОТК: ${item.hint}`;
      hintEl.hidden = true;
    }
    if (fbEl) fbEl.hidden = true;

    locked = false;
    updateSwipeHud();
  }

  function commitSwipe(choseGost) {
    if (locked || finished) return;
    const item = SWIPE_CARDS[idx];
    if (!item) return;
    locked = true;

    const isRight = choseGost === item.isGost;
    answeredCount += 1;
    if (isRight) {
      correctCount += 1;
      playSwipeTone("ok");
    } else {
      playSwipeTone("bad");
    }

    const cardEl = el("swipeActiveCard");
    const stampRej = el("swipeStampReject");
    const stampMat = el("swipeStampMatch");
    if (choseGost) {
      if (stampMat) stampMat.style.opacity = "1";
      if (cardEl) cardEl.classList.add("is-fly-right");
    } else {
      if (stampRej) stampRej.style.opacity = "1";
      if (cardEl) cardEl.classList.add("is-fly-left");
    }

    const fbEl = el("swipeFeedbackBar");
    const hintEl = el("swipeCardHint");
    if (hintEl) hintEl.hidden = false;
    if (fbEl) {
      fbEl.hidden = false;
      fbEl.className = "swipe-feedback-bar " + (isRight ? "is-ok" : "is-err");
      const verdictWord = item.isGost ? "ГОСТ / 1-й сорт" : "БРАК";
      fbEl.textContent = isRight
        ? `✓ Верно (${verdictWord})! ${item.hint}`
        : `✕ Ошибка! На самом деле: ${verdictWord}. ${item.hint}`;
    }

    updateSwipeHud();

    setTimeout(() => {
      if (!active && !finished) {
        locked = false;
        return;
      }
      idx += 1;
      if (idx >= SWIPE_CARDS.length) {
        finishSwipeGame(false);
      } else {
        renderCurrentCard();
      }
    }, 520);
  }

  function finishSwipeGame(byTimeout) {
    stopSwipeTimer();
    finished = true;
    locked = false;

    const arena = el("swipeCardArena");
    const summary = el("swipeSummaryPanel");
    if (arena) arena.hidden = true;
    if (summary) summary.hidden = false;

    const passed = correctCount >= 12;
    const titleEl = el("swipeSummaryTitle");
    const descEl = el("swipeSummaryDesc");

    if (titleEl) {
      titleEl.textContent = passed
        ? "Ты — повелитель оверлока и Тиндера! Экспертиза пройдена!"
        : byTimeout
        ? `Время 45 сек вышло (${correctCount} из ${SWIPE_CARDS.length})`
        : `ОТК просит пересдачу: ${correctCount} из ${SWIPE_CARDS.length}`;
    }

    if (descEl) {
      if (passed) {
        const bridge = window.QUEST_BRIDGE;
        const already = bridge && typeof bridge.isSwipeAwarded === "function" && bridge.isSwipeAwarded();
        if (bridge && !already) {
          if (typeof bridge.markSwipeAwarded === "function") bridge.markSwipeAwarded();
          if (typeof bridge.addCm === "function") bridge.addCm(25);
        }
        if (bridge && typeof bridge.confetti === "function") bridge.confetti(40);
        if (bridge && typeof bridge.timurSay === "function") {
          bridge.timurSay("Мэтч по ГОСТу! +25 см на ленту!", 3800);
        }
        descEl.textContent = already
          ? `Точность экспертизы: ${correctCount} из ${SWIPE_CARDS.length} карточек. Порог 12+ пройден (+25 см уже зачислены на ленту)!`
          : `Точность экспертизы: ${correctCount} из ${SWIPE_CARDS.length} карточек. Порог 12+ пройден — на портновскую ленту добавлено +25 см!`;
      } else {
        descEl.textContent = `Верно разобрано ${correctCount} из ${SWIPE_CARDS.length} карточек. Для победы нужно минимум 12 верных свайпов за 45 секунд — попробуйте ещё раз!`;
      }
    }
    updateSwipeHud();
  }

  function restartDeck() {
    idx = 0;
    correctCount = 0;
    answeredCount = 0;
    timeLeft = SWIPE_SECONDS;
    finished = false;
    locked = false;
    pausedByModal = false;
    renderCurrentCard();
    startSwipeTimer();
  }

  function closeSwipeIntroOverlay() {
    const overlay = el("swipeIntroOverlay");
    const vid = el("swipeIntroVideoEl");
    if (vid) {
      try {
        vid.pause();
      } catch (_) {}
    }
    if (overlay) overlay.hidden = true;
    introSeen = true;
    restartDeck();
  }

  function openSwipeIntroVideo() {
    stopSwipeTimer();
    const overlay = el("swipeIntroOverlay");
    const vid = el("swipeIntroVideoEl");
    const cover = el("swipeIntroPlayCover");
    if (!overlay || !vid) {
      closeSwipeIntroOverlay();
      return;
    }

    overlay.hidden = false;
    if (cover) cover.hidden = true;
    vid.controls = false;
    vid.muted = false;
    try {
      vid.currentTime = 0;
    } catch (_) {}

    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (cover) cover.hidden = false;
      });
    }
  }

  function bindSwipeControlsOnce() {
    if (initialized) return;
    initialized = true;

    const rejBtn = el("btnSwipeReject");
    const matBtn = el("btnSwipeMatch");
    if (rejBtn) rejBtn.addEventListener("click", () => commitSwipe(false));
    if (matBtn) matBtn.addEventListener("click", () => commitSwipe(true));

    const skipBtn = el("btnSwipeSkipIntro");
    if (skipBtn) skipBtn.addEventListener("click", closeSwipeIntroOverlay);

    const forcePlayBtn = el("btnSwipeForcePlay");
    if (forcePlayBtn) {
      forcePlayBtn.addEventListener("click", () => {
        const vid = el("swipeIntroVideoEl");
        const cover = el("swipeIntroPlayCover");
        if (cover) cover.hidden = true;
        if (vid) {
          vid.muted = false;
          vid.play().catch(() => {});
        }
      });
    }

    const vid = el("swipeIntroVideoEl");
    if (vid) {
      vid.addEventListener("ended", closeSwipeIntroOverlay);
      vid.addEventListener("error", closeSwipeIntroOverlay);
    }

    const restartBtn = el("btnSwipeRestart");
    if (restartBtn) restartBtn.addEventListener("click", restartDeck);

    const rewatchBtn = el("btnSwipeRewatchIntro");
    if (rewatchBtn) rewatchBtn.addEventListener("click", openSwipeIntroVideo);

    const backBtn = el("btnSwipeBackGames");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.switchGame === "function") {
          window.QUEST_BRIDGE.switchGame("croc", true);
        }
      });
    }

    // Pointer / Touch Swipe Gestures on the Card
    const cardEl = el("swipeActiveCard");
    if (cardEl) {
      let dragging = false;
      let startX = 0;
      let deltaX = 0;
      const stampRej = el("swipeStampReject");
      const stampMat = el("swipeStampMatch");

      cardEl.addEventListener("pointerdown", (e) => {
        if (locked || finished) return;
        dragging = true;
        startX = e.clientX;
        deltaX = 0;
        cardEl.classList.add("is-dragging");
        if (cardEl.setPointerCapture) {
          try {
            cardEl.setPointerCapture(e.pointerId);
          } catch (_) {}
        }
      });

      cardEl.addEventListener("pointermove", (e) => {
        if (!dragging || locked) return;
        deltaX = e.clientX - startX;
        const rot = deltaX * 0.045;
        cardEl.style.transform = `translate3d(${deltaX}px, 0, 0) rotate(${rot}deg)`;
        const ratio = Math.min(1, Math.abs(deltaX) / 80);
        if (deltaX > 10) {
          if (stampMat) stampMat.style.opacity = String(ratio);
          if (stampRej) stampRej.style.opacity = "0";
        } else if (deltaX < -10) {
          if (stampRej) stampRej.style.opacity = String(ratio);
          if (stampMat) stampMat.style.opacity = "0";
        } else {
          if (stampMat) stampMat.style.opacity = "0";
          if (stampRej) stampRej.style.opacity = "0";
        }
      });

      function endDrag() {
        if (!dragging) return;
        dragging = false;
        cardEl.classList.remove("is-dragging");
        if (deltaX >= 70) {
          commitSwipe(true);
        } else if (deltaX <= -70) {
          commitSwipe(false);
        } else {
          cardEl.style.transform = "";
          if (stampMat) stampMat.style.opacity = "0";
          if (stampRej) stampRej.style.opacity = "0";
        }
      }

      cardEl.addEventListener("pointerup", endDrag);
      cardEl.addEventListener("pointercancel", endDrag);
    }

    document.addEventListener("keydown", (e) => {
      if (!active || locked || finished) return;
      const introOv = el("swipeIntroOverlay");
      if (introOv && !introOv.hidden) return;
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "ArrowLeft") {
        e.preventDefault();
        commitSwipe(false);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        commitSwipe(true);
      }
    });
  }

  window.SwipeGostGame = {
    onEnter() {
      active = true;
      pausedByModal = false;
      bindSwipeControlsOnce();
      if (!introSeen) {
        openSwipeIntroVideo();
      } else {
        renderCurrentCard();
        startSwipeTimer();
      }
    },
    onLeave() {
      active = false;
      stopSwipeTimer();
      const overlay = el("swipeIntroOverlay");
      const vid = el("swipeIntroVideoEl");
      if (vid && !vid.paused) {
        try {
          vid.pause();
        } catch (_) {}
      }
      if (overlay) overlay.hidden = true;
    },
    resetAll() {
      introSeen = false;
      stopSwipeTimer();
      idx = 0;
      correctCount = 0;
      answeredCount = 0;
      timeLeft = SWIPE_SECONDS;
      finished = false;
      locked = false;
      if (active) openSwipeIntroVideo();
    },
    pauseForModal() {
      if (active) pausedByModal = true;
    },
    resumeFromModal() {
      if (active && pausedByModal) {
        pausedByModal = false;
      }
    }
  };
})();
