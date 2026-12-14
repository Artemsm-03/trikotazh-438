(function () {
  const CORRECT_OPTION = 1;
  const AUDIT_SECONDS = 30;

  let initialized = false;
  let currentStage = 1;
  let auditLeft = AUDIT_SECONDS;
  let auditTimerId = null;

  let outroAudioCtx = null;
  function playTaTone(kind) {
    const bridge = window.QUEST_BRIDGE;
    if (bridge && typeof bridge.isSoundOn === "function" && !bridge.isSoundOn()) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!outroAudioCtx) outroAudioCtx = new Ctx();
      const now = outroAudioCtx.currentTime;
      const osc = outroAudioCtx.createOscillator();
      const gain = outroAudioCtx.createGain();
      osc.connect(gain);
      gain.connect(outroAudioCtx.destination);

      if (kind === "wrong") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(195, now);
        osc.frequency.linearRampToValueAtTime(125, now + 0.22);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.start(now);
        osc.stop(now + 0.35);
      }
    } catch (_) {}
  }

  function el(id) {
    return document.getElementById(id);
  }

  function stopAuditTimer() {
    if (auditTimerId) {
      clearInterval(auditTimerId);
      auditTimerId = null;
    }
  }

  function pauseAllVideos() {
    ["taIntroVideoEl", "taOutroVideoEl"].forEach((id) => {
      const vid = el(id);
      if (vid && !vid.paused) {
        try {
          vid.pause();
        } catch (_) {}
      }
    });
  }

  function updateStagePills(stageNum) {
    [1, 2, 3].forEach((n) => {
      const pill = el("taStagePill" + n);
      if (!pill) return;
      pill.classList.toggle("is-active", n === stageNum);
      pill.classList.toggle("is-done", n < stageNum);
    });
  }

  function showStage(stageNum) {
    currentStage = stageNum;
    stopAuditTimer();
    pauseAllVideos();
    updateStagePills(stageNum);

    [1, 2, 3].forEach((n) => {
      const box = el("taStage" + n);
      if (box) box.hidden = n !== stageNum;
    });
  }

  function enterStage1() {
    showStage(1);
    const vid = el("taIntroVideoEl");
    const cover = el("taIntroPlayCover");
    const fallback = el("taIntroFallback");
    if (fallback) fallback.hidden = true;
    if (cover) cover.hidden = false;
    if (vid) {
      vid.hidden = false;
      vid.controls = false;
      try {
        vid.pause();
        vid.currentTime = 0;
      } catch (_) {}
    }
  }

  function updateAuditTimerUI() {
    const timerEl = el("taAuditTimer");
    if (!timerEl) return;
    timerEl.textContent = `00:${String(Math.max(0, auditLeft)).padStart(2, "0")}`;
    timerEl.classList.toggle("is-urgent", auditLeft <= 10);
  }

  function enterStage2() {
    showStage(2);
    auditLeft = AUDIT_SECONDS;
    updateAuditTimerUI();

    const fb = el("taAuditFeedback");
    if (fb) {
      fb.hidden = true;
      fb.textContent = "Неверно! Татьяна Артуровна не примет такой отчёт — попробуйте ещё раз!";
    }

    document.querySelectorAll("#taAuditOptions .ta-audit-opt").forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("is-wrong", "is-correct");
    });

    auditTimerId = setInterval(() => {
      if (auditLeft > 0) {
        auditLeft -= 1;
        updateAuditTimerUI();
        if (auditLeft === 0 && fb) {
          fb.hidden = false;
          fb.textContent = "Время вышло! Татьяна Артуровна у двери — скорее выберите правильный ответ!";
          playTaTone("wrong");
        }
      }
    }, 1000);
  }

  function showOutroFallback() {
    const vid = el("taOutroVideoEl");
    const fb = el("taOutroFallback");
    if (vid) {
      try {
        vid.pause();
      } catch (_) {}
      vid.hidden = true;
    }
    if (fb) fb.hidden = false;
  }

  function enterStage3(justAwardedNow) {
    showStage(3);

    const banner = el("taOutroWinBanner");
    if (banner) {
      banner.textContent = justAwardedNow
        ? "✅ ПАРТИЯ СПАСЕНА! +20 СМ НА ПОРТНОВСКУЮ ЛЕНТУ"
        : "✅ ПАРТИЯ СПАСЕНА! (+20 СМ УЖЕ НАЧИСЛЕНЫ НА ПОРТНОВСКУЮ ЛЕНТУ)";
    }

    const vid = el("taOutroVideoEl");
    const fb = el("taOutroFallback");
    if (fb) fb.hidden = true;

    if (!vid) {
      showOutroFallback();
      return;
    }

    vid.hidden = false;
    vid.controls = true;

    if (vid.error || vid.networkState === 3) {
      showOutroFallback();
      return;
    }

    try {
      vid.currentTime = 0;
      vid.muted = false;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (vid.error || vid.networkState === 3) {
            showOutroFallback();
          }
        });
      }
    } catch (_) {
      showOutroFallback();
    }
  }

  function handleOptionClick(btn) {
    const idx = Number(btn.dataset.taOpt);
    const fb = el("taAuditFeedback");

    if (idx === CORRECT_OPTION) {
      stopAuditTimer();
      btn.classList.add("is-correct");
      playTaTone("win");

      const bridge = window.QUEST_BRIDGE;
      let justAwarded = false;
      if (bridge) {
        const already = typeof bridge.isTaAuditAwarded === "function" && bridge.isTaAuditAwarded();
        if (!already) {
          if (typeof bridge.markTaAuditAwarded === "function") bridge.markTaAuditAwarded();
          if (typeof bridge.addCm === "function") bridge.addCm(20);
          justAwarded = true;
        }
        if (typeof bridge.confetti === "function") bridge.confetti(38);
        if (typeof bridge.timurSay === "function") {
          bridge.timurSay("Партия спасена! Татьяна Артуровна довольна! +20 см!", 3600);
        }
      }

      enterStage3(justAwarded);
    } else {
      btn.classList.add("is-wrong");
      btn.disabled = true;
      playTaTone("wrong");
      if (fb) {
        fb.textContent = "Неверно! Татьяна Артуровна не примет такой отчёт — попробуйте ещё раз!";
        fb.hidden = false;
      }
    }
  }

  function bindEventsOnce() {
    if (initialized) return;
    initialized = true;

    const introVid = el("taIntroVideoEl");
    const introCover = el("taIntroPlayCover");
    const introFallback = el("taIntroFallback");

    function startStage1Video() {
      if (!introVid) {
        enterStage2();
        return;
      }
      if (introVid.error || introVid.networkState === 3) {
        introVid.hidden = true;
        if (introCover) introCover.hidden = true;
        if (introFallback) introFallback.hidden = false;
        return;
      }
      if (introCover) introCover.hidden = true;
      introVid.muted = false;
      introVid.controls = true;
      const p = introVid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (introVid.error || introVid.networkState === 3) {
            introVid.hidden = true;
            if (introFallback) introFallback.hidden = false;
          } else if (introCover) {
            introCover.hidden = false;
          }
        });
      }
    }

    if (introCover) {
      introCover.addEventListener("click", (e) => {
        e.preventDefault();
        startStage1Video();
      });
    }

    if (introVid) {
      introVid.addEventListener("ended", () => {
        if (currentStage === 1) enterStage2();
      });
      introVid.addEventListener("error", () => {
        introVid.hidden = true;
        if (introCover) introCover.hidden = true;
        if (introFallback) introFallback.hidden = false;
      });
    }

    const introFallbackBtn = el("btnTaIntroFallbackNext");
    if (introFallbackBtn) {
      introFallbackBtn.addEventListener("click", enterStage2);
    }

    const skipBtn = el("btnTaSkipIntro");
    if (skipBtn) {
      skipBtn.addEventListener("click", enterStage2);
    }

    document.querySelectorAll("#taAuditOptions .ta-audit-opt").forEach((btn) => {
      btn.addEventListener("click", () => handleOptionClick(btn));
    });

    const outroVid = el("taOutroVideoEl");
    if (outroVid) {
      outroVid.addEventListener("error", () => {
        if (currentStage === 3) showOutroFallback();
      });
    }

    const replayBtn = el("btnTaReplayStage");
    if (replayBtn) {
      replayBtn.addEventListener("click", enterStage1);
    }

    function goNextGame() {
      const bridge = window.QUEST_BRIDGE;
      if (bridge && typeof bridge.switchGame === "function") {
        bridge.switchGame("croc", true);
      }
    }

    const nextBtn = el("btnTaNextGame");
    if (nextBtn) nextBtn.addEventListener("click", goNextGame);

    const fbNextBtn = el("btnTaFallbackNextGame");
    if (fbNextBtn) fbNextBtn.addEventListener("click", goNextGame);
  }

  window.TaAuditGame = {
    onEnter() {
      bindEventsOnce();
      enterStage1();
    },
    onLeave() {
      stopAuditTimer();
      pauseAllVideos();
    },
    resetAll() {
      stopAuditTimer();
      pauseAllVideos();
      currentStage = 1;
      if (initialized) enterStage1();
    }
  };
})();
