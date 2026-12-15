(function () {
  const DATA = window.QUEST_DATA;
  const STORAGE_KEY = "trikotazh_croc_state_v2";

  const state = {
    activeGame: "croc", // "croc" | "alias" | "koketka"
    names: DATA.masters.map((m) => m.defaultName),
    cm: 0,
    solvedCards: {},
    streak: 0,
    currentWorkshop: 0,
    currentActor: 0,
    currentAngle: "face",
    deckIndices: [0, 0, 0, 0, 0],
    wordRevealed: false,
    timerPreset: 60,
    timerLeft: 60,
    timerRunning: false,
    timerId: null,
    soundOn: true,
    flyersOn: true,
    holidayOn: true,
    codeRedeemed: false,
    careSolved: {},
    giftsOpened: {},
    diplomaShownOnce: false,
    // Croc Mode 2: Solo
    soloIdx: 0,
    soloSolved: {},
    // Croc Mode 3: Mannequin
    mannequinOrder: [0, 1, 2, 3, 4],
    mannequinPtr: 0,
    mannequinHeadMatched: false,
    mannequinSolved: {},
    // GAME 2: ALIAS-QUIZ
    aliasSubView: "quiz", // "quiz" | "deck"
    aliasShowOptionPhotos: true,
    aliasAutoSpeak: true,
    aliasTabooRevealed: false,
    aliasDeckTabooOpen: {},
    aliasSpeaking: false,
    aliasDeckTopic: "all",
    aliasDeckMaskWords: false,
    aliasDeckUnmaskedIds: {},
    aliasMode: "marathon", // "marathon" (10) | "blitz" (60s) | "endless" (all)
    aliasTopic: "all",
    aliasDeck: [],
    aliasPtr: 0,
    aliasCurrentOptions: [],
    aliasAnswered: false,
    aliasPoints: 0,
    aliasCombo: 0,
    aliasMaxCombo: 1,
    aliasBestScore: 0,
    alias5050Left: 3,
    aliasHintShown: false,
    aliasSpeakerOverride: null,
    aliasHistory: [],
    aliasSolvedGlobal: {},
    aliasBlitzLeft: 60,
    aliasBlitzRunning: false,
    aliasBlitzTimerId: null,
    aliasAutoNextTimeout: null,
    // GAME 3: OPERATION KOKETKA (ROOM 438)
    koketkaBriefingDone: false,
    koketkaStep: 0,
    koketkaLives: 3,
    koketka5050Left: 3,
    koketkaHintsUsed: 0,
    koketkaHintOpen: false,
    koketkaAnswered: false,
    koketkaStatus: "playing", // "playing" | "won" | "lost"
    koketkaCurrentOptions: [],
    koketkaOptionsStepKey: -1,
    koketkaSolvedGlobal: {},
    taAuditSolved: false,
    zavodtsovSolved: false,
    swipeSolved: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("trikotazh_croc_state_v1");
      if (!raw) return;
      const saved = JSON.parse(raw);
      const oldDefaults = ["Артём", "Максим", "Тимур", "Даниил", "Кирилл"];
      if (Array.isArray(saved.names) && saved.names.length === 5) {
        const matchesOldDefaults = saved.names.every((n, i) => n === oldDefaults[i]);
        if (saved.namesVersion !== 3 || matchesOldDefaults) {
          state.names = DATA.masters.map((m) => m.defaultName);
        } else {
          state.names = saved.names.map((n, i) => (n && n.trim() ? n.trim() : DATA.masters[i].defaultName));
        }
      }
      if (typeof saved.cm === "number") state.cm = Math.max(0, saved.cm);
      if (saved.solvedCards && typeof saved.solvedCards === "object") state.solvedCards = saved.solvedCards;
      if (saved.soloSolved && typeof saved.soloSolved === "object") state.soloSolved = saved.soloSolved;
      if (saved.mannequinSolved && typeof saved.mannequinSolved === "object") state.mannequinSolved = saved.mannequinSolved;
      if (saved.aliasSolvedGlobal && typeof saved.aliasSolvedGlobal === "object") state.aliasSolvedGlobal = saved.aliasSolvedGlobal;
      if (saved.koketkaSolvedGlobal && typeof saved.koketkaSolvedGlobal === "object") state.koketkaSolvedGlobal = saved.koketkaSolvedGlobal;
      if (typeof saved.aliasBestScore === "number") state.aliasBestScore = saved.aliasBestScore;
      if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
      if (typeof saved.flyersOn === "boolean") state.flyersOn = saved.flyersOn;
      if (typeof saved.holidayOn === "boolean") state.holidayOn = saved.holidayOn;
      if (typeof saved.codeRedeemed === "boolean") state.codeRedeemed = saved.codeRedeemed;
      if (saved.careSolved && typeof saved.careSolved === "object") state.careSolved = saved.careSolved;
      if (saved.giftsOpened && typeof saved.giftsOpened === "object") state.giftsOpened = saved.giftsOpened;
      if (typeof saved.diplomaShownOnce === "boolean") state.diplomaShownOnce = saved.diplomaShownOnce;
      if (typeof saved.taAuditSolved === "boolean") state.taAuditSolved = saved.taAuditSolved;
      if (typeof saved.zavodtsovSolved === "boolean") state.zavodtsovSolved = saved.zavodtsovSolved;
      if (typeof saved.swipeSolved === "boolean") state.swipeSolved = saved.swipeSolved;
      if (saved.namesVersion !== 3) saveState();
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          namesVersion: 3,
          names: state.names,
          cm: state.cm,
          solvedCards: state.solvedCards,
          soloSolved: state.soloSolved,
          mannequinSolved: state.mannequinSolved,
          aliasSolvedGlobal: state.aliasSolvedGlobal,
          koketkaSolvedGlobal: state.koketkaSolvedGlobal,
          aliasBestScore: state.aliasBestScore,
          soundOn: state.soundOn,
          flyersOn: state.flyersOn,
          holidayOn: state.holidayOn,
          codeRedeemed: state.codeRedeemed,
          careSolved: state.careSolved,
          giftsOpened: state.giftsOpened,
          diplomaShownOnce: state.diplomaShownOnce,
          taAuditSolved: state.taAuditSolved,
          zavodtsovSolved: state.zavodtsovSolved,
          swipeSolved: state.swipeSolved
        })
      );
    } catch (_) {}
  }

  // Web Audio sound effects
  let audioCtx = null;
  function playTone(type) {
    if (!state.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "snip") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.09);
      } else if (type === "win") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === "tick") {
        osc.type = "square";
        osc.frequency.setValueAtTime(880, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.035);
      } else if (type === "buzz") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(130, now + 0.22);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === "alarm") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(880, now + 0.12);
        osc.frequency.setValueAtTime(660, now + 0.22);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      }
    } catch (_) {}
  }

  // Feature 4: Timur Live Reactions & Atelier Confetti
  let timurBubbleTimer = null;
  function triggerTimurReaction(text, ms) {
    const bubbles = document.querySelectorAll(".timur-shout-bubble");
    if (!bubbles.length) return;
    if (timurBubbleTimer) clearTimeout(timurBubbleTimer);
    bubbles.forEach((b) => {
      b.textContent = text;
      b.classList.add("is-excited");
    });
    timurBubbleTimer = setTimeout(() => {
      bubbles.forEach((b) => {
        b.textContent = "Помогите пройти квест!";
        b.classList.remove("is-excited");
      });
    }, ms || 3000);
  }

  function launchAtelierConfetti(count) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div");
    layer.className = "atelier-confetti-layer";
    const glyphs = ["✂", "❄", "★", "●", "✦"];
    const colors = ["#136A4E", "#F0C239", "#C93B33", "#3D246C", "#16202A"];
    const total = count || 42;
    for (let i = 0; i < total; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = glyphs[i % glyphs.length];
      piece.style.left = `${Math.round(Math.random() * 98)}%`;
      piece.style.color = colors[i % colors.length];
      piece.style.fontSize = `${14 + Math.round(Math.random() * 14)}px`;
      piece.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 160)}px`);
      piece.style.animationDuration = `${(1.8 + Math.random() * 1.4).toFixed(2)}s`;
      piece.style.animationDelay = `${(Math.random() * 0.35).toFixed(2)}s`;
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(() => {
      layer.remove();
    }, 3600);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getMasterName(idx) {
    return state.names[idx] || DATA.masters[idx].defaultName;
  }

  function getWorkshopCards(workshopIdx) {
    return DATA.cards.filter((c) => c.workshopIdx === workshopIdx);
  }

  function getRankTitle(cm) {
    if (cm >= 150) return "Главный товаровед ОТК";
    if (cm >= 110) return "Мастер раскройного цеха";
    if (cm >= 70) return "Технолог трикотажа";
    if (cm >= 30) return "Закройщик-эксперт";
    return "Стажёр ателье";
  }

  function addCentimetres(delta) {
    const prev = state.cm;
    state.cm += delta;
    saveState();
    renderMeasuringTape();
    if (prev < 150 && state.cm >= 150 && !state.diplomaShownOnce) {
      state.diplomaShownOnce = true;
      saveState();
      if (state.activeGame === "runner3d") {
        showMobileToast("🏆 150 см набрано! Диплом товароведа ждёт в шапке после забега");
        triggerTimurReaction("150 см! Беги дальше, диплом ждёт в шапке!", 3500);
      } else {
        setTimeout(() => openDiplomaModal(), 450);
      }
    }
  }

  let mobileToastTimer = null;
  function showMobileToast(text) {
    const el = document.getElementById("mobileToast");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    if (mobileToastTimer) clearTimeout(mobileToastTimer);
    mobileToastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  // Switch between Game 1 ("croc"), Game 2 ("alias"), Game 3 ("koketka"), Game 4 ("frank"), Game 5 ("runner3d"), Game 6 ("ta_audit"), Game 7 ("swipe")
  function switchMainGame(gameName, shouldScroll) {
    if (gameName === "alias") {
      state.activeGame = "alias";
    } else if (gameName === "koketka") {
      state.activeGame = "koketka";
    } else if (gameName === "frank") {
      state.activeGame = "frank";
    } else if (gameName === "runner3d") {
      state.activeGame = "runner3d";
    } else if (gameName === "ta_audit") {
      state.activeGame = "ta_audit";
    } else if (gameName === "swipe") {
      state.activeGame = "swipe";
    } else {
      state.activeGame = "croc";
    }

    document.querySelectorAll(".hub-switch-btn, .mob-nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.game === state.activeGame);
    });

    const crocWrap = document.getElementById("crocGameWrapper");
    const aliasSec = document.getElementById("aliasGameSection");
    const koketkaSec = document.getElementById("koketkaGameSection");
    const frankSec = document.getElementById("frankGameSection");
    const runnerSec = document.getElementById("runner3dGameSection");
    const taAuditSec = document.getElementById("taAuditGameSection");
    const swipeSec = document.getElementById("swipeGameSection");

    if (state.activeGame !== "koketka") {
      const kVid = document.getElementById("koketkaVideoEl");
      if (kVid && !kVid.paused) {
        try {
          kVid.pause();
        } catch (_) {}
      }
    }

    if (state.activeGame !== "frank" && window.FrankensteinGame) {
      window.FrankensteinGame.onLeave();
    }
    if (state.activeGame !== "runner3d" && window.Runner3DGame) {
      window.Runner3DGame.onLeave();
    }
    if (state.activeGame !== "ta_audit" && window.TaAuditGame) {
      window.TaAuditGame.onLeave();
    }
    if (state.activeGame !== "swipe" && window.SwipeGostGame) {
      window.SwipeGostGame.onLeave();
    }

    if (state.activeGame === "alias") {
      stopTimer(false);
      crocWrap.hidden = true;
      koketkaSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      aliasSec.hidden = false;
      if (state.aliasDeck.length === 0) {
        startNewAliasRound();
      } else {
        renderAliasStage();
        if (state.aliasSubView === "quiz" && isAliasLiveVisible()) {
          const curCard = state.aliasDeck[state.aliasPtr];
          const spk =
            state.aliasSpeakerOverride !== null ? state.aliasSpeakerOverride : curCard ? curCard.masterIdx : 0;
          if (curCard && state.aliasAutoSpeak && state.soundOn) {
            speakAliasCard(curCard, spk);
          }
        }
      }
      if (shouldScroll) {
        aliasSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (state.activeGame === "koketka") {
      stopTimer(false);
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      crocWrap.hidden = true;
      aliasSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      koketkaSec.hidden = false;
      renderKoketkaUI();
      if (shouldScroll) {
        koketkaSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (state.activeGame === "frank") {
      stopTimer(false);
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      crocWrap.hidden = true;
      aliasSec.hidden = true;
      koketkaSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      if (frankSec) frankSec.hidden = false;
      if (window.FrankensteinGame) window.FrankensteinGame.onEnter();
      if (shouldScroll && frankSec) {
        frankSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (state.activeGame === "runner3d") {
      stopTimer(false);
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      crocWrap.hidden = true;
      aliasSec.hidden = true;
      koketkaSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      if (runnerSec) runnerSec.hidden = false;
      if (window.Runner3DGame) window.Runner3DGame.onEnter();
      if (shouldScroll && runnerSec) {
        runnerSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (state.activeGame === "ta_audit") {
      stopTimer(false);
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      crocWrap.hidden = true;
      aliasSec.hidden = true;
      koketkaSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = false;
      if (window.TaAuditGame) window.TaAuditGame.onEnter();
      if (shouldScroll && taAuditSec) {
        taAuditSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (state.activeGame === "swipe") {
      stopTimer(false);
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      crocWrap.hidden = true;
      aliasSec.hidden = true;
      koketkaSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = false;
      if (window.SwipeGostGame) window.SwipeGostGame.onEnter();
      if (shouldScroll && swipeSec) {
        swipeSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      aliasSec.hidden = true;
      koketkaSec.hidden = true;
      if (frankSec) frankSec.hidden = true;
      if (runnerSec) runnerSec.hidden = true;
      if (taAuditSec) taAuditSec.hidden = true;
      if (swipeSec) swipeSec.hidden = true;
      crocWrap.hidden = false;
      renderCrocStage();
      if (shouldScroll) {
        document.getElementById("questArenaAnchor").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  // Render Top Hero Cast Strip
  function renderHeroCast() {
    const strip = document.getElementById("heroCastStrip");
    strip.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cast-pin" + (idx === state.currentWorkshop ? " is-active" : "");
      btn.innerHTML = `
        <img class="cast-pin-photo" src="${m.images.face}" alt="${escapeHtml(getMasterName(idx))}" />
        <span class="cast-pin-name">${escapeHtml(getMasterName(idx))}</span>
        <span class="cast-pin-role">${escapeHtml(m.workshopShort)}</span>
      `;
      btn.addEventListener("click", () => {
        if (state.activeGame === "alias") {
          state.aliasSpeakerOverride = idx;
          state.currentWorkshop = idx;
          renderHeroCast();
          renderAliasStage();
          if (state.aliasSubView === "quiz" && isAliasLiveVisible() && state.aliasAutoSpeak && state.soundOn) {
            const curCard = state.aliasDeck[state.aliasPtr];
            if (curCard) speakAliasCard(curCard, idx);
          }
        } else {
          selectWorkshop(idx);
        }
        playTone("snip");
      });
      strip.appendChild(btn);
    });

    const activeMaster = DATA.masters[state.currentWorkshop];
    document.getElementById("heroCastSummary").textContent =
      `${getMasterName(state.currentWorkshop)} ведёт «${activeMaster.workshopName}»`;
  }

  // Render 150cm Measuring Tape
  function renderMeasuringTape() {
    const cappedPct = Math.min(100, Math.round((state.cm / 150) * 100));
    const fill = document.getElementById("tapeProgressFill");
    const bar = document.getElementById("tapeProgressBar");
    fill.style.width = Math.max(6, cappedPct) + "%";
    fill.textContent = state.cm + " см";
    bar.setAttribute("aria-valuenow", String(Math.min(150, state.cm)));

    document.getElementById("tapeReadout").textContent =
      `${state.cm} / 150 см · ${getRankTitle(state.cm)}`;
    const headerCmPill = document.getElementById("headerCmPill");
    if (headerCmPill) {
      headerCmPill.textContent = `${state.cm} / 150 см`;
    }

    const stationsEl = document.getElementById("tapeStations");
    stationsEl.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const cards = getWorkshopCards(idx);
      const solvedInWorkshop = cards.filter((c) => state.solvedCards[c.id]).length;
      const isCleared = solvedInWorkshop >= 2 || state.cm >= m.cmRange[1];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className =
        "tape-station-chip" +
        (idx === state.currentWorkshop ? " is-current" : isCleared ? " is-cleared" : "");
      chip.innerHTML = `
        <img class="tape-station-avatar" src="${m.images.avatar}" alt="${escapeHtml(getMasterName(idx))}" />
        <div>
          <span class="tape-station-label">${escapeHtml(getMasterName(idx))}: ${escapeHtml(m.workshopShort)}</span>
          <span class="tape-station-cm">${m.cmRange[0]}–${m.cmRange[1]} см · ${solvedInWorkshop}/${cards.length} лекал</span>
        </div>
      `;
      chip.addEventListener("click", () => {
        switchMainGame("croc", false);
        switchMode("croc");
        selectWorkshop(idx);
        playTone("snip");
      });
      stationsEl.appendChild(chip);
    });
  }

  function selectWorkshop(idx) {
    state.currentWorkshop = idx;
    state.currentActor = idx;
    state.wordRevealed = false;
    stopTimer(true);
    document.getElementById("gostFactBox").hidden = true;
    renderHeroCast();
    renderMeasuringTape();
    renderCrocStage();
  }

  // Render Game 1 / Mode 1: Crocodile Stage
  function renderCrocStage() {
    const actor = DATA.masters[state.currentActor];
    const workshopMaster = DATA.masters[state.currentWorkshop];
    const cards = getWorkshopCards(state.currentWorkshop);
    const cardIdx = state.deckIndices[state.currentWorkshop] % cards.length;
    const card = cards[cardIdx];

    document.getElementById("hostBadgeCode").textContent = actor.badge;
    document.getElementById("hostMainPhoto").src = actor.images[state.currentAngle];
    document.getElementById("hostMainPhoto").alt = getMasterName(state.currentActor);
    document.getElementById("hostNameLine").textContent = getMasterName(state.currentActor);
    document.getElementById("hostRoleLine").textContent =
      `${actor.title} · ${actor.garmentTitle}`;

    const twistEnabled = document.getElementById("chkEnableTwist").checked;
    document.getElementById("hostTwistText").textContent = twistEnabled
      ? actor.twist
      : "Усложнение отключено — классический показ без слов и звуков.";

    const miniWrap = document.getElementById("hostMiniSwitcher");
    miniWrap.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-avatar-btn" + (idx === state.currentActor ? " is-selected" : "");
      b.title = `На подиуме: ${getMasterName(idx)}`;
      b.innerHTML = `<img src="${m.images.avatar}" alt="${escapeHtml(getMasterName(idx))}" />`;
      b.addEventListener("click", () => {
        state.currentActor = idx;
        playTone("snip");
        renderCrocStage();
      });
      miniWrap.appendChild(b);
    });

    document.querySelectorAll(".angle-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.angle === state.currentAngle);
    });

    document.getElementById("liveWorkshopTitle").textContent = workshopMaster.workshopName;
    const solvedTotal = Object.keys(state.solvedCards).length;
    const alreadySolvedMark = state.solvedCards[card.id] ? " (уже отшито)" : "";
    document.getElementById("workshopDeckCount").textContent =
      `Лекало ${cardIdx + 1} из ${cards.length} в цеху${alreadySolvedMark}`;
    document.getElementById("pillSolvedCount").textContent = `Угадано: ${solvedTotal}`;
    document.getElementById("pillStreakCount").textContent = `Серия: ${state.streak}`;

    const twistBonus = twistEnabled ? 5 : 0;
    document.getElementById("cardRewardChip").textContent =
      `Награда: +${card.cmReward + twistBonus} см на ленту`;
    document.getElementById("crocTargetWord").textContent = card.word;
    document.getElementById("crocActIdea").textContent = card.actIdea;
    document.getElementById("crocTabooText").textContent = card.taboo;

    document.getElementById("secretCurtain").hidden = state.wordRevealed;
    document.getElementById("revealedCardContent").hidden = !state.wordRevealed;
    renderTimerDisplay();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimerDisplay() {
    const clock = document.getElementById("timerClock");
    clock.textContent = formatTime(state.timerLeft);
    clock.classList.toggle("is-urgent", state.timerLeft <= 10);

    const btn = document.getElementById("btnTimerToggle");
    btn.textContent = state.timerRunning ? "Пауза" : "Запустить секундомер";
  }

  function startTimer() {
    if (state.timerRunning) return;
    if (state.timerLeft <= 0) state.timerLeft = state.timerPreset;
    state.timerRunning = true;
    document.getElementById("timerStatusText").textContent = "Идёт пантомима — ни слова вслух!";
    renderTimerDisplay();

    state.timerId = setInterval(() => {
      state.timerLeft -= 1;
      if (state.timerLeft <= 5 && state.timerLeft > 0) {
        playTone("tick");
      }
      if (state.timerLeft <= 0) {
        state.timerLeft = 0;
        stopTimer(false);
        playTone("buzz");
        document.getElementById("timerStatusText").textContent = "Время вышло! Финальная догадка зала!";
      }
      renderTimerDisplay();
    }, 1000);
  }

  function stopTimer(resetToPreset) {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerRunning = false;
    if (resetToPreset) {
      state.timerLeft = state.timerPreset;
      document.getElementById("timerStatusText").textContent = "Готов к показу";
    } else if (state.timerLeft > 0) {
      document.getElementById("timerStatusText").textContent = "На паузе";
    }
    renderTimerDisplay();
  }

  function advanceCrocCard(wasGuessed) {
    const cards = getWorkshopCards(state.currentWorkshop);
    const idx = state.deckIndices[state.currentWorkshop] % cards.length;
    const card = cards[idx];
    const twistBonus = document.getElementById("chkEnableTwist").checked ? 5 : 0;

    stopTimer(true);

    if (wasGuessed) {
      playTone("win");
      state.streak += 1;
      const firstTime = !state.solvedCards[card.id];
      state.solvedCards[card.id] = true;
      addCentimetres(firstTime ? card.cmReward + twistBonus : 5);

      const factBox = document.getElementById("gostFactBox");
      document.getElementById("gostFactText").textContent =
        `«${card.word}» — ${card.fact} Следующий выход готовит следующий мастер!`;
      factBox.hidden = false;
      state.currentActor = (state.currentActor + 1) % DATA.masters.length;
    } else {
      playTone("snip");
      state.streak = 0;
      document.getElementById("gostFactBox").hidden = true;
    }

    state.deckIndices[state.currentWorkshop] = (idx + 1) % cards.length;
    state.wordRevealed = false;
    saveState();
    renderMeasuringTape();
    renderCrocStage();
  }

  // Croc Mode 2: Solo Pantomime Decoder
  function renderSoloMode() {
    const item = DATA.soloScenes[state.soloIdx];
    const master = DATA.masters[item.masterIdx];

    document.getElementById("soloActorImg").src = master.images.face;
    document.getElementById("soloActorImg").alt = getMasterName(item.masterIdx);
    document.getElementById("soloActorName").textContent = `${getMasterName(item.masterIdx)} показывает без слов:`;
    document.getElementById("soloActorRole").textContent = master.title;

    document.getElementById("soloStepBadge").textContent =
      `Сценка ${state.soloIdx + 1} из ${DATA.soloScenes.length} · +10 см за разгадку`;
    document.getElementById("soloScoreBadge").textContent =
      `Разгадано: ${Object.keys(state.soloSolved).length} / ${DATA.soloScenes.length}`;

    document.getElementById("soloSceneText").textContent = `«${item.scene}»`;
    document.getElementById("soloQuestionText").textContent = item.question;

    const grid = document.getElementById("soloOptionsGrid");
    grid.innerHTML = "";
    const explainBox = document.getElementById("soloExplainBox");
    explainBox.hidden = true;

    item.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "solo-option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        const allBtns = grid.querySelectorAll("button");
        allBtns.forEach((b) => (b.disabled = true));

        if (optIdx === item.answer) {
          btn.classList.add("is-correct");
          playTone("win");
          if (!state.soloSolved[state.soloIdx]) {
            state.soloSolved[state.soloIdx] = true;
            addCentimetres(10);
          }
          document.getElementById("soloExplainText").textContent = `Точно в шов! ${item.explain}`;
        } else {
          btn.classList.add("is-wrong");
          allBtns[item.answer].classList.add("is-correct");
          playTone("buzz");
          document.getElementById("soloExplainText").textContent =
            `Мимо строчки! Правильный ответ — «${item.options[item.answer]}». ${item.explain}`;
        }
        document.getElementById("soloScoreBadge").textContent =
          `Разгадано: ${Object.keys(state.soloSolved).length} / ${DATA.soloScenes.length}`;
        saveState();
        explainBox.hidden = false;
      });
      grid.appendChild(btn);
    });
  }

  // Croc Mode 3: Headless Mannequin Lab & Lookbook
  function renderMannequinChallenge() {
    const targetIdx = state.mannequinOrder[state.mannequinPtr];
    const master = DATA.masters[targetIdx];

    document.getElementById("mannequinRoundReadout").textContent =
      `Образец ${state.mannequinPtr + 1} из ${DATA.masters.length}`;
    document.getElementById("mannequinBodyImg").src = master.images.front;

    const badge = document.getElementById("attachedHeadBadge");
    badge.hidden = !state.mannequinHeadMatched;
    document.getElementById("attachedHeadImg").src = master.images.avatar;

    const headStrip = document.getElementById("headPickerStrip");
    headStrip.innerHTML = "";

    DATA.masters.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "head-choice-btn" +
        (state.mannequinHeadMatched && idx === targetIdx ? " is-matched" : "");
      btn.disabled = state.mannequinHeadMatched;
      btn.innerHTML = `
        <img src="${m.images.avatar}" alt="${escapeHtml(getMasterName(idx))}" />
        <span>${escapeHtml(getMasterName(idx))}</span>
      `;
      btn.addEventListener("click", () => {
        if (idx === targetIdx) {
          state.mannequinHeadMatched = true;
          playTone("win");
          renderMannequinChallenge();
        } else {
          btn.classList.add("is-mismatch");
          playTone("buzz");
        }
      });
      headStrip.appendChild(btn);
    });

    const quizBlock = document.getElementById("mannequinQuizBlock");
    const toast = document.getElementById("mannequinResultToast");
    toast.hidden = true;

    if (!state.mannequinHeadMatched) {
      quizBlock.hidden = true;
      return;
    }

    quizBlock.hidden = false;
    document.getElementById("mannequinQuizPrompt").textContent =
      `Шаг 2. Голова на месте (${getMasterName(targetIdx)})! ${master.quizQuestion}`;

    const optWrap = document.getElementById("mannequinQuizOptions");
    optWrap.innerHTML = "";
    master.quizOptions.forEach((opt, optIdx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "solo-option-btn";
      b.textContent = opt;
      b.addEventListener("click", () => {
        const all = optWrap.querySelectorAll("button");
        all.forEach((el) => (el.disabled = true));
        if (optIdx === master.quizAnswer) {
          b.classList.add("is-correct");
          playTone("win");
          if (!state.mannequinSolved[master.id]) {
            state.mannequinSolved[master.id] = true;
            addCentimetres(15);
          }
          document.getElementById("mannequinResultText").textContent =
            `Экспертиза принята! ${master.garmentTitle}: ${master.constructionNote}`;
        } else {
          b.classList.add("is-wrong");
          all[master.quizAnswer].classList.add("is-correct");
          playTone("buzz");
          document.getElementById("mannequinResultText").textContent =
            `Точный вывод ОТК: ${master.quizOptions[master.quizAnswer]}. ${master.constructionNote}`;
        }
        saveState();
        toast.hidden = false;
      });
      optWrap.appendChild(b);
    });
  }

  function renderTeamLookbook() {
    const grid = document.getElementById("teamLookbookGrid");
    grid.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const article = document.createElement("article");
      article.className = "lookbook-card";
      article.innerHTML = `
        <div class="lookbook-card-head">
          <div>
            <h3 style="font-family: var(--font-display); font-size: 1rem; margin: 0;">${escapeHtml(getMasterName(idx))}</h3>
            <span style="font-size: 0.82rem; color: var(--muted);">${escapeHtml(m.title)}</span>
          </div>
          <span class="lot-code">${escapeHtml(m.badge)}</span>
        </div>
        <img class="triptych-preview" src="${m.images.full}" alt="Три ракурса образа: ${escapeHtml(getMasterName(idx))}" loading="lazy" />
        <div class="spec-table">
          <div class="spec-row"><strong>Комплект:</strong> ${escapeHtml(m.garmentTitle)}</div>
          <div class="spec-row"><strong>Товарная группа:</strong> ${escapeHtml(m.garmentGroup)}</div>
          <div class="spec-row"><strong>Материал и переплетение:</strong> ${escapeHtml(m.fabricSpec)}</div>
          <div class="spec-row"><strong>Конструкция и посадка:</strong> ${escapeHtml(m.constructionNote)}</div>
        </div>
      `;
      grid.appendChild(article);
    });
  }

  function switchMode(mode) {
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.dataset.mode === mode);
    });
    document.getElementById("panel-croc").hidden = mode !== "croc";
    document.getElementById("panel-solo").hidden = mode !== "solo";
    document.getElementById("panel-mannequin").hidden = mode !== "mannequin";

    if (mode !== "croc") stopTimer(false);
    if (mode === "solo") renderSoloMode();
    if (mode === "mannequin") {
      renderMannequinChallenge();
      renderTeamLookbook();
    }
  }

  // =========================================================================
  // GAME 2: PHONETIC ARTICULATION FACE RIG, EXPRESSIVE PROSODY & ALIAS ENGINE
  // =========================================================================
  const FACE_RIGS = [
    { mouthCx: 164, mouthY: 258, mouthRx: 44, chinY: 320, eyeY: 190, leftEyeX: 132, rightEyeX: 198, eyeRx: 18, neckY: 326, skin: "#dfb499", pitch: 1.03, rate: 1.02 },
    { mouthCx: 168, mouthY: 256, mouthRx: 44, chinY: 314, eyeY: 188, leftEyeX: 134, rightEyeX: 202, eyeRx: 18, neckY: 322, skin: "#dfb297", pitch: 0.98, rate: 1.00 },
    { mouthCx: 167, mouthY: 252, mouthRx: 36, chinY: 308, eyeY: 180, leftEyeX: 134, rightEyeX: 200, eyeRx: 18, neckY: 316, skin: "#d5a587", pitch: 0.94, rate: 0.97 },
    { mouthCx: 166, mouthY: 244, mouthRx: 34, chinY: 292, eyeY: 174, leftEyeX: 134, rightEyeX: 198, eyeRx: 17, neckY: 300, skin: "#deb49c", pitch: 1.05, rate: 1.04 },
    { mouthCx: 168, mouthY: 294, mouthRx: 38, chinY: 354, eyeY: 204, leftEyeX: 128, rightEyeX: 206, eyeRx: 20, neckY: 362, skin: "#e2b69d", pitch: 0.96, rate: 0.99 }
  ];

  function charToViseme(ch) {
    const c = (ch || "").toLowerCase();
    if ("ая".includes(c)) return { openY: 0.92, widthX: 1.06, round: 0.1, upperLift: 0.55 };
    if ("оё".includes(c)) return { openY: 0.72, widthX: 0.68, round: 0.92, upperLift: 0.3 };
    if ("ую".includes(c)) return { openY: 0.48, widthX: 0.56, round: 1.0, upperLift: 0.25 };
    if ("иеэы".includes(c)) return { openY: 0.42, widthX: 1.22, round: 0.0, upperLift: 0.5 };
    if ("бпм".includes(c)) return { openY: 0.02, widthX: 0.94, round: 0.12, upperLift: 0.0 };
    if ("вф".includes(c)) return { openY: 0.15, widthX: 0.98, round: 0.08, upperLift: 0.42 };
    if (/[а-яa-z0-9]/i.test(c)) return { openY: 0.3, widthX: 1.02, round: 0.22, upperLift: 0.22 };
    return { openY: 0.06, widthX: 1.0, round: 0.0, upperLift: 0.05 };
  }

  const TalkingFaceRig = (function () {
    const faceImages = DATA.masters.map((m) => {
      const img = new Image();
      img.src = m.images.face;
      return img;
    });

    let activeIdx = 0;
    let speaking = false;
    let phraseText = "";
    let phraseEmphasis = 0.5;
    let charCursor = 0;
    let lastCursorAdvanceAt = 0;
    let nodPulseUntil = 0;

    let curOpenY = 0;
    let curWidthX = 1.0;
    let curRound = 0;
    let curUpperLift = 0;
    let curBrowLift = 0;

    let nextBlinkAt = performance.now() + 2600;
    let blinkUntil = 0;
    let rafStarted = false;

    const reducedMotionQuery =
      typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    function isAliasLiveCanvasVisible() {
      const aliasSec = document.getElementById("aliasGameSection");
      const quizWs = document.getElementById("aliasQuizWorkspace");
      return !!(aliasSec && !aliasSec.hidden && quizWs && !quizWs.hidden);
    }

    function drawFrame(now) {
      requestAnimationFrame(drawFrame);
      const canvas = document.getElementById("aliasFaceCanvas");
      if (!canvas) return;
      const img = faceImages[activeIdx];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      if (!isAliasLiveCanvasVisible() && curOpenY < 0.01 && !speaking) return;

      const ctx = canvas.getContext("2d");
      const rig = FACE_RIGS[activeIdx] || FACE_RIGS[0];
      const W = canvas.width;
      const H = canvas.height;
      const reduceMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;

      // Natural blinking
      if (now >= nextBlinkAt) {
        blinkUntil = now + 135;
        nextBlinkAt = now + 3100 + Math.random() * 1900;
      }
      const blinkAmt = now < blinkUntil ? 1 - Math.abs((blinkUntil - now) / 135 - 0.5) * 2 : 0;

      // Advance Russian phoneme cursor smoothly (~85ms per char) while speaking
      let targetViseme = { openY: 0, widthX: 1.0, round: 0, upperLift: 0 };
      let targetBrowLift = 0;
      if (speaking) {
        if (phraseText.length > 0) {
          if (now - lastCursorAdvanceAt >= 85) {
            lastCursorAdvanceAt = now;
            charCursor = (charCursor + 1) % phraseText.length;
          }
          targetViseme = charToViseme(phraseText[charCursor]);
          const emphasisBoost = phraseEmphasis > 0.65 ? 1.08 : 1.0;
          targetViseme = {
            openY: Math.min(1, targetViseme.openY * emphasisBoost),
            widthX: targetViseme.widthX,
            round: targetViseme.round,
            upperLift: targetViseme.upperLift
          };
        } else {
          const wave = Math.abs(Math.sin(now * 0.017) * 0.6 + Math.sin(now * 0.031 + 1.1) * 0.4);
          targetViseme = { openY: 0.16 + wave * 0.68, widthX: 1.0, round: 0.2, upperLift: 0.25 };
        }
        targetBrowLift =
          phraseEmphasis * 1.9 + (targetViseme.openY > 0.55 ? 0.9 : 0.25) * (0.6 + 0.4 * Math.sin(now * 0.006));
      }

      // Smooth interpolation between visemes
      const k = speaking ? 0.38 : 0.26;
      curOpenY += (targetViseme.openY - curOpenY) * k;
      curWidthX += (targetViseme.widthX - curWidthX) * 0.34;
      curRound += (targetViseme.round - curRound) * 0.34;
      curUpperLift += (targetViseme.upperLift - curUpperLift) * 0.34;
      curBrowLift += (targetBrowLift - curBrowLift) * 0.16;

      if (!speaking && curOpenY < 0.005) curOpenY = 0;

      ctx.clearRect(0, 0, W, H);

      // Subtle head tilt, emphasis nod & natural breathing pivoted around neck
      let rot = 0;
      let ty = 0;
      if (!reduceMotion) {
        if (speaking) {
          const nodBoost = now < nodPulseUntil ? Math.sin(((nodPulseUntil - now) / 360) * Math.PI) * 2.2 : 0;
          rot = Math.sin(now * 0.0038) * (0.015 + phraseEmphasis * 0.01) + Math.sin(now * 0.0082) * 0.006;
          ty = Math.sin(now * 0.0075) * 1.9 + nodBoost;
        } else {
          rot = Math.sin(now * 0.0014) * 0.005;
          ty = Math.sin(now * 0.0022) * 1.1;
        }
      }

      ctx.save();
      ctx.translate(rig.mouthCx, rig.neckY);
      ctx.rotate(rot);
      ctx.translate(-rig.mouthCx, -rig.neckY + ty);

      // 1. Base portrait (cropped 338x422 from 338x576)
      ctx.drawImage(img, 0, 0, 338, 422, 0, 0, W, H);

      // 2. Expressive eyebrow lift on emphasized phrases / open vowels
      if (!reduceMotion && curBrowLift > 0.15) {
        const browTop = Math.max(0, rig.eyeY - 27);
        const browH = 16;
        const browX = Math.max(0, rig.leftEyeX - rig.eyeRx - 8);
        const browW = Math.min(338 - browX, rig.rightEyeX + rig.eyeRx + 8 - browX);
        if (browW > 20) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(
            (rig.leftEyeX + rig.rightEyeX) * 0.5,
            browTop + browH * 0.5 - curBrowLift * 0.4,
            browW * 0.5,
            browH * 0.55,
            0,
            0,
            Math.PI * 2
          );
          ctx.clip();
          ctx.drawImage(img, browX, browTop, browW, browH, browX, browTop - curBrowLift, browW, browH);
          ctx.restore();
        }
      }

      // 3. Blinking eyelids
      if (blinkAmt > 0.08) {
        ctx.save();
        ctx.fillStyle = rig.skin;
        ctx.globalAlpha = Math.min(0.95, blinkAmt);
        const lidH = Math.max(2, blinkAmt * 11);
        [rig.leftEyeX, rig.rightEyeX].forEach((ex) => {
          ctx.beginPath();
          ctx.ellipse(ex, rig.eyeY - 4 + lidH * 0.45, rig.eyeRx, lidH * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(55, 32, 22, 0.45)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(ex - rig.eyeRx * 0.85, rig.eyeY - 1 + lidH * 0.45);
          ctx.quadraticCurveTo(ex, rig.eyeY + 3 + lidH * 0.5, ex + rig.eyeRx * 0.85, rig.eyeY - 1 + lidH * 0.45);
          ctx.stroke();
        });
        ctx.restore();
      }

      // 4. Multi-viseme phonetic articulation (upper lip + oral cavity + 8-strip elastic jaw/chin warp)
      if (curOpenY > 0.02 || Math.abs(curWidthX - 1.0) > 0.04) {
        const jawDrop = curOpenY * 8.2;
        const cavityH = curOpenY * 6.8;
        const cavityW = rig.mouthRx * 0.54 * curWidthX;
        const cavityY = rig.mouthY + curOpenY * 1.9;

        // 4a. Tapered oral cavity + upper teeth + warm tongue tone
        if (curOpenY > 0.03) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(rig.mouthCx - cavityW, rig.mouthY + 1);
          ctx.quadraticCurveTo(rig.mouthCx, rig.mouthY - cavityH * 0.32, rig.mouthCx + cavityW, rig.mouthY + 1);
          ctx.quadraticCurveTo(rig.mouthCx, rig.mouthY + cavityH * 1.88, rig.mouthCx - cavityW, rig.mouthY + 1);
          ctx.closePath();

          const cavGrad = ctx.createRadialGradient(rig.mouthCx, cavityY, 2, rig.mouthCx, cavityY, Math.max(8, cavityW));
          cavGrad.addColorStop(0, "#260e0e");
          cavGrad.addColorStop(0.74, "#4b1d1d");
          cavGrad.addColorStop(1, "rgba(75, 29, 29, 0.2)");
          ctx.fillStyle = cavGrad;
          ctx.fill();

          ctx.clip();
          if (curOpenY > 0.22 && curRound < 0.7) {
            ctx.fillStyle = "rgba(244, 240, 232, 0.78)";
            ctx.fillRect(
              rig.mouthCx - cavityW * 0.58,
              rig.mouthY - 1,
              cavityW * 1.16,
              Math.min(3.6, cavityH * 0.56)
            );
          }
          if (curOpenY > 0.42) {
            ctx.fillStyle = "rgba(175, 86, 86, 0.45)";
            ctx.beginPath();
            ctx.ellipse(rig.mouthCx, cavityY + cavityH * 0.6, cavityW * 0.45, cavityH * 0.35, 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // 4b. Upper-lip lift + horizontal pucker/widen articulation
        const upperShiftY = curUpperLift * 2.6;
        const upperScaleX = 1 + (curWidthX - 1) * 0.14;
        const upX = Math.max(0, rig.mouthCx - rig.mouthRx - 12);
        const upW = Math.min(338 - upX, (rig.mouthRx + 12) * 2);
        const upY = Math.max(0, rig.mouthY - 14);
        const upH = 15;
        if (upW > 10) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(rig.mouthCx, rig.mouthY - 6 - upperShiftY * 0.5, (rig.mouthRx + 8) * upperScaleX, 8, 0, 0, Math.PI * 2);
          ctx.clip();
          const dstW = upW * upperScaleX;
          const dstX = rig.mouthCx - (rig.mouthCx - upX) * upperScaleX;
          ctx.drawImage(img, upX, upY, upW, upH, dstX, upY - upperShiftY, dstW, upH);
          ctx.restore();
        }

        // 4c. Elastic 8-strip lower-face warp (mouthY -> neckY) so chin drops cleanly while neck stays anchored
        const patchX = Math.max(0, rig.mouthCx - rig.mouthRx - 18);
        const patchW = Math.min(338 - patchX, (rig.mouthRx + 18) * 2);
        const startY = rig.mouthY;
        const endY = Math.min(422, rig.neckY + 6);
        const totalH = endY - startY;

        if (patchW > 10 && totalH > 16) {
          const strips = 8;
          const stripH = totalH / strips;
          const cx = rig.mouthCx;
          const cornerY = rig.mouthY + 1;
          const botY = endY + jawDrop * 0.15;
          const halfW = rig.mouthRx + 14;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx - cavityW - 3, cornerY);
          ctx.quadraticCurveTo(cx, rig.mouthY + jawDrop * 1.15, cx + cavityW + 3, cornerY);
          ctx.quadraticCurveTo(cx + halfW, (cornerY + botY) * 0.5, cx + halfW * 0.62, botY - 6);
          ctx.quadraticCurveTo(cx, botY + 2, cx - halfW * 0.62, botY - 6);
          ctx.quadraticCurveTo(cx - halfW, (cornerY + botY) * 0.5, cx - cavityW - 3, cornerY);
          ctx.closePath();
          ctx.clip();

          for (let s = 0; s < strips; s++) {
            const t = s / strips;
            const ease = (1 - t) * (1 - t * 0.35);
            const dy = jawDrop * ease;
            const scaleX = 1 + (curWidthX - 1) * 0.16 * (1 - t * 0.7);
            const srcY = startY + s * stripH;
            const dstW = patchW * scaleX;
            const dstX = cx - (cx - patchX) * scaleX;
            ctx.drawImage(img, patchX, srcY, patchW, stripH + 1.2, dstX, srcY + dy, dstW, stripH + 1.6);
          }
          ctx.restore();
        }
      }

      ctx.restore();
    }

    function ensureStarted() {
      if (rafStarted) return;
      rafStarted = true;
      requestAnimationFrame(drawFrame);
    }

    return {
      setSpeaker(idx) {
        activeIdx = idx;
        ensureStarted();
      },
      setSpeaking(isSpeaking) {
        speaking = !!isSpeaking;
        if (!speaking) {
          phraseText = "";
          charCursor = 0;
        }
        ensureStarted();
      },
      setPhraseText(text, emphasis) {
        phraseText = text || "";
        phraseEmphasis = typeof emphasis === "number" ? emphasis : 0.5;
        charCursor = 0;
        lastCursorAdvanceAt = performance.now();
        if (phraseEmphasis >= 0.65) {
          nodPulseUntil = performance.now() + 360;
        }
        ensureStarted();
      },
      onCharIndex(idx) {
        if (typeof idx === "number" && idx >= 0 && idx < phraseText.length) {
          charCursor = idx;
          lastCursorAdvanceAt = performance.now();
        }
      }
    };
  })();

  function isAliasLiveVisible() {
    const introGate = document.getElementById("introGate");
    const aliasSec = document.getElementById("aliasGameSection");
    return !!(introGate && introGate.hidden && aliasSec && !aliasSec.hidden);
  }

  let aliasSpeechWatchdogId = null;
  let aliasPhrasePauseId = null;
  let aliasCurrentUtterance = null;
  let aliasSpeechSessionId = 0;
  let cachedVoices = [];

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    cachedVoices = window.speechSynthesis.getVoices() || [];
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    };
  }

  function pickRussianVoice(speakerIdx) {
    const voices =
      cachedVoices.length > 0
        ? cachedVoices
        : "speechSynthesis" in window
          ? window.speechSynthesis.getVoices() || []
          : [];
    const ru = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("ru"));
    if (ru.length === 0) return null;

    const scoreVoice = (v) => {
      let s = 0;
      if (/online.*natural|neural|google русский/i.test(v.name)) s += 50;
      if (/dmitry|pavel|yuri|maxim|male/i.test(v.name)) s += 20;
      if (/microsoft/i.test(v.name)) s += 5;
      return s;
    };

    const sorted = ru.slice().sort((a, b) => scoreVoice(b) - scoreVoice(a));
    // Alternate between top Russian voices if more than one high-quality voice is available
    if (sorted.length > 1 && typeof speakerIdx === "number" && scoreVoice(sorted[1]) >= 20) {
      return sorted[speakerIdx % Math.min(2, sorted.length)];
    }
    return sorted[0];
  }

  function splitExpressivePhrases(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];

    // First split along sentence-ending or clause punctuation keeping punctuation attached
    const rawParts = raw.split(/(?<=[.!?:;—])\s+/);
    const expanded = [];

    rawParts.forEach((part) => {
      const clean = part.trim();
      if (!clean) return;
      if (clean.length > 68 && clean.includes(",")) {
        const subParts = clean.split(/(?<=,)\s+/);
        let buf = "";
        subParts.forEach((sp) => {
          if (buf && (buf + " " + sp).length > 68) {
            expanded.push(buf.trim());
            buf = sp;
          } else {
            buf = buf ? buf + " " + sp : sp;
          }
        });
        if (buf.trim()) expanded.push(buf.trim());
      } else {
        expanded.push(clean);
      }
    });

    const total = expanded.length;
    return expanded.map((phrase, idx) => {
      const isLast = idx === total - 1;
      const lastChar = phrase[phrase.length - 1];
      let pitchDelta = (idx % 2 === 0 ? 0.025 : -0.02);
      let rateDelta = 0;
      let emphasis = 0.45;
      let pauseAfter = 140;

      if (lastChar === "!") {
        pitchDelta = 0.08;
        rateDelta = 0.03;
        emphasis = 1.0;
        pauseAfter = 160;
      } else if (lastChar === "?") {
        pitchDelta = 0.11;
        rateDelta = -0.04;
        emphasis = 0.9;
        pauseAfter = 180;
      } else if (lastChar === ":" || lastChar === "—") {
        pitchDelta = 0.04;
        rateDelta = -0.02;
        emphasis = 0.7;
        pauseAfter = 190;
      } else if (isLast) {
        pitchDelta = -0.04;
        rateDelta = -0.02;
        emphasis = 0.55;
        pauseAfter = 0;
      }

      return { text: phrase, pitchDelta, rateDelta, emphasis, pauseAfter };
    });
  }

  function updateSpeakingUI(isSpeaking, speakerIdx) {
    state.aliasSpeaking = isSpeaking;
    TalkingFaceRig.setSpeaking(isSpeaking);

    const pill = document.getElementById("aliasSpeakingPill");
    const label = document.getElementById("aliasSpeakingLabel");
    const clueCard = document.getElementById("aliasClueCard");
    const speakBtn = document.getElementById("btnAliasSpeakNow");

    if (pill) pill.hidden = !isSpeaking;
    if (label && typeof speakerIdx === "number") {
      label.textContent = `Говорит ${getMasterName(speakerIdx)}...`;
    }
    if (clueCard) clueCard.classList.toggle("is-talking", isSpeaking);
    if (speakBtn) {
      speakBtn.textContent = isSpeaking ? "Остановить речь" : "Озвучить карточку";
      speakBtn.classList.toggle("is-speaking", isSpeaking);
    }
  }

  function stopAliasSpeech() {
    aliasSpeechSessionId += 1;
    if (aliasSpeechWatchdogId) {
      clearTimeout(aliasSpeechWatchdogId);
      aliasSpeechWatchdogId = null;
    }
    if (aliasPhrasePauseId) {
      clearTimeout(aliasPhrasePauseId);
      aliasPhrasePauseId = null;
    }
    aliasCurrentUtterance = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    updateSpeakingUI(false);
  }

  function speakAliasCard(card, speakerIdx) {
    if (!card) return;
    stopAliasSpeech();

    const sessionId = aliasSpeechSessionId;
    const idx = typeof speakerIdx === "number" ? speakerIdx : card.masterIdx;
    const rig = FACE_RIGS[idx] || FACE_RIGS[0];
    const phrases = splitExpressivePhrases(card.clue);
    if (phrases.length === 0) return;

    TalkingFaceRig.setSpeaker(idx);
    updateSpeakingUI(true, idx);

    const hasTTS = typeof window !== "undefined" && "speechSynthesis" in window;
    const voice = hasTTS ? pickRussianVoice(idx) : null;

    function playPhraseAt(pIdx) {
      if (sessionId !== aliasSpeechSessionId) return;
      if (pIdx >= phrases.length) {
        stopAliasSpeech();
        return;
      }

      const phrase = phrases[pIdx];
      TalkingFaceRig.setPhraseText(phrase.text, phrase.emphasis);

      const fallbackDurationMs = Math.max(1600, phrase.text.length * 72);

      if (!hasTTS) {
        aliasPhrasePauseId = setTimeout(() => {
          playPhraseAt(pIdx + 1);
        }, fallbackDurationMs);
        return;
      }

      let settled = false;
      const advanceNext = (delayMs) => {
        if (settled || sessionId !== aliasSpeechSessionId) return;
        settled = true;
        if (aliasSpeechWatchdogId) {
          clearTimeout(aliasSpeechWatchdogId);
          aliasSpeechWatchdogId = null;
        }
        aliasPhrasePauseId = setTimeout(() => {
          playPhraseAt(pIdx + 1);
        }, delayMs);
      };

      // Generous 30s safety watchdog per short phrase so speech is never cut off mid-sentence
      aliasSpeechWatchdogId = setTimeout(() => {
        advanceNext(phrase.pauseAfter);
      }, 30000);

      try {
        const utter = new SpeechSynthesisUtterance(phrase.text);
        utter.lang = "ru-RU";
        utter.pitch = Math.max(0.75, Math.min(1.25, rig.pitch + phrase.pitchDelta));
        utter.rate = Math.max(0.8, Math.min(1.25, rig.rate + phrase.rateDelta));
        if (voice) utter.voice = voice;

        aliasCurrentUtterance = utter;
        const startedAt = performance.now();

        utter.onboundary = (e) => {
          if (sessionId === aliasSpeechSessionId && aliasCurrentUtterance === utter) {
            TalkingFaceRig.onCharIndex(e.charIndex);
          }
        };

        utter.onend = () => {
          if (sessionId !== aliasSpeechSessionId || aliasCurrentUtterance !== utter) return;
          const elapsed = performance.now() - startedAt;
          if (elapsed > 350) {
            advanceNext(phrase.pauseAfter);
          } else {
            // Browser TTS unavailable/instantaneous: simulate natural speaking duration for this phrase
            if (aliasSpeechWatchdogId) {
              clearTimeout(aliasSpeechWatchdogId);
              aliasSpeechWatchdogId = null;
            }
            aliasPhrasePauseId = setTimeout(() => {
              advanceNext(phrase.pauseAfter);
            }, fallbackDurationMs);
          }
        };

        utter.onerror = () => {
          if (sessionId !== aliasSpeechSessionId || aliasCurrentUtterance !== utter) return;
          if (aliasSpeechWatchdogId) {
            clearTimeout(aliasSpeechWatchdogId);
            aliasSpeechWatchdogId = null;
          }
          aliasPhrasePauseId = setTimeout(() => {
            advanceNext(phrase.pauseAfter);
          }, fallbackDurationMs);
        };

        window.speechSynthesis.speak(utter);
      } catch (_) {
        if (aliasSpeechWatchdogId) {
          clearTimeout(aliasSpeechWatchdogId);
          aliasSpeechWatchdogId = null;
        }
        aliasPhrasePauseId = setTimeout(() => {
          advanceNext(phrase.pauseAfter);
        }, fallbackDurationMs);
      }
    }

    playPhraseAt(0);
  }

  const aliasCardByAnswer = {};
  DATA.aliasCards.forEach((c) => {
    aliasCardByAnswer[c.answer] = c;
  });

  function switchAliasSubView(subView) {
    state.aliasSubView = subView === "deck" ? "deck" : "quiz";
    document.querySelectorAll("[data-alias-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.aliasView === state.aliasSubView);
    });
    const quizWs = document.getElementById("aliasQuizWorkspace");
    const deckWs = document.getElementById("aliasDeckShowcase");
    if (state.aliasSubView === "deck") {
      stopAliasSpeech();
      stopAliasBlitzTimer(false);
      quizWs.hidden = true;
      deckWs.hidden = false;
      renderAliasDeckGallery();
    } else {
      deckWs.hidden = true;
      quizWs.hidden = false;
      renderAliasStage();
      if (isAliasLiveVisible() && state.aliasAutoSpeak && state.soundOn) {
        const curCard = state.aliasDeck[state.aliasPtr];
        if (curCard) {
          const spk = state.aliasSpeakerOverride !== null ? state.aliasSpeakerOverride : curCard.masterIdx;
          speakAliasCard(curCard, spk);
        }
      }
    }
  }

  function renderAliasDeckGallery() {
    document.querySelectorAll("[data-deck-topic]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.deckTopic === state.aliasDeckTopic);
    });

    const maskBtn = document.getElementById("btnToggleMaskDeckWords");
    maskBtn.textContent = state.aliasDeckMaskWords
      ? "Показать все слова на карточках"
      : "Скрыть слова (режим тренировки)";

    const list =
      state.aliasDeckTopic === "all"
        ? DATA.aliasCards
        : DATA.aliasCards.filter((c) => c.topic === state.aliasDeckTopic);

    const gallery = document.getElementById("aliasCardsGallery");
    gallery.innerHTML = "";

    list.forEach((card) => {
      const globalNum = DATA.aliasCards.indexOf(card) + 1;
      const master = DATA.masters[card.masterIdx];
      const isMasked = state.aliasDeckMaskWords && !state.aliasDeckUnmaskedIds[card.id];

      const el = document.createElement("article");
      el.className = "alias-physical-card";

      const isTabooOpen = !!state.aliasDeckTabooOpen[card.id];
      const tabooHtml = card.taboo
        .map((w) => `<span class="taboo-chip">${escapeHtml(w)}</span>`)
        .join("");

      el.innerHTML = `
        <div class="alias-card-top-strip">
          <span class="alias-card-num">КАРТОЧКА №${String(globalNum).padStart(2, "0")}</span>
          <span>${escapeHtml(card.topicLabel)}</span>
        </div>
        <img class="alias-card-photo" src="${card.image}" alt="${isMasked ? "Фото-карточка термина" : escapeHtml(card.answer)}" loading="lazy" />
        <div class="alias-card-body">
          <button type="button" class="alias-card-word-btn${isMasked ? " is-masked" : ""}">
            ${isMasked ? "Нажми, чтобы открыть слово" : escapeHtml(card.answer)}
          </button>
          <p class="alias-card-clue-mini">«${escapeHtml(card.clue)}»</p>
          <div class="deck-taboo-box">
            <label class="deck-taboo-label">
              <input type="checkbox" class="deck-taboo-chk" ${isTabooOpen ? "checked" : ""} />
              <span>${isTabooOpen ? "Скрыть табу-слова" : `Показать табу-слова (${card.taboo.length})`}</span>
            </label>
            <div class="taboo-chips-row" ${isTabooOpen ? "" : "hidden"}>${tabooHtml}</div>
          </div>
          <div class="alias-card-master-foot">
            <img src="${master.images.avatar}" alt="${escapeHtml(getMasterName(card.masterIdx))}" />
            <span>Мастер: ${escapeHtml(getMasterName(card.masterIdx))}</span>
            <button type="button" class="deck-speak-btn" title="Озвучить объяснение карточки">🔊 Озвучить</button>
          </div>
        </div>
      `;

      const wordBtn = el.querySelector(".alias-card-word-btn");
      wordBtn.addEventListener("click", () => {
        if (!state.aliasDeckMaskWords) return;
        state.aliasDeckUnmaskedIds[card.id] = !state.aliasDeckUnmaskedIds[card.id];
        playTone("snip");
        renderAliasDeckGallery();
      });

      const tabooChk = el.querySelector(".deck-taboo-chk");
      tabooChk.addEventListener("change", () => {
        state.aliasDeckTabooOpen[card.id] = tabooChk.checked;
        playTone("snip");
        renderAliasDeckGallery();
      });

      const deckSpeakBtn = el.querySelector(".deck-speak-btn");
      deckSpeakBtn.addEventListener("click", () => {
        speakAliasCard(card, card.masterIdx);
      });

      gallery.appendChild(el);
    });
  }

  function getFilteredAliasPool() {
    if (state.aliasTopic === "all") return DATA.aliasCards.slice();
    return DATA.aliasCards.filter((c) => c.topic === state.aliasTopic);
  }

  function startNewAliasRound() {
    if (state.aliasAutoNextTimeout) {
      clearTimeout(state.aliasAutoNextTimeout);
      state.aliasAutoNextTimeout = null;
    }
    stopAliasBlitzTimer(true);

    let pool = shuffleArray(getFilteredAliasPool());
    if (state.aliasMode === "marathon") {
      pool = pool.slice(0, Math.min(10, pool.length));
    }

    state.aliasDeck = pool;
    state.aliasPtr = 0;
    state.aliasPoints = 0;
    state.aliasCombo = 0;
    state.aliasMaxCombo = 1;
    state.alias5050Left = 3;
    state.aliasHistory = [];
    state.aliasSpeakerOverride = null;

    document.getElementById("aliasSummaryPanel").hidden = true;
    document.getElementById("aliasActivePlayZone").hidden = false;

    prepareAliasCard();
    if (state.aliasMode === "blitz") {
      startAliasBlitzTimer();
    }
    renderAliasStage();

    if (state.aliasSubView === "quiz" && isAliasLiveVisible() && state.aliasAutoSpeak && state.soundOn) {
      const firstCard = state.aliasDeck[state.aliasPtr];
      if (firstCard) speakAliasCard(firstCard, firstCard.masterIdx);
    }
  }

  function prepareAliasCard() {
    const card = state.aliasDeck[state.aliasPtr];
    if (!card) return;
    state.aliasCurrentOptions = shuffleArray(card.options);
    state.aliasAnswered = false;
    state.aliasHintShown = false;
    state.aliasTabooRevealed = false;
  }

  function startAliasBlitzTimer() {
    stopAliasBlitzTimer(false);
    if (state.aliasBlitzLeft <= 0) state.aliasBlitzLeft = 60;
    state.aliasBlitzRunning = true;
    renderAliasBlitzClock();

    state.aliasBlitzTimerId = setInterval(() => {
      state.aliasBlitzLeft -= 1;
      if (state.aliasBlitzLeft <= 5 && state.aliasBlitzLeft > 0) {
        playTone("tick");
      }
      renderAliasBlitzClock();
      if (state.aliasBlitzLeft <= 0) {
        state.aliasBlitzLeft = 0;
        stopAliasBlitzTimer(false);
        playTone("buzz");
        finishAliasRound();
      }
    }, 1000);
  }

  function stopAliasBlitzTimer(resetClock) {
    if (state.aliasBlitzTimerId) {
      clearInterval(state.aliasBlitzTimerId);
      state.aliasBlitzTimerId = null;
    }
    state.aliasBlitzRunning = false;
    if (resetClock) {
      state.aliasBlitzLeft = 60;
    }
    renderAliasBlitzClock();
  }

  function renderAliasBlitzClock() {
    const wrap = document.getElementById("aliasBlitzClockWrap");
    const clock = document.getElementById("aliasBlitzClock");
    const btn = document.getElementById("btnAliasBlitzRestart");
    wrap.hidden = state.aliasMode !== "blitz";
    clock.textContent = formatTime(state.aliasBlitzLeft);
    clock.classList.toggle("is-urgent", state.aliasBlitzLeft <= 10);
    btn.textContent = state.aliasBlitzRunning ? "Сбросить 60 сек" : "Старт 60 сек";
  }

  function getMultiplier() {
    if (state.aliasCombo >= 6) return 4;
    if (state.aliasCombo >= 4) return 3;
    if (state.aliasCombo >= 2) return 2;
    return 1;
  }

  function renderAliasStage() {
    const card = state.aliasDeck[state.aliasPtr];
    if (!card) return;

    const speakerIdx =
      state.aliasSpeakerOverride !== null ? state.aliasSpeakerOverride : card.masterIdx;
    const master = DATA.masters[speakerIdx];

    // Left Host Card (Animated Talking Face Canvas)
    document.getElementById("aliasHostBadge").textContent = master.badge;
    TalkingFaceRig.setSpeaker(speakerIdx);
    document.getElementById("aliasHostName").textContent = getMasterName(speakerIdx);
    document.getElementById("aliasHostRole").textContent = `${master.title} · объясняет без однокоренных слов`;

    const miniWrap = document.getElementById("aliasHostSwitcher");
    miniWrap.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini-avatar-btn" + (idx === speakerIdx ? " is-selected" : "");
      b.title = `Объясняет: ${getMasterName(idx)}`;
      b.innerHTML = `<img src="${m.images.avatar}" alt="${escapeHtml(getMasterName(idx))}" />`;
      b.addEventListener("click", () => {
        state.aliasSpeakerOverride = idx;
        playTone("snip");
        renderAliasStage();
        if (state.aliasSubView === "quiz" && isAliasLiveVisible() && state.aliasAutoSpeak && state.soundOn) {
          speakAliasCard(card, idx);
        }
      });
      miniWrap.appendChild(b);
    });

    // Mode & Topic Pills
    document.querySelectorAll("[data-alias-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.aliasMode === state.aliasMode);
    });
    document.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.topic === state.aliasTopic);
    });

    // Lifelines
    const btn5050 = document.getElementById("btnAlias5050");
    btn5050.textContent = `Ножницы 50/50 (${state.alias5050Left})`;
    btn5050.disabled = state.alias5050Left <= 0 || state.aliasAnswered;

    const btnHint = document.getElementById("btnAliasHint");
    btnHint.disabled = state.aliasHintShown || state.aliasAnswered;

    // Scoreboard & Progress
    const mult = getMultiplier();
    document.getElementById("aliasPointsPill").textContent = `Очки: ${state.aliasPoints}`;
    document.getElementById("aliasComboPill").textContent = `Комбо: ×${mult}`;
    document.getElementById("aliasBestPill").textContent = `Рекорд: ${state.aliasBestScore}`;

    const modeTitle =
      state.aliasMode === "blitz"
        ? `Блиц на скорость · карточка ${state.aliasPtr + 1}`
        : `Слово ${state.aliasPtr + 1} из ${state.aliasDeck.length}`;
    document.getElementById("aliasProgressSub").textContent =
      `${modeTitle} · клавиши 1–4 или клик по ответу`;

    renderAliasBlitzClock();

    // Clue & Taboo Words
    document.getElementById("aliasSpeakerTag").textContent =
      `${getMasterName(speakerIdx)} объясняет (${card.topicLabel}):`;
    document.getElementById("aliasClueText").textContent = `«${card.clue}»`;

    const tabooWrap = document.getElementById("aliasTabooChips");
    tabooWrap.innerHTML = "";
    card.taboo.forEach((word) => {
      const span = document.createElement("span");
      span.className = "taboo-chip";
      span.textContent = word;
      tabooWrap.appendChild(span);
    });

    const tabooChk = document.getElementById("chkShowAliasTaboo");
    const tabooHiddenNote = document.getElementById("aliasTabooHiddenNote");
    const tabooToggleText = document.getElementById("aliasTabooToggleText");
    if (tabooChk) tabooChk.checked = state.aliasTabooRevealed;
    tabooWrap.hidden = !state.aliasTabooRevealed;
    if (tabooHiddenNote) tabooHiddenNote.hidden = state.aliasTabooRevealed;
    if (tabooToggleText) {
      tabooToggleText.textContent = state.aliasTabooRevealed
        ? "Скрыть табу-слова карточки"
        : `Показать табу-слова карточки (${card.taboo.length})`;
    }

    const hintBanner = document.getElementById("aliasHintBanner");
    hintBanner.hidden = !state.aliasHintShown;
    hintBanner.textContent = `Намёк мастера: ${card.hint}`;

    // Options Grid (4 illustrated photo-cards!)
    const showPhotos = document.getElementById("chkShowOptionPhotos").checked;
    state.aliasShowOptionPhotos = showPhotos;

    const grid = document.getElementById("aliasOptionsGrid");
    grid.innerHTML = "";
    state.aliasCurrentOptions.forEach((optText, i) => {
      const refCard = aliasCardByAnswer[optText];
      const photoHtml =
        showPhotos && refCard && refCard.image
          ? `<div class="alias-opt-photo-wrap"><img src="${refCard.image}" alt="Карточка варианта ${i + 1}" loading="lazy" /></div>`
          : "";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "alias-opt-btn";
      btn.dataset.optValue = optText;
      btn.innerHTML = `
        ${photoHtml}
        <div class="alias-opt-caption">
          <span class="alias-opt-key">${i + 1}</span>
          <span>${escapeHtml(optText)}</span>
        </div>
      `;
      btn.addEventListener("click", () => submitAliasAnswer(optText, btn));
      grid.appendChild(btn);
    });

    document.getElementById("aliasFeedbackBox").hidden = true;
  }

  function submitAliasAnswer(chosenText, clickedBtn) {
    if (state.aliasAnswered) return;
    const card = state.aliasDeck[state.aliasPtr];
    if (!card) return;

    state.aliasAnswered = true;
    document.getElementById("btnAlias5050").disabled = true;
    document.getElementById("btnAliasHint").disabled = true;

    const allBtns = document.querySelectorAll("#aliasOptionsGrid .alias-opt-btn");
    allBtns.forEach((b) => {
      b.disabled = true;
      if (b.dataset.optValue === card.answer) {
        b.classList.add("is-correct");
      }
    });

    const isCorrect = chosenText === card.answer;
    document.getElementById("aliasRevealImg").src = card.image;
    document.getElementById("aliasRevealImg").alt = card.answer;

    if (isCorrect) {
      playTone("win");
      state.aliasCombo += 1;
      const mult = getMultiplier();
      if (mult > state.aliasMaxCombo) state.aliasMaxCombo = mult;

      const gained = 100 * mult;
      state.aliasPoints += gained;
      if (state.aliasPoints > state.aliasBestScore) {
        state.aliasBestScore = state.aliasPoints;
      }

      const firstGlobal = !state.aliasSolvedGlobal[card.id];
      state.aliasSolvedGlobal[card.id] = true;
      const cmGain = firstGlobal ? (mult >= 3 ? 15 : 10) : 4;
      addCentimetres(cmGain);

      state.aliasHistory.push({ word: card.answer, ok: true });
      document.getElementById("aliasRevealTitle").textContent =
        `Верно: «${card.answer}» (+${gained} очков, комбо ×${mult}, +${cmGain} см)`;
      document.getElementById("aliasFeedbackText").textContent = card.fact;
      if (mult >= 2) triggerTimurReaction(`Комбо ×${mult}! Огонь!`, 2400);
    } else {
      if (clickedBtn) clickedBtn.classList.add("is-wrong");
      playTone("buzz");
      state.aliasCombo = 0;
      state.aliasHistory.push({ word: card.answer, ok: false });
      document.getElementById("aliasRevealTitle").textContent =
        `Правильная карточка: «${card.answer}»`;
      document.getElementById("aliasFeedbackText").textContent = card.fact;
      triggerTimurReaction("Осторожнее, швы расходятся!", 2600);
    }

    saveState();
    document.getElementById("aliasPointsPill").textContent = `Очки: ${state.aliasPoints}`;
    document.getElementById("aliasComboPill").textContent = `Комбо: ×${getMultiplier()}`;
    document.getElementById("aliasBestPill").textContent = `Рекорд: ${state.aliasBestScore}`;

    if (state.aliasMode === "blitz" && state.aliasBlitzRunning) {
      state.aliasAutoNextTimeout = setTimeout(() => {
        advanceAliasCard();
      }, 950);
    } else {
      const nextBtn = document.getElementById("btnAliasNextCard");
      const isLast = state.aliasMode !== "blitz" && state.aliasPtr + 1 >= state.aliasDeck.length;
      nextBtn.textContent = isLast ? "Показать итоги раунда" : "Следующее слово Элиаса";
      document.getElementById("aliasFeedbackBox").hidden = false;
    }
  }

  function advanceAliasCard() {
    if (state.aliasAutoNextTimeout) {
      clearTimeout(state.aliasAutoNextTimeout);
      state.aliasAutoNextTimeout = null;
    }
    state.aliasSpeakerOverride = null;
    state.aliasPtr += 1;

    if (state.aliasPtr >= state.aliasDeck.length) {
      if (state.aliasMode === "blitz" && state.aliasBlitzRunning) {
        // Reshuffle extra deck if user beats all 30 cards inside 60 seconds!
        state.aliasDeck = shuffleArray(getFilteredAliasPool());
        state.aliasPtr = 0;
      } else {
        finishAliasRound();
        return;
      }
    }

    prepareAliasCard();
    renderAliasStage();

    const nextCard = state.aliasDeck[state.aliasPtr];
    if (nextCard && state.aliasSubView === "quiz" && isAliasLiveVisible() && state.aliasAutoSpeak && state.soundOn) {
      speakAliasCard(nextCard, nextCard.masterIdx);
    }
  }

  function finishAliasRound() {
    stopAliasSpeech();
    stopAliasBlitzTimer(false);
    if (state.aliasAutoNextTimeout) {
      clearTimeout(state.aliasAutoNextTimeout);
      state.aliasAutoNextTimeout = null;
    }

    document.getElementById("aliasActivePlayZone").hidden = true;
    const summary = document.getElementById("aliasSummaryPanel");
    summary.hidden = false;

    const okCount = state.aliasHistory.filter((h) => h.ok).length;
    const totalCount = state.aliasHistory.length;
    const pct = totalCount > 0 ? Math.round((okCount / totalCount) * 100) : 0;

    let rank = "Ученик швейного словаря";
    if (okCount >= 8 || state.aliasPoints >= 1400) rank = "Шеф-эксперт Элиаса ОТК";
    else if (okCount >= 5 || state.aliasPoints >= 700) rank = "Мастер швейно-трикотажных терминов";

    document.getElementById("aliasSummaryRank").textContent = rank;
    document.getElementById("aliasSummaryTitle").textContent =
      `Отгадано слов: ${okCount} из ${totalCount} (${pct}%)`;
    document.getElementById("aliasSummaryStats").textContent =
      `Набрано очков: ${state.aliasPoints} · Максимальное комбо: ×${state.aliasMaxCombo} · Ваш рекорд в Элиасе: ${state.aliasBestScore}`;

    const chipsWrap = document.getElementById("aliasHistoryChips");
    chipsWrap.innerHTML = "";
    state.aliasHistory.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "history-word-chip " + (item.ok ? "ok" : "miss");
      chip.textContent = (item.ok ? "✓ " : "✗ ") + item.word;
      chipsWrap.appendChild(chip);
    });

    playTone("win");
  }

  function applyAlias5050() {
    if (state.alias5050Left <= 0 || state.aliasAnswered) return;
    const card = state.aliasDeck[state.aliasPtr];
    if (!card) return;

    const wrongBtns = Array.from(
      document.querySelectorAll("#aliasOptionsGrid .alias-opt-btn")
    ).filter((b) => b.dataset.optValue !== card.answer && !b.disabled);

    if (wrongBtns.length < 2) return;
    state.alias5050Left -= 1;
    shuffleArray(wrongBtns)
      .slice(0, 2)
      .forEach((b) => {
        b.disabled = true;
        b.classList.add("is-cut");
      });

    const btn5050 = document.getElementById("btnAlias5050");
    btn5050.textContent = `Ножницы 50/50 (${state.alias5050Left})`;
    if (state.alias5050Left <= 0) btn5050.disabled = true;
    playTone("snip");
  }

  // GAME 3: OPERATION KOKETKA (MAP QUEST TO ROOM 438)
  const KOKETKA_WAYPOINTS = [
    { x: 26, y: 80, side: "right", shortLabel: "Вахта" },
    { x: 74, y: 74, side: "left", shortLabel: "Слои" },
    { x: 28, y: 67, side: "right", shortLabel: "Фигура" },
    { x: 72, y: 61, side: "left", shortLabel: "Склад" },
    { x: 26, y: 54, side: "right", shortLabel: "Класс" },
    { x: 74, y: 48, side: "left", shortLabel: "Гладь" },
    { x: 28, y: 41, side: "right", shortLabel: "Кеттель" },
    { x: 72, y: 35, side: "left", shortLabel: "Раскрой" },
    { x: 30, y: 28, side: "right", shortLabel: "ВТО" },
    { x: 66, y: 22, side: "left", shortLabel: "Порог" }
  ];
  const KOKETKA_START_PT = { x: 50, y: 89 };
  const KOKETKA_DOOR_PT = { x: 50, y: 13 };

  function toAccusativeName(name) {
    if (!name) return "Диму";
    const last = name.slice(-1).toLowerCase();
    if (last === "а") return name.slice(0, -1) + "у";
    if (last === "я") return name.slice(0, -1) + "ю";
    if ("бвгджзклмнпрстфхцчшщ".includes(last)) return name + "а";
    return name;
  }

  function updateKoketkaNames() {
    const dima = getMasterName(0);
    const dimaAcc = toAccusativeName(dima);
    document.querySelectorAll("[data-dima-name]").forEach((el) => {
      el.textContent = dima;
    });
    document.querySelectorAll("[data-dima-acc]").forEach((el) => {
      el.textContent = dimaAcc;
    });
    const lbl = document.getElementById("koketkaDimaLabel");
    if (lbl) lbl.textContent = dima;
    const lead = document.getElementById("koketkaBriefingLead");
    if (lead) lead.textContent = `От ваших действий зависит, доберётся ли ${dima} до 438 кабинета!`;
    const sub = document.getElementById("koketkaStatusSubtitle");
    if (sub) sub.textContent = `От ваших действий зависит, доберётся ли ${dima} до 438 кабинета!`;
    const startBtn = document.getElementById("btnStartKoketkaMission");
    if (startBtn) startBtn.textContent = `Начать операцию: вести ${dimaAcc} к 438 кабинету`;
    const nextBtn = document.getElementById("btnKoketkaNextStep");
    if (nextBtn) nextBtn.textContent = `Вести ${dimaAcc} на следующий шаг ⬆`;
    const winTitle = document.getElementById("koketkaWinTitle");
    if (winTitle) winTitle.textContent = `${dima} успешно добрался до 438 кабинета!`;
    const failTitle = document.getElementById("koketkaFailTitle");
    if (failTitle) failTitle.textContent = `${dima} не добрался до 438 кабинета!`;
  }

  function renderKoketkaUI() {
    updateKoketkaNames();
    const briefingEl = document.getElementById("koketkaBriefing");
    const arenaEl = document.getElementById("koketkaArena");
    if (!briefingEl || !arenaEl) return;

    briefingEl.hidden = state.koketkaBriefingDone;
    arenaEl.hidden = !state.koketkaBriefingDone;

    if (state.koketkaBriefingDone) {
      renderKoketkaMap();
      renderKoketkaQuestion();
    }
  }

  function renderKoketkaMap(animClass) {
    const steps = DATA.koketkaSteps || [];
    const total = steps.length;
    const svg = document.getElementById("koketkaRouteSvg");
    const layer = document.getElementById("koketkaNodesLayer");
    const door = document.getElementById("koketkaDoor438");
    const doorStatus = document.getElementById("koketkaDoorStatus");
    const dimaToken = document.getElementById("koketkaDimaToken");
    const dimaName = getMasterName(0);

    const allPts = [KOKETKA_START_PT, ...KOKETKA_WAYPOINTS, KOKETKA_DOOR_PT];
    const fullPointsStr = allPts.map((p) => `${p.x},${p.y}`).join(" ");

    const passedCount = Math.min(state.koketkaStep, total);
    const passedSlice = [KOKETKA_START_PT, ...KOKETKA_WAYPOINTS.slice(0, passedCount)];
    if (passedCount >= total) passedSlice.push(KOKETKA_DOOR_PT);
    const passedPointsStr = passedSlice.map((p) => `${p.x},${p.y}`).join(" ");

    svg.innerHTML = `
      <polyline points="${fullPointsStr}" fill="none" stroke="#b9b3a3" stroke-width="1.4" stroke-dasharray="2.4 2" />
      <polyline points="${passedPointsStr}" fill="none" stroke="#136A4E" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
    `;

    layer.innerHTML = "";
    KOKETKA_WAYPOINTS.forEach((pt, idx) => {
      const node = document.createElement("div");
      const isPassed = idx < state.koketkaStep;
      const isCurrent = state.koketkaStatus === "playing" && idx === state.koketkaStep;
      node.className =
        "koketka-node" +
        (isPassed ? " is-passed" : isCurrent ? " is-current" : "") +
        (pt.side === "left" ? " is-left-label" : "");
      node.style.left = pt.x + "%";
      node.style.top = pt.y + "%";
      node.innerHTML = `
        <span>${idx + 1}</span>
        <span class="koketka-node-tag">${escapeHtml(pt.shortLabel)}</span>
      `;
      layer.appendChild(node);
    });

    const won = state.koketkaStatus === "won" || state.koketkaStep >= total;
    door.classList.toggle("is-open", won);
    doorStatus.textContent = won
      ? `ОТКРЫТО! ${dimaName} у цели`
      : `Ожидает: ${toAccusativeName(dimaName)}`;

    // Позиционируем человечка Димы снизу вверх по карте
    let pos = KOKETKA_START_PT;
    if (won) {
      pos = { x: KOKETKA_DOOR_PT.x, y: KOKETKA_DOOR_PT.y + 3 };
    } else if (state.koketkaStep > 0) {
      pos = KOKETKA_WAYPOINTS[state.koketkaStep - 1] || KOKETKA_START_PT;
    }

    dimaToken.style.left = pos.x + "%";
    dimaToken.style.top = pos.y + "%";

    if (animClass) {
      dimaToken.classList.remove("is-walking", "is-blocked");
      void dimaToken.offsetWidth;
      dimaToken.classList.add(animClass);
    }

    document.getElementById("koketkaStepPill").textContent = `Шаг: ${Math.min(state.koketkaStep, total)} / ${total}`;
    document.getElementById("koketkaLivesPill").textContent = `Допуски: ${state.koketkaLives} / 3`;
    const remaining = Math.max(0, total - state.koketkaStep);
    document.getElementById("koketkaMapGoalText").textContent =
      remaining === 0 ? "У двери 438 кабинета!" : `Осталось шагов: ${remaining}`;
  }

  function renderKoketkaQuestion() {
    const steps = DATA.koketkaSteps || [];
    const total = steps.length;
    const qPanel = document.getElementById("koketkaQuestionPanel");
    const winPanel = document.getElementById("koketkaWinPanel");
    const failPanel = document.getElementById("koketkaFailPanel");
    const dimaName = getMasterName(0);

    const stepBtn = document.getElementById("btnKoketkaStepForward");
    const hintBtn = document.getElementById("btnKoketkaHint");
    const btn5050 = document.getElementById("btnKoketka5050");

    if (state.koketkaStatus === "won" || state.koketkaStep >= total) {
      qPanel.hidden = true;
      failPanel.hidden = true;
      winPanel.hidden = false;
      stepBtn.disabled = true;
      hintBtn.disabled = true;
      btn5050.disabled = true;
      document.getElementById("koketkaWinStats").textContent =
        `Все ${total} шагов по конспекту пройдены! Осталось допусков: ${state.koketkaLives} из 3, использовано подсказок: ${state.koketkaHintsUsed}. Общий прогресс на портновской ленте: ${state.cm} см.`;
      return;
    }

    if (state.koketkaStatus === "lost" || state.koketkaLives <= 0) {
      qPanel.hidden = true;
      winPanel.hidden = true;
      failPanel.hidden = false;
      stepBtn.disabled = true;
      hintBtn.disabled = true;
      btn5050.disabled = true;
      return;
    }

    winPanel.hidden = true;
    failPanel.hidden = true;
    qPanel.hidden = false;
    stepBtn.disabled = false;

    const currentStep = steps[state.koketkaStep];
    if (state.koketkaOptionsStepKey !== state.koketkaStep) {
      state.koketkaOptionsStepKey = state.koketkaStep;
      state.koketkaCurrentOptions = shuffleArray(
        currentStep.options.map((text, origIdx) => ({
          text,
          isCorrect: origIdx === currentStep.answer
        }))
      );
      state.koketkaHintOpen = false;
      state.koketkaAnswered = false;
    }

    document.getElementById("koketkaSectionTag").textContent = currentStep.section;
    document.getElementById("koketkaZoneTitle").textContent =
      `Шаг ${currentStep.stepNum} из ${total} · ${currentStep.zone}`;
    document.getElementById("koketkaQuestionText").textContent = currentStep.question;

    const hintBox = document.getElementById("koketkaHintBox");
    document.getElementById("koketkaHintText").textContent = currentStep.hint;
    hintBox.hidden = !state.koketkaHintOpen;

    hintBtn.disabled = state.koketkaHintOpen || state.koketkaAnswered;
    btn5050.textContent = `✂️ 50/50 (${state.koketka5050Left})`;
    btn5050.disabled = state.koketka5050Left <= 0 || state.koketkaAnswered;

    const feedbackBox = document.getElementById("koketkaFeedbackBox");
    if (state.koketkaAnswered) {
      stepBtn.textContent = state.koketkaStep >= total - 1
        ? `Открыть дверь 438 для ${dimaName} ⬆`
        : `⬆ Шагнуть к узлу ${currentStep.stepNum + 1}`;
    } else {
      feedbackBox.hidden = true;
      stepBtn.textContent = `⬆ Сделать шаг ${currentStep.stepNum} к 438 каб.`;
    }

    const optGrid = document.getElementById("koketkaOptionsGrid");
    optGrid.innerHTML = "";
    const letters = ["А", "Б", "В", "Г"];
    state.koketkaCurrentOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "koketka-opt-btn";
      btn.dataset.isCorrect = opt.isCorrect ? "1" : "0";
      btn.disabled = state.koketkaAnswered;
      if (state.koketkaAnswered && opt.isCorrect) {
        btn.classList.add("is-correct");
      }
      btn.innerHTML = `
        <span class="koketka-opt-letter">${letters[idx]}</span>
        <span>${escapeHtml(opt.text)}</span>
      `;
      btn.addEventListener("click", () => handleKoketkaAnswer(opt, btn));
      optGrid.appendChild(btn);
    });
  }

  function handleKoketkaAnswer(opt, btnEl) {
    if (state.koketkaAnswered || state.koketkaStatus !== "playing") return;

    const steps = DATA.koketkaSteps || [];
    const currentStep = steps[state.koketkaStep];
    const dimaName = getMasterName(0);

    if (opt.isCorrect) {
      state.koketkaAnswered = true;
      btnEl.classList.add("is-correct");
      document.querySelectorAll("#koketkaOptionsGrid .koketka-opt-btn").forEach((b) => {
        b.disabled = true;
      });

      const isFinalStep = state.koketkaStep === steps.length - 1;
      state.koketkaStep += 1;
      if (isFinalStep) {
        state.koketkaStatus = "won";
      }

      if (!state.koketkaSolvedGlobal[currentStep.id]) {
        state.koketkaSolvedGlobal[currentStep.id] = true;
        addCentimetres(15);
      } else {
        saveState();
      }

      playTone("win");
      renderKoketkaMap("is-walking");
      triggerTimurReaction(`${dimaName} ближе к 438 кабинету!`, 2200);

      if (state.koketkaStatus === "won") {
        setTimeout(() => {
          renderKoketkaQuestion();
        }, 550);
      } else {
        const fb = document.getElementById("koketkaFeedbackBox");
        document.getElementById("koketkaFeedbackText").textContent =
          `${currentStep.explain} ${dimaName} продвинулся выше к 438 кабинету (+15 см)!`;
        fb.hidden = false;
        document.getElementById("btnKoketkaHint").disabled = true;
        document.getElementById("btnKoketka5050").disabled = true;
        document.getElementById("btnKoketkaStepForward").textContent =
          `⬆ Продолжить путь к 438 каб.`;
      }
    } else {
      btnEl.classList.add("is-wrong");
      btnEl.disabled = true;
      state.koketkaLives = Math.max(0, state.koketkaLives - 1);
      playTone("buzz");
      triggerTimurReaction("Загляни в подсказку конспекта!", 2600);

      if (state.koketkaLives <= 0) {
        state.koketkaStatus = "lost";
        renderKoketkaMap("is-blocked");
        renderKoketkaQuestion();
      } else {
        renderKoketkaMap("is-blocked");
      }
    }
  }

  function advanceKoketkaToNextQuestion() {
    if (state.koketkaStatus !== "playing") return;
    state.koketkaAnswered = false;
    state.koketkaOptionsStepKey = -1;
    renderKoketkaMap();
    renderKoketkaQuestion();
    playTone("snip");
  }

  function useKoketkaHint() {
    if (state.koketkaStatus !== "playing" || state.koketkaAnswered || state.koketkaHintOpen) return;
    state.koketkaHintOpen = true;
    state.koketkaHintsUsed += 1;
    document.getElementById("koketkaHintBox").hidden = false;
    document.getElementById("btnKoketkaHint").disabled = true;
    playTone("snip");
  }

  function useKoketka5050() {
    if (state.koketkaStatus !== "playing" || state.koketkaAnswered || state.koketka5050Left <= 0) return;
    const wrongBtns = Array.from(document.querySelectorAll("#koketkaOptionsGrid .koketka-opt-btn")).filter(
      (b) => b.dataset.isCorrect !== "1" && !b.disabled
    );
    if (wrongBtns.length === 0) return;

    state.koketka5050Left -= 1;
    shuffleArray(wrongBtns)
      .slice(0, 2)
      .forEach((b) => {
        b.disabled = true;
        b.classList.add("is-cut");
      });

    const btn5050 = document.getElementById("btnKoketka5050");
    btn5050.textContent = `✂️ 50/50 (${state.koketka5050Left})`;
    if (state.koketka5050Left <= 0) btn5050.disabled = true;
    playTone("snip");
  }

  function resetKoketkaMission(keepInArena) {
    state.koketkaStep = 0;
    state.koketkaLives = 3;
    state.koketka5050Left = 3;
    state.koketkaHintsUsed = 0;
    state.koketkaHintOpen = false;
    state.koketkaAnswered = false;
    state.koketkaStatus = "playing";
    state.koketkaOptionsStepKey = -1;
    if (typeof keepInArena === "boolean") {
      state.koketkaBriefingDone = keepInArena;
    }
    renderKoketkaUI();
  }

  // Modals: Rename & Diploma
  function openRenameModal() {
    const list = document.getElementById("renameInputsList");
    list.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const row = document.createElement("div");
      row.className = "rename-item";
      row.innerHTML = `
        <img src="${m.images.avatar}" alt="${escapeHtml(getMasterName(idx))}" />
        <input type="text" maxlength="28" data-rename-idx="${idx}" value="${escapeHtml(getMasterName(idx))}" aria-label="Имя участника ${idx + 1}" />
      `;
      list.appendChild(row);
    });
    document.getElementById("modalRename").hidden = false;
  }

  function openDiplomaModal() {
    stopAliasSpeech();
    const row = document.getElementById("diplomaAvatarsRow");
    row.innerHTML = "";
    DATA.masters.forEach((m, idx) => {
      const img = document.createElement("img");
      img.src = m.images.avatar;
      img.alt = getMasterName(idx);
      img.title = getMasterName(idx);
      row.appendChild(img);
    });

    const solvedCroc = Object.keys(state.solvedCards).length;
    const solvedAlias = Object.keys(state.aliasSolvedGlobal).length;
    const solvedKoketka = Object.keys(state.koketkaSolvedGlobal).length;
    document.getElementById("diplomaSummaryText").textContent =
      `Ваш результат на портновской ленте: ${state.cm} см (${getRankTitle(state.cm)}). В «Крокодиле» показано: ${solvedCroc}, в «Элиасе» разгадано: ${solvedAlias}, в «Операции Кокетка» пройдено шагов: ${solvedKoketka}. Команда мастеров: ${state.names.join(", ")}.`;
    document.getElementById("modalDiploma").hidden = false;
    playTone("win");
    launchAtelierConfetti(52);
    triggerTimurReaction("УРА! 150 см! Победа цеха!", 4500);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindEvents() {
    const wovenTopbar = document.getElementById("wovenTopbar");
    const mobileMenuBtn = document.getElementById("btnMobileMenu");
    function closeMobileMenu() {
      if (wovenTopbar) wovenTopbar.classList.remove("is-mobile-open");
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.textContent = "⚙ Меню";
      }
    }

    if (mobileMenuBtn && wovenTopbar) {
      mobileMenuBtn.addEventListener("click", () => {
        const open = wovenTopbar.classList.toggle("is-mobile-open");
        mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        mobileMenuBtn.textContent = open ? "✕ Закрыть" : "⚙ Меню";
        playTone("snip");
      });
    }

    const shareBtn = document.getElementById("btnShareSite");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const shareUrl =
          window.location.origin && window.location.origin.startsWith("http")
            ? window.location.href
            : "https://artemsm-03.github.io/trikotazh-438/";
        playTone("snip");
        closeMobileMenu();
        if (navigator.share) {
          try {
            await navigator.share({
              title: "Крокодил в Трикотажном Цеху",
              text: "Квест по швейно-трикотажным товарам: 6 игр и 3D-раннер!",
              url: shareUrl
            });
            return;
          } catch (_) {}
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
            showMobileToast("Ссылка на квест скопирована! Отправляй команде 🔗");
            return;
          }
        } catch (_) {}
        showMobileToast("Ссылка: https://artemsm-03.github.io/trikotazh-438/");
      });
    }

    // Top Game Switcher + Mobile Fixed Bottom Nav
    document.querySelectorAll(".hub-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("snip");
        switchMainGame(btn.dataset.game, false);
      });
    });

    document.querySelectorAll(".mob-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("snip");
        closeMobileMenu();
        switchMainGame(btn.dataset.game, true);
      });
    });

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        playTone("snip");
        switchMode(tab.dataset.mode);
      });
    });

    document.getElementById("btnStartCrocHero").addEventListener("click", () => {
      switchMainGame("croc", true);
      switchMode("croc");
      playTone("snip");
    });

    document.getElementById("btnStartAliasHero").addEventListener("click", () => {
      switchMainGame("alias", true);
      playTone("snip");
    });

    document.getElementById("btnStartKoketkaHero").addEventListener("click", () => {
      switchMainGame("koketka", true);
      playTone("snip");
    });

    const frankHeroBtn = document.getElementById("btnStartFrankHero");
    if (frankHeroBtn) {
      frankHeroBtn.addEventListener("click", () => {
        switchMainGame("frank", true);
        playTone("snip");
      });
    }

    const runnerHeroBtn = document.getElementById("btnStartRunner3dHero");
    if (runnerHeroBtn) {
      runnerHeroBtn.addEventListener("click", () => {
        switchMainGame("runner3d", true);
        playTone("snip");
      });
    }

    const taAuditHeroBtn = document.getElementById("btnStartTaAuditHero");
    if (taAuditHeroBtn) {
      taAuditHeroBtn.addEventListener("click", () => {
        switchMainGame("ta_audit", true);
        playTone("snip");
      });
    }

    const swipeHeroBtn = document.getElementById("btnStartSwipeHero");
    if (swipeHeroBtn) {
      swipeHeroBtn.addEventListener("click", () => {
        switchMainGame("swipe", true);
        playTone("snip");
      });
    }

    document.getElementById("btnJumpMannequin").addEventListener("click", () => {
      switchMainGame("croc", true);
      switchMode("mannequin");
      playTone("snip");
    });

    // Crocodile stage bindings
    document.querySelectorAll(".angle-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentAngle = btn.dataset.angle;
        playTone("snip");
        renderCrocStage();
      });
    });

    document.getElementById("chkEnableTwist").addEventListener("change", () => {
      renderCrocStage();
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = Number(btn.dataset.sec);
        state.timerPreset = sec;
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        stopTimer(true);
      });
    });

    document.getElementById("btnTimerToggle").addEventListener("click", () => {
      if (state.timerRunning) {
        stopTimer(false);
      } else {
        startTimer();
      }
    });

    document.getElementById("btnRevealWord").addEventListener("click", () => {
      state.wordRevealed = true;
      document.getElementById("gostFactBox").hidden = true;
      playTone("snip");
      renderCrocStage();
      if (!state.timerRunning) startTimer();
    });

    document.getElementById("btnHideWord").addEventListener("click", () => {
      state.wordRevealed = false;
      renderCrocStage();
    });

    document.getElementById("btnWordGuessed").addEventListener("click", () => {
      advanceCrocCard(true);
    });

    document.getElementById("btnSkipCard").addEventListener("click", () => {
      advanceCrocCard(false);
    });

    document.getElementById("btnShowGostHint").addEventListener("click", () => {
      const cards = getWorkshopCards(state.currentWorkshop);
      const card = cards[state.deckIndices[state.currentWorkshop] % cards.length];
      const factBox = document.getElementById("gostFactBox");
      document.getElementById("gostFactText").textContent = card.fact;
      factBox.hidden = false;
      playTone("snip");
    });

    document.getElementById("btnNextSolo").addEventListener("click", () => {
      state.soloIdx = (state.soloIdx + 1) % DATA.soloScenes.length;
      playTone("snip");
      renderSoloMode();
    });

    document.getElementById("btnNextMannequin").addEventListener("click", () => {
      state.mannequinPtr = (state.mannequinPtr + 1) % state.mannequinOrder.length;
      state.mannequinHeadMatched = false;
      playTone("snip");
      renderMannequinChallenge();
    });

    // Alias-Quiz bindings
    document.querySelectorAll("[data-alias-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aliasMode = btn.dataset.aliasMode;
        playTone("snip");
        startNewAliasRound();
      });
    });

    document.querySelectorAll("[data-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aliasTopic = btn.dataset.topic;
        playTone("snip");
        startNewAliasRound();
      });
    });

    document.getElementById("btnAlias5050").addEventListener("click", applyAlias5050);

    document.getElementById("btnAliasHint").addEventListener("click", () => {
      if (state.aliasAnswered) return;
      state.aliasHintShown = true;
      document.getElementById("aliasHintBanner").hidden = false;
      document.getElementById("btnAliasHint").disabled = true;
      playTone("snip");
    });

    document.getElementById("btnAliasNextCard").addEventListener("click", () => {
      playTone("snip");
      advanceAliasCard();
    });

    document.getElementById("btnAliasSkipToNewRound").addEventListener("click", () => {
      playTone("snip");
      startNewAliasRound();
    });

    document.getElementById("btnAliasBlitzRestart").addEventListener("click", () => {
      playTone("snip");
      startNewAliasRound();
    });

    document.getElementById("btnAliasPlayAgain").addEventListener("click", () => {
      playTone("snip");
      startNewAliasRound();
    });

    document.getElementById("btnOpenDeckFromSummary").addEventListener("click", () => {
      playTone("snip");
      switchAliasSubView("deck");
    });

    document.querySelectorAll("[data-alias-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTone("snip");
        switchAliasSubView(btn.dataset.aliasView);
      });
    });

    document.getElementById("chkShowOptionPhotos").addEventListener("change", () => {
      if (!state.aliasAnswered) {
        renderAliasStage();
      }
    });

    document.querySelectorAll("[data-deck-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aliasDeckTopic = btn.dataset.deckTopic;
        playTone("snip");
        renderAliasDeckGallery();
      });
    });

    document.getElementById("btnToggleMaskDeckWords").addEventListener("click", () => {
      state.aliasDeckMaskWords = !state.aliasDeckMaskWords;
      state.aliasDeckUnmaskedIds = {};
      playTone("snip");
      renderAliasDeckGallery();
    });

    document.getElementById("chkShowAliasTaboo").addEventListener("change", (e) => {
      state.aliasTabooRevealed = e.target.checked;
      const card = state.aliasDeck[state.aliasPtr];
      const count = card ? card.taboo.length : 3;
      document.getElementById("aliasTabooChips").hidden = !state.aliasTabooRevealed;
      document.getElementById("aliasTabooHiddenNote").hidden = state.aliasTabooRevealed;
      document.getElementById("aliasTabooToggleText").textContent = state.aliasTabooRevealed
        ? "Скрыть табу-слова карточки"
        : `Показать табу-слова карточки (${count})`;
      playTone("snip");
    });

    document.getElementById("btnAliasSpeakNow").addEventListener("click", () => {
      if (state.aliasSpeaking) {
        stopAliasSpeech();
        return;
      }
      const card = state.aliasDeck[state.aliasPtr];
      if (!card) return;
      const spk = state.aliasSpeakerOverride !== null ? state.aliasSpeakerOverride : card.masterIdx;
      speakAliasCard(card, spk);
    });

    const chkAutoSpeak = document.getElementById("chkAliasAutoSpeak");
    chkAutoSpeak.checked = state.aliasAutoSpeak;
    chkAutoSpeak.addEventListener("change", (e) => {
      state.aliasAutoSpeak = e.target.checked;
      if (!state.aliasAutoSpeak) {
        stopAliasSpeech();
      } else if (state.aliasSubView === "quiz" && isAliasLiveVisible() && state.soundOn) {
        const card = state.aliasDeck[state.aliasPtr];
        if (card) {
          const spk = state.aliasSpeakerOverride !== null ? state.aliasSpeakerOverride : card.masterIdx;
          speakAliasCard(card, spk);
        }
      }
    });

    document.getElementById("btnSwitchToCrocFromSummary").addEventListener("click", () => {
      playTone("snip");
      switchMainGame("croc", true);
    });

    // Keyboard shortcuts 1-4 and Enter inside Alias-Quiz
    document.addEventListener("keydown", (e) => {
      if (state.activeGame !== "alias") return;
      if (!document.getElementById("introGate").hidden) return;
      if (!document.getElementById("modalRename").hidden) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

      if (["1", "2", "3", "4"].includes(e.key) && !state.aliasAnswered) {
        const idx = Number(e.key) - 1;
        const btns = document.querySelectorAll("#aliasOptionsGrid .alias-opt-btn");
        if (btns[idx] && !btns[idx].disabled) {
          btns[idx].click();
        }
      } else if (e.key === "Enter" && state.aliasAnswered && !document.getElementById("aliasFeedbackBox").hidden) {
        e.preventDefault();
        advanceAliasCard();
      }
    });

    // Header progress badge opens diploma
    const headerCmBtn = document.getElementById("headerCmPill");
    if (headerCmBtn) {
      headerCmBtn.addEventListener("click", openDiplomaModal);
    }

    // Sound toggle
    const soundBtn = document.getElementById("btnToggleSound");
    function syncSoundUI() {
      soundBtn.textContent = state.soundOn ? "Звук: вкл" : "Звук: выкл";
      soundBtn.classList.toggle("is-on", state.soundOn);
    }
    syncSoundUI();
    soundBtn.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      syncSoundUI();
      saveState();
      if (!state.soundOn) {
        stopAliasSpeech();
      } else {
        playTone("snip");
      }
    });

    // Zero-gravity flying Timur toggle
    const flyersBtn = document.getElementById("btnToggleFlyers");
    const flyersLayer = document.getElementById("timurFloaters");
    function syncFlyersUI() {
      if (flyersLayer) flyersLayer.hidden = !state.flyersOn;
      if (flyersBtn) {
        flyersBtn.textContent = state.flyersOn ? "Невесомость: вкл" : "Невесомость: выкл";
        flyersBtn.classList.toggle("is-on", state.flyersOn);
      }
    }
    syncFlyersUI();
    if (flyersBtn) {
      flyersBtn.addEventListener("click", () => {
        state.flyersOn = !state.flyersOn;
        saveState();
        syncFlyersUI();
        playTone("snip");
      });
    }

    // New Year snowfall & trees toggle
    function initHolidaySnow() {
      const glyphs = ["❄", "✻", "❅", "•"];
      ["snowLeft", "snowRight"].forEach((id) => {
        const box = document.getElementById(id);
        if (!box || box.childElementCount > 0) return;
        for (let i = 0; i < 24; i++) {
          const fl = document.createElement("span");
          fl.className = "snowflake";
          fl.textContent = glyphs[i % glyphs.length];
          const size = 10 + Math.round(Math.random() * 11);
          const leftPct = 4 + Math.round(Math.random() * 88);
          const dur = (6 + Math.random() * 7).toFixed(2);
          const delay = (-Math.random() * 12).toFixed(2);
          const opacity = (0.72 + Math.random() * 0.25).toFixed(2);
          fl.style.left = `${leftPct}%`;
          fl.style.fontSize = `${size}px`;
          fl.style.opacity = opacity;
          fl.style.animationDuration = `${dur}s`;
          fl.style.animationDelay = `${delay}s`;
          box.appendChild(fl);
        }
      });
    }

    const holidayBtn = document.getElementById("btnToggleHoliday");
    const holidayLayer = document.getElementById("holidaySideLayer");
    function syncHolidayUI() {
      if (holidayLayer) holidayLayer.hidden = !state.holidayOn;
      if (holidayBtn) {
        holidayBtn.textContent = state.holidayOn ? "Новый год: вкл" : "Новый год: выкл";
        holidayBtn.classList.toggle("is-on", state.holidayOn);
      }
    }
    initHolidaySnow();
    syncHolidayUI();
    if (holidayBtn) {
      holidayBtn.addEventListener("click", () => {
        state.holidayOn = !state.holidayOn;
        saveState();
        syncHolidayUI();
        playTone("snip");
      });
    }

    // Feature 1: Secret Code Redemption (ОВЕРЛОК-2026)
    const codeInput = document.getElementById("secretCodeInput");
    const codeBtn = document.getElementById("btnRedeemCode");
    const codeStatus = document.getElementById("secretCodeStatus");
    function syncSecretCodeUI() {
      if (!codeInput || !codeBtn || !codeStatus) return;
      if (state.codeRedeemed) {
        codeInput.value = "ОВЕРЛОК-2026";
        codeInput.disabled = true;
        codeBtn.disabled = true;
        codeStatus.textContent = "✓ Код активирован (+30 см на ленту)";
        codeStatus.className = "secret-code-status is-ok";
      } else {
        codeInput.disabled = false;
        codeBtn.disabled = false;
        codeStatus.textContent = "Найдите код в финале 4-й игры";
        codeStatus.className = "secret-code-status";
      }
    }
    syncSecretCodeUI();
    if (codeBtn && codeInput) {
      codeBtn.addEventListener("click", () => {
        if (state.codeRedeemed) return;
        const normalized = codeInput.value.trim().toUpperCase().replace(/[\s—–-]+/g, "");
        if (normalized === "ОВЕРЛОК2026") {
          state.codeRedeemed = true;
          saveState();
          syncSecretCodeUI();
          addCentimetres(30);
          playTone("win");
          launchAtelierConfetti(40);
          triggerTimurReaction("Код ОВЕРЛОК-2026 сработал! +30 см!", 3600);
        } else {
          playTone("buzz");
          codeStatus.textContent = "Неверный код! Пройди 4 раунда «Франкенштейн-Ателье».";
          codeStatus.className = "secret-code-status is-err";
        }
      });
    }

    // Feature 3: Interactive Care Tag Decoder Modal
    let activeCareIdx = 0;
    function getCareSvgIcon(id) {
      if (id === "wash") {
        return `<svg viewBox="0 0 40 40" fill="none"><path d="M5 13L9 31H31L35 13" stroke="#16202A" stroke-width="2.4" stroke-linejoin="round"/><path d="M7 17Q13 20 20 17Q27 14 33 17" stroke="#136A4E" stroke-width="2" fill="none"/><text x="20" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="#16202A">30°</text></svg>`;
      }
      if (id === "bleach") {
        return `<svg viewBox="0 0 40 40" fill="none"><polygon points="20,7 34,32 6,32" stroke="#16202A" stroke-width="2.4" stroke-linejoin="round"/><line x1="8" y1="10" x2="32" y2="33" stroke="#C93B33" stroke-width="2.6"/><line x1="32" y1="10" x2="8" y2="33" stroke="#C93B33" stroke-width="2.6"/></svg>`;
      }
      if (id === "dry") {
        return `<svg viewBox="0 0 40 40" fill="none"><rect x="8" y="8" width="24" height="24" stroke="#16202A" stroke-width="2.4"/><line x1="12" y1="20" x2="28" y2="20" stroke="#136A4E" stroke-width="3" stroke-linecap="round"/></svg>`;
      }
      if (id === "iron") {
        return `<svg viewBox="0 0 40 40" fill="none"><path d="M12 13H26L33 28H7C7 22 12 20 19 20H29" stroke="#16202A" stroke-width="2.4" stroke-linejoin="round"/><circle cx="17" cy="24.5" r="1.8" fill="#16202A"/><circle cx="23" cy="24.5" r="1.8" fill="#16202A"/></svg>`;
      }
      return `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="13" stroke="#16202A" stroke-width="2.4"/><text x="20" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#16202A">P</text></svg>`;
    }

    function renderCareLab() {
      const items = DATA.careSymbols || [];
      if (!items.length) return;
      const cur = items[activeCareIdx] || items[0];

      document.getElementById("careProgressBadge").textContent =
        `Расшифровано: ${Object.keys(state.careSolved).length} / ${items.length}`;

      const row = document.getElementById("careTagButtons");
      row.innerHTML = "";
      items.forEach((item, idx) => {
        const solved = !!state.careSolved[item.id];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "care-symbol-btn" + (idx === activeCareIdx ? " is-active" : "") + (solved ? " is-solved" : "");
        btn.innerHTML = `
          ${solved ? `<span class="care-symbol-done-mark">✓</span>` : ""}
          ${getCareSvgIcon(item.id)}
          <span class="care-symbol-caption">${escapeHtml(item.code)}</span>
        `;
        btn.addEventListener("click", () => {
          activeCareIdx = idx;
          playTone("snip");
          renderCareLab();
        });
        row.appendChild(btn);
      });

      document.getElementById("careDetailTitle").textContent = cur.name;
      document.getElementById("careDetailDesc").textContent = cur.gostDesc;
      document.getElementById("careQuizQuestion").textContent = cur.question;

      const optWrap = document.getElementById("careQuizOptions");
      const explainEl = document.getElementById("careQuizExplain");
      optWrap.innerHTML = "";
      const alreadySolved = !!state.careSolved[cur.id];
      explainEl.hidden = !alreadySolved;
      if (alreadySolved) explainEl.textContent = cur.explain;

      cur.options.forEach((optText, oIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "care-quiz-opt";
        if (alreadySolved && oIdx === cur.answer) b.classList.add("is-correct");
        b.disabled = alreadySolved;
        b.textContent = optText;
        b.addEventListener("click", () => {
          if (oIdx === cur.answer) {
            state.careSolved[cur.id] = true;
            saveState();
            addCentimetres(5);
            playTone("win");
            renderCareLab();
          } else {
            b.classList.add("is-wrong");
            b.disabled = true;
            playTone("buzz");
          }
        });
        optWrap.appendChild(b);
      });
    }

    const openCareBtn = document.getElementById("btnOpenCareLab");
    const closeCareBtn = document.getElementById("btnCloseCareLab");
    if (openCareBtn) {
      openCareBtn.addEventListener("click", () => {
        closeMobileMenu();
        renderCareLab();
        document.getElementById("modalCareLab").hidden = false;
        playTone("snip");
      });
    }
    if (closeCareBtn) {
      closeCareBtn.addEventListener("click", () => {
        document.getElementById("modalCareLab").hidden = true;
      });
    }

    // Feature 6: Surprise Gift Boxes under Christmas Trees
    const giftToast = document.getElementById("giftToast");
    const giftLeftBtn = document.getElementById("btnGiftLeft");
    const giftRightBtn = document.getElementById("btnGiftRight");
    function syncGiftsUI() {
      if (giftLeftBtn) {
        const opened = !!state.giftsOpened.left;
        giftLeftBtn.classList.toggle("is-opened", opened);
        giftLeftBtn.textContent = opened ? "✓" : "🎁";
      }
      if (giftRightBtn) {
        const opened = !!state.giftsOpened.right;
        giftRightBtn.classList.toggle("is-opened", opened);
        giftRightBtn.textContent = opened ? "✓" : "🎁";
      }
      const mobileGiftBtn = document.getElementById("btnMobileGift");
      if (mobileGiftBtn) {
        const openedCount = (state.giftsOpened.left ? 1 : 0) + (state.giftsOpened.right ? 1 : 0);
        mobileGiftBtn.textContent =
          openedCount >= 2 ? "🎁 Подарки (2/2 ✓)" : `🎁 Подарки (${openedCount}/2)`;
      }
    }
    syncGiftsUI();

    function handleGiftClick(side) {
      const titleEl = document.getElementById("giftToastTitle");
      const descEl = document.getElementById("giftToastDesc");
      if (state.giftsOpened[side]) {
        titleEl.textContent = "Эта коробка уже открыта!";
        descEl.textContent = "Бонус из этого подарка уже получен (обнулить можно через «Сбросить метры»).";
        giftToast.hidden = false;
        playTone("snip");
        return;
      }

      state.giftsOpened[side] = true;
      saveState();
      syncGiftsUI();
      playTone("win");
      launchAtelierConfetti(28);

      if (side === "left") {
        addCentimetres(10);
        titleEl.textContent = "Подарок от Деда Мороза: +10 см на ленту!";
        descEl.textContent = "Портновская лента стала длиннее на 10 см, а до диплома — ещё ближе!";
        triggerTimurReaction("Ого, +10 см из подарка под ёлкой!", 3200);
      } else {
        state.koketkaLives += 1;
        if (state.activeGame === "koketka") renderKoketkaUI();
        titleEl.textContent = "Швейный оберег: +1 допуск в 438 кабинет и шпаргалка!";
        descEl.textContent = "Запомни цифры конспекта: перекос ≤ 1,5°, отлёживание 24/48 ч, сварка от 30% синтетики, подкладка ≥ 40% → 3-й слой!";
        triggerTimurReaction("Супер! +1 допуск для Димы в 438-й!", 3200);
      }
      giftToast.hidden = false;
    }

    if (giftLeftBtn) giftLeftBtn.addEventListener("click", () => handleGiftClick("left"));
    if (giftRightBtn) giftRightBtn.addEventListener("click", () => handleGiftClick("right"));
    const mobileGiftBtnEl = document.getElementById("btnMobileGift");
    if (mobileGiftBtnEl) {
      mobileGiftBtnEl.addEventListener("click", () => {
        if (!state.giftsOpened.left) {
          handleGiftClick("left");
        } else if (!state.giftsOpened.right) {
          handleGiftClick("right");
        } else {
          showMobileToast("Оба новогодних подарка уже открыты! 🎁");
          playTone("snip");
        }
      });
    }
    const closeGiftBtn = document.getElementById("btnCloseGiftToast");
    if (closeGiftBtn && giftToast) {
      closeGiftBtn.addEventListener("click", () => {
        giftToast.hidden = true;
      });
    }

    // Reset quest progress
    document.getElementById("btnResetQuest").addEventListener("click", () => {
      stopTimer(true);
      stopAliasBlitzTimer(true);
      state.cm = 0;
      state.streak = 0;
      state.solvedCards = {};
      state.soloSolved = {};
      state.mannequinSolved = {};
      state.aliasSolvedGlobal = {};
      state.koketkaSolvedGlobal = {};
      state.codeRedeemed = false;
      state.careSolved = {};
      state.giftsOpened = {};
      state.diplomaShownOnce = false;
      state.taAuditSolved = false;
      state.zavodtsovSolved = false;
      state.swipeSolved = false;
      state.wordRevealed = false;
      saveState();
      renderMeasuringTape();
      renderCrocStage();
      syncSecretCodeUI();
      syncGiftsUI();
      if (state.activeGame === "alias") startNewAliasRound();
      if (state.activeGame === "koketka") resetKoketkaMission(state.koketkaBriefingDone);
      if (state.activeGame === "frank" && window.FrankensteinGame) window.FrankensteinGame.resetAll();
      if (window.TaAuditGame) window.TaAuditGame.resetAll();
      if (window.SwipeGostGame) window.SwipeGostGame.resetAll();
      if (typeof resetEmergencyQuestTimer === "function") resetEmergencyQuestTimer();
      playTone("snip");
    });

    // Rename modal bindings
    document.getElementById("btnOpenRename").addEventListener("click", () => {
      closeMobileMenu();
      openRenameModal();
    });
    document.getElementById("btnQuickRename").addEventListener("click", openRenameModal);
    document.getElementById("btnCloseRename").addEventListener("click", () => {
      document.getElementById("modalRename").hidden = true;
    });
    document.getElementById("btnSaveRename").addEventListener("click", () => {
      document.querySelectorAll("[data-rename-idx]").forEach((inp) => {
        const idx = Number(inp.dataset.renameIdx);
        const val = inp.value.trim();
        state.names[idx] = val || DATA.masters[idx].defaultName;
      });
      saveState();
      document.getElementById("modalRename").hidden = true;
      renderHeroCast();
      renderMeasuringTape();
      renderCrocStage();
      renderTeamLookbook();
      if (state.aliasDeck.length > 0) renderAliasStage();
      if (state.aliasSubView === "deck") renderAliasDeckGallery();
      if (state.activeGame === "koketka") renderKoketkaUI();
      else updateKoketkaNames();
      playTone("win");
    });

    // Operation Koketka bindings
    const kVideo = document.getElementById("koketkaVideoEl");
    const kCover = document.getElementById("koketkaPlayCover");
    const kBadge = document.getElementById("koketkaVideoStatusBadge");
    const kTip = document.getElementById("koketkaBriefingTip");

    function startKoketkaVideoPlayback() {
      kVideo.muted = false;
      kVideo.controls = true;
      kCover.hidden = true;
      const p = kVideo.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          kCover.hidden = false;
        });
      }
      if (kBadge) kBadge.textContent = "Идёт видео-инструктаж...";
    }

    kCover.addEventListener("click", (e) => {
      e.preventDefault();
      startKoketkaVideoPlayback();
    });

    kVideo.addEventListener("timeupdate", () => {
      if (kVideo.duration && isFinite(kVideo.duration) && kBadge) {
        const left = Math.max(0, Math.ceil(kVideo.duration - kVideo.currentTime));
        kBadge.textContent = `Видео-инструктаж · ${formatTime(left)}`;
      }
    });

    kVideo.addEventListener("ended", () => {
      if (kBadge) kBadge.textContent = "Инструктаж просмотрен · Готовы!";
      if (kTip) kTip.textContent = "Видео просмотрено — нажмите кнопку слева, чтобы вывести Диму на карту!";
      playTone("win");
    });

    document.getElementById("btnStartKoketkaMission").addEventListener("click", () => {
      try {
        kVideo.pause();
      } catch (_) {}
      state.koketkaBriefingDone = true;
      renderKoketkaUI();
      playTone("win");
    });

    document.getElementById("btnKoketkaRewatchVideo").addEventListener("click", () => {
      state.koketkaBriefingDone = false;
      renderKoketkaUI();
      kVideo.currentTime = 0;
      startKoketkaVideoPlayback();
    });

    document.getElementById("btnKoketkaStepForward").addEventListener("click", () => {
      if (state.koketkaStatus !== "playing") return;
      if (state.koketkaAnswered) {
        advanceKoketkaToNextQuestion();
      } else {
        const qBox = document.querySelector(".koketka-question-box");
        if (qBox) {
          qBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          qBox.style.outline = "3px solid var(--croc)";
          setTimeout(() => {
            qBox.style.outline = "";
          }, 650);
        }
        playTone("snip");
      }
    });

    document.getElementById("btnKoketkaHint").addEventListener("click", useKoketkaHint);
    document.getElementById("btnKoketka5050").addEventListener("click", useKoketka5050);
    document.getElementById("btnKoketkaNextStep").addEventListener("click", advanceKoketkaToNextQuestion);
    document.getElementById("btnKoketkaRestartMini").addEventListener("click", () => {
      playTone("snip");
      resetKoketkaMission(true);
    });
    document.getElementById("btnKoketkaPlayAgainWin").addEventListener("click", () => {
      playTone("snip");
      resetKoketkaMission(true);
    });
    document.getElementById("btnKoketkaRetryFail").addEventListener("click", () => {
      playTone("snip");
      resetKoketkaMission(true);
    });
    document.getElementById("btnKoketkaReviewFailVideo").addEventListener("click", () => {
      resetKoketkaMission(false);
      kVideo.currentTime = 0;
      startKoketkaVideoPlayback();
    });
    document.getElementById("btnKoketkaGoAlias").addEventListener("click", () => {
      playTone("snip");
      switchMainGame("alias", true);
    });
    document.getElementById("btnKoketkaGoCroc").addEventListener("click", () => {
      playTone("snip");
      switchMainGame("croc", true);
    });

    // Diploma modal bindings
    document.getElementById("btnShowDiplomaAnytime").addEventListener("click", openDiplomaModal);
    document.getElementById("btnCloseDiploma").addEventListener("click", () => {
      document.getElementById("modalDiploma").hidden = true;
    });

    // Intro Video Gate & Post-Video Two-Button Game Chooser
    const introGate = document.getElementById("introGate");
    const introVideoBlock = document.getElementById("introVideoBlock");
    const introChoiceBlock = document.getElementById("introChoiceBlock");
    const introVideo = document.getElementById("introVideoEl");
    const introCover = document.getElementById("introPlayCover");
    const introStatus = document.getElementById("introLiveStatus");
    const introTimerBadge = document.getElementById("introTimerBadge");

    function showPostVideoGameChooser() {
      try {
        introVideo.pause();
      } catch (_) {}
      introVideoBlock.hidden = true;
      introChoiceBlock.hidden = false;
      introTimerBadge.textContent = "Выбор игры квеста";
      playTone("win");
    }

    function launchChosenGameFromIntro(gameName) {
      introGate.hidden = true;
      document.body.classList.remove("intro-locked");
      switchMainGame(gameName, false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      playTone("win");
    }

    function startIntroPlayback() {
      introVideoBlock.hidden = false;
      introChoiceBlock.hidden = true;
      introVideo.muted = false;
      introVideo.controls = true;
      introCover.hidden = true;
      const playPromise = introVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          introVideo.controls = true;
          introCover.hidden = false;
        });
      }
      introStatus.textContent = "Идёт показ вступления — после ролика откроется выбор из четырёх игр";
    }

    function openIntroReplay() {
      stopAliasSpeech();
      stopTimer(false);
      stopAliasBlitzTimer(false);
      introGate.hidden = false;
      introVideoBlock.hidden = false;
      introChoiceBlock.hidden = true;
      document.body.classList.add("intro-locked");
      introVideo.currentTime = 0;
      startIntroPlayback();
    }

    introCover.addEventListener("click", (e) => {
      e.preventDefault();
      startIntroPlayback();
    });

    introVideo.addEventListener("timeupdate", () => {
      if (introVideo.duration && isFinite(introVideo.duration)) {
        const left = Math.max(0, Math.ceil(introVideo.duration - introVideo.currentTime));
        introTimerBadge.textContent = `До выбора игры: ${formatTime(left)}`;
      }
    });

    introVideo.addEventListener("ended", () => {
      showPostVideoGameChooser();
    });

    document.getElementById("btnSkipIntro").addEventListener("click", () => {
      showPostVideoGameChooser();
    });

    document.getElementById("btnChooseCrocAfterVideo").addEventListener("click", () => {
      launchChosenGameFromIntro("croc");
    });

    document.getElementById("btnChooseAliasAfterVideo").addEventListener("click", () => {
      launchChosenGameFromIntro("alias");
    });

    document.getElementById("btnChooseKoketkaAfterVideo").addEventListener("click", () => {
      launchChosenGameFromIntro("koketka");
    });

    const frankIntroBtn = document.getElementById("btnChooseFrankAfterVideo");
    if (frankIntroBtn) {
      frankIntroBtn.addEventListener("click", () => {
        launchChosenGameFromIntro("frank");
      });
    }

    const runnerIntroBtn = document.getElementById("btnChooseRunner3dAfterVideo");
    if (runnerIntroBtn) {
      runnerIntroBtn.addEventListener("click", () => {
        launchChosenGameFromIntro("runner3d");
      });
    }

    const taAuditIntroBtn = document.getElementById("btnChooseTaAuditAfterVideo");
    if (taAuditIntroBtn) {
      taAuditIntroBtn.addEventListener("click", () => {
        launchChosenGameFromIntro("ta_audit");
      });
    }

    const swipeIntroBtn = document.getElementById("btnChooseSwipeAfterVideo");
    if (swipeIntroBtn) {
      swipeIntroBtn.addEventListener("click", () => {
        launchChosenGameFromIntro("swipe");
      });
    }

    document.getElementById("btnRewatchFromChooser").addEventListener("click", () => {
      openIntroReplay();
    });

    document.getElementById("btnReplayIntro").addEventListener("click", () => {
      openIntroReplay();
    });

    // Strictly prevent any automatic background video playback on page load
    try {
      introVideo.pause();
      introVideo.currentTime = 0;
    } catch (_) {}
    introVideo.controls = false;
    introCover.hidden = false;

    if (kVideo) {
      try {
        kVideo.pause();
        kVideo.currentTime = 0;
      } catch (_) {}
    }

    ["taIntroVideoEl", "taOutroVideoEl", "swipeIntroVideoEl"].forEach((vidId) => {
      const v = document.getElementById(vidId);
      if (v) {
        try {
          v.pause();
          v.currentTime = 0;
        } catch (_) {}
      }
    });

    // Emergency Intro Overlay (z-index: 99999) + Persistent 45:00 Timer (sessionStorage)
    const emergencyOverlay = document.getElementById("emergencyIntroOverlay");
    const emergencyBigTimer = document.getElementById("emergencyBigTimer");
    const emergencyRefuseBanner = document.getElementById("emergencyRefuseBanner");
    const btnEmergencyHelp = document.getElementById("btnEmergencyHelp");
    const btnEmergencyRefuse = document.getElementById("btnEmergencyRefuse");
    const questFloatTimer = document.getElementById("questFloatTimer");
    const questFloatTimerDigits = document.getElementById("questFloatTimerDigits");

    const TIMER_STORAGE_KEY = "trikotazh_quest_timer_start_v1";
    const ZAVODTSOV_SHOWN_KEY = "zavodtsov_event_shown";
    const QUEST_TOTAL_SECONDS = 45 * 60;
    let timerStartMs = Date.now();

    const modalOtkZavodtsov = document.getElementById("modalOtkZavodtsov");
    const otkZavQuestionStep = document.getElementById("otkZavQuestionStep");
    const otkZavSuccessStep = document.getElementById("otkZavSuccessStep");
    const otkZavWarn = document.getElementById("otkZavWarn");
    let pausedCrocForZav = false;
    let pausedAliasForZav = false;

    function isZavodtsovShown() {
      try {
        return sessionStorage.getItem(ZAVODTSOV_SHOWN_KEY) === "true";
      } catch (_) {
        return false;
      }
    }

    function openZavodtsovModal() {
      if (!modalOtkZavodtsov || !modalOtkZavodtsov.hidden) return;
      try {
        sessionStorage.setItem(ZAVODTSOV_SHOWN_KEY, "true");
      } catch (_) {}

      pausedCrocForZav = !!state.timerRunning;
      if (pausedCrocForZav) stopTimer(false);
      pausedAliasForZav = !!state.aliasBlitzRunning;
      if (pausedAliasForZav) stopAliasBlitzTimer(false);
      if (window.Runner3DGame && typeof window.Runner3DGame.pauseForModal === "function") {
        window.Runner3DGame.pauseForModal();
      }
      if (window.SwipeGostGame && typeof window.SwipeGostGame.pauseForModal === "function") {
        window.SwipeGostGame.pauseForModal();
      }

      if (otkZavQuestionStep) otkZavQuestionStep.hidden = false;
      if (otkZavSuccessStep) otkZavSuccessStep.hidden = true;
      if (otkZavWarn) otkZavWarn.hidden = true;
      document.querySelectorAll("#otkZavOptions .otk-zav-opt").forEach((b) => {
        b.classList.remove("is-wrong");
        b.disabled = false;
      });

      modalOtkZavodtsov.hidden = false;
      playTone("alarm");
    }

    function closeZavodtsovModal() {
      if (modalOtkZavodtsov) modalOtkZavodtsov.hidden = true;
      if (pausedCrocForZav && state.activeGame === "croc") startTimer();
      if (pausedAliasForZav && state.activeGame === "alias") startAliasBlitzTimer();
      pausedCrocForZav = false;
      pausedAliasForZav = false;
      if (window.Runner3DGame && typeof window.Runner3DGame.resumeFromModal === "function") {
        window.Runner3DGame.resumeFromModal();
      }
      if (window.SwipeGostGame && typeof window.SwipeGostGame.resumeFromModal === "function") {
        window.SwipeGostGame.resumeFromModal();
      }
    }

    document.querySelectorAll("#otkZavOptions .otk-zav-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.zavOpt);
        if (idx === 0) {
          if (otkZavQuestionStep) otkZavQuestionStep.hidden = true;
          if (otkZavSuccessStep) otkZavSuccessStep.hidden = false;
          if (!state.zavodtsovSolved) {
            state.zavodtsovSolved = true;
            saveState();
            addCentimetres(15);
          }
          playTone("win");
          launchAtelierConfetti(42);
          triggerTimurReaction("Александр Заводцов спасён! +15 см!", 3800);
        } else {
          btn.classList.remove("is-wrong");
          void btn.offsetWidth;
          btn.classList.add("is-wrong");
          btn.disabled = true;
          if (otkZavWarn) otkZavWarn.hidden = false;
          playTone("buzz");
        }
      });
    });

    const btnCloseOtkZav = document.getElementById("btnCloseOtkZav");
    if (btnCloseOtkZav) {
      btnCloseOtkZav.addEventListener("click", () => {
        playTone("snip");
        closeZavodtsovModal();
      });
    }

    // Manual trigger 1: triple-click on floating OTK badge
    if (questFloatTimer) {
      let otkTapCount = 0;
      let otkTapResetId = null;
      questFloatTimer.addEventListener("click", () => {
        otkTapCount += 1;
        if (otkTapResetId) clearTimeout(otkTapResetId);
        if (otkTapCount >= 3) {
          otkTapCount = 0;
          openZavodtsovModal();
        } else {
          otkTapResetId = setTimeout(() => {
            otkTapCount = 0;
          }, 850);
        }
      });
    }

    // Manual trigger 2: keyboard shortcut KeyZ
    document.addEventListener("keydown", (e) => {
      if (e.code !== "KeyZ" || e.ctrlKey || e.altKey || e.metaKey) return;
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (emergencyOverlay && !emergencyOverlay.hidden) return;
      e.preventDefault();
      openZavodtsovModal();
    });

    try {
      const savedStart = Number(sessionStorage.getItem(TIMER_STORAGE_KEY));
      if (savedStart && isFinite(savedStart) && savedStart <= Date.now()) {
        timerStartMs = savedStart;
      } else {
        sessionStorage.setItem(TIMER_STORAGE_KEY, String(timerStartMs));
      }
    } catch (_) {}

    function formatQuestCountdown(totalSec) {
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    function updateQuestTimerUI() {
      const elapsedSec = Math.max(0, Math.floor((Date.now() - timerStartMs) / 1000));
      const remaining = Math.max(0, QUEST_TOTAL_SECONDS - elapsedSec);
      const formatted = formatQuestCountdown(remaining);
      if (emergencyBigTimer) emergencyBigTimer.textContent = formatted;
      if (questFloatTimerDigits) questFloatTimerDigits.textContent = formatted;
      if (questFloatTimer) questFloatTimer.classList.toggle("is-urgent", remaining < 300);

      if (remaining <= 300 && emergencyOverlay && emergencyOverlay.hidden && !isZavodtsovShown()) {
        openZavodtsovModal();
      }
    }

    function resetEmergencyQuestTimer() {
      timerStartMs = Date.now();
      try {
        sessionStorage.setItem(TIMER_STORAGE_KEY, String(timerStartMs));
        sessionStorage.removeItem(ZAVODTSOV_SHOWN_KEY);
      } catch (_) {}
      updateQuestTimerUI();
    }

    updateQuestTimerUI();
    setInterval(updateQuestTimerUI, 1000);

    function dismissEmergencyOverlay() {
      try {
        introVideo.pause();
        introVideo.currentTime = 0;
      } catch (_) {}
      introVideo.controls = false;
      introCover.hidden = false;

      if (emergencyOverlay) {
        emergencyOverlay.classList.add("is-hiding");
        setTimeout(() => {
          emergencyOverlay.hidden = true;
          if (questFloatTimer) questFloatTimer.hidden = false;
        }, 380);
      } else if (questFloatTimer) {
        questFloatTimer.hidden = false;
      }
    }

    if (btnEmergencyHelp) {
      btnEmergencyHelp.addEventListener("click", () => {
        btnEmergencyHelp.disabled = true;
        if (btnEmergencyRefuse) btnEmergencyRefuse.disabled = true;
        playTone("alarm");
        dismissEmergencyOverlay();
      });
    }

    if (btnEmergencyRefuse) {
      btnEmergencyRefuse.addEventListener("click", () => {
        if (btnEmergencyHelp) btnEmergencyHelp.disabled = true;
        btnEmergencyRefuse.disabled = true;
        playTone("alarm");
        if (emergencyRefuseBanner) emergencyRefuseBanner.hidden = false;
        setTimeout(() => {
          dismissEmergencyOverlay();
        }, 1800);
      });
    }
  }

  window.QUEST_BRIDGE = {
    addCm: addCentimetres,
    switchGame: switchMainGame,
    isSoundOn: () => state.soundOn,
    timurSay: triggerTimurReaction,
    confetti: launchAtelierConfetti,
    isTaAuditAwarded: () => !!state.taAuditSolved,
    markTaAuditAwarded: () => {
      state.taAuditSolved = true;
      saveState();
    },
    isSwipeAwarded: () => !!state.swipeSolved,
    markSwipeAwarded: () => {
      state.swipeSolved = true;
      saveState();
    }
  };

  // Boot
  loadState();
  bindEvents();
  renderHeroCast();
  renderMeasuringTape();
  renderCrocStage();
  renderTeamLookbook();
  startNewAliasRound();
})();
