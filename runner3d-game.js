(function () {
  const REVIVE_QUESTIONS = [
    {
      q: "Какой допустимый перекос выкроенных деталей от долевой нити по конспекту?",
      options: ["Не более 1,5°", "До 10°", "Не нормируется"],
      a: 0
    },
    {
      q: "Сколько часов должно отлёживаться толстое трикотажное полотно перед раскроем?",
      options: ["48 часов", "2 часа", "12 часов"],
      a: 0
    },
    {
      q: "Как называется дефект ВТО в виде блестящих пятен от перегрева утюга?",
      options: ["Ласы", "Пиллинг", "Сукрутины"],
      a: 0
    },
    {
      q: "При какой минимальной доле термопластичных волокон возможна сварка деталей?",
      options: ["Не менее 30%", "От 5%", "Только 100% хлопок"],
      a: 0
    },
    {
      q: "Какой базовый ГОСТ устанавливает термины швейных и трикотажных изделий?",
      options: ["ГОСТ 17037-2022", "ТР ТС 099/2020", "ГОСТ 1050-88"],
      a: 0
    }
  ];

  const LANES = [-2.35, 0, 2.35];
  const FINISH_DISTANCE = 1000;
  const SAFE_STRAIGHT_DISTANCE = 950;
  const DOOR_APPEAR_DISTANCE = 960;

  const rState = {
    initialized: false,
    active: false,
    running: false,
    crashed: false,
    finished: false,
    pausedByModal: false,
    cameraMode: "fp", // "fp" (1st person default) | "tp" (3rd person 3D Stepa)
    lane: 1,
    playerX: 0,
    playerY: 0,
    velY: 0,
    isJumping: false,
    slideTimer: 0,
    speed: 14,
    distance: 0,
    score: 0,
    bestScore: 0,
    scissorsCount: 0,
    needleCount: 0,
    buttonCount: 0,
    cmAwardedBlocks: 0,
    revivedUsed: false,
    invulnTimer: 0,
    spawnTimer: 0,
    runTime: 0
  };

  let scene = null;
  let camera = null;
  let renderer = null;
  let animFrameId = null;
  let lastTs = 0;

  let stepaGroup = null;
  let leftArmPivot = null;
  let rightArmPivot = null;
  let leftLegPivot = null;
  let rightLegPivot = null;
  let fpArmsGroup = null;
  let fpLeftArm = null;
  let fpRightArm = null;
  let chaserBannerGroup = null;
  let finishDoorGroup = null;
  let floorTapeTex = null;

  const entities = []; // active obstacles & collectibles
  let propsPool = []; // scrolling atelier rolls / pillars

  let audioCtx = null;
  function isSoundOn() {
    if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.isSoundOn === "function") {
      return window.QUEST_BRIDGE.isSoundOn();
    }
    return true;
  }

  function playSfx(kind) {
    if (!isSoundOn()) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (kind === "button") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(990, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (kind === "needle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (kind === "scissors") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(784, now);
        osc.frequency.setValueAtTime(1046.5, now + 0.05);
        osc.frequency.setValueAtTime(1318.5, now + 0.1);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === "jump") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (kind === "slide") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.15);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (kind === "crash") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(75, now + 0.35);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.39);
      }
    } catch (_) {}
  }

  // Procedural measuring-tape floor canvas texture
  function createTapeFloorTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Warm atelier parquet / cutting mat base
    ctx.fillStyle = "#ECEAE2";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle cutting grid
    ctx.strokeStyle = "rgba(22, 32, 42, 0.08)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // 2 yellow tailor measuring tape lane dividers
    [170, 342].forEach((lx) => {
      ctx.fillStyle = "#F0C239";
      ctx.fillRect(lx - 10, 0, 20, 512);
      ctx.fillStyle = "#16202A";
      for (let y = 0; y < 512; y += 32) {
        ctx.fillRect(lx - 10, y, 10, 3);
        ctx.fillRect(lx - 10, y + 16, 6, 2);
      }
    });

    // Edge curbs
    ctx.fillStyle = "#136A4E";
    ctx.fillRect(0, 0, 22, 512);
    ctx.fillRect(490, 0, 22, 512);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 14);
    return tex;
  }

  // Build Stepa in 3D matching his real photo (black shirt, black trousers, dark-blue suede loafers, real face & back head)
  function buildStepa3DModel() {
    const loader = new THREE.TextureLoader();
    const faceTex = loader.load("assets/team/m2_face_3d.jpg");
    const backTex = loader.load("assets/team/m2_back_head_3d.jpg");

    const hairMat = new THREE.MeshStandardMaterial({ color: 0x332319, roughness: 0.78 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6bca0, roughness: 0.72 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.65 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x14171c, roughness: 0.72 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x263859, roughness: 0.85 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xe2dac8, roughness: 0.8 });

    const root = new THREE.Group();

    // Torso (black tailored dress shirt)
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.76, 0.34), shirtMat);
    torso.position.y = 1.24;
    torso.castShadow = true;
    root.add(torso);

    // Shirt placket & 4 tiny buttons on +Z front
    const placket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.02), new THREE.MeshStandardMaterial({ color: 0x252b34, roughness: 0.5 }));
    placket.position.set(0, 1.24, 0.175);
    root.add(placket);
    for (let i = 0; i < 4; i++) {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.015, 10), new THREE.MeshStandardMaterial({ color: 0x0d1014 }));
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0, 1.46 - i * 0.14, 0.186);
      root.add(btn);
    }

    // Belt & silver buckle
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.08, 0.36), new THREE.MeshStandardMaterial({ color: 0x0d0f12, roughness: 0.45 }));
    belt.position.y = 0.86;
    root.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.03), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.25 }));
    buckle.position.set(0, 0.86, 0.185);
    root.add(buckle);

    // Collar flaps + Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.16, 14), skinMat);
    neck.position.y = 1.66;
    root.add(neck);
    const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.14), shirtMat);
    collarL.position.set(-0.1, 1.63, 0.08);
    collarL.rotation.z = -0.28;
    root.add(collarL);
    const collarR = collarL.clone();
    collarR.position.x = 0.1;
    collarR.rotation.z = 0.28;
    root.add(collarR);

    // Head Box with real Face (+Z, idx 4) and real Back Hair (-Z, idx 5)
    const headMats = [
      hairMat, // +X side
      hairMat, // -X side
      hairMat, // +Y top
      skinMat, // -Y chin underside
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.6 }), // +Z front
      new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.72 }) // -Z back
    ];
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.56), headMats);
    head.position.y = 2.02;
    head.castShadow = true;
    root.add(head);

    // 3D tousled top hair crown & side bangs matching Stepa's hairstyle
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.14, 0.60), hairMat);
    hairTop.position.set(0, 2.34, -0.01);
    root.add(hairTop);

    // Articulated Arms (pivots at shoulders)
    function makeArm(xOffset) {
      const pivot = new THREE.Group();
      pivot.position.set(xOffset, 1.54, 0);
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.64, 0.22), shirtMat);
      sleeve.position.y = -0.30;
      sleeve.castShadow = true;
      pivot.add(sleeve);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), skinMat);
      hand.position.y = -0.68;
      pivot.add(hand);
      return pivot;
    }
    leftArmPivot = makeArm(-0.46);
    rightArmPivot = makeArm(0.46);
    root.add(leftArmPivot, rightArmPivot);

    // Articulated Legs (black trousers + navy suede loafers with cream soles)
    function makeLeg(xOffset) {
      const pivot = new THREE.Group();
      pivot.position.set(xOffset, 0.82, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.74, 0.28), pantsMat);
      leg.position.y = -0.37;
      leg.castShadow = true;
      pivot.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.11, 0.38), shoeMat);
      shoe.position.set(0, -0.77, 0.05);
      pivot.add(shoe);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.04, 0.39), soleMat);
      sole.position.set(0, -0.83, 0.05);
      pivot.add(sole);
      return pivot;
    }
    leftLegPivot = makeLeg(-0.18);
    rightLegPivot = makeLeg(0.18);
    root.add(leftLegPivot, rightLegPivot);

    return root;
  }

  // First-person animated sleeves attached to camera
  function buildFirstPersonArms() {
    const group = new THREE.Group();
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.65 });
    const cuffMat = new THREE.MeshStandardMaterial({ color: 0x282f38, roughness: 0.5 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6bca0, roughness: 0.7 });

    function makeFpSleeve(side) {
      const arm = new THREE.Group();
      const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.56), shirtMat);
      sleeve.position.set(0, 0, -0.18);
      arm.add(sleeve);
      const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.145, 0.08), cuffMat);
      cuff.position.set(0, 0, -0.45);
      arm.add(cuff);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.16), skinMat);
      hand.position.set(0, 0.01, -0.56);
      arm.add(hand);
      arm.position.set(side * 0.44, -0.34, -0.18);
      arm.rotation.y = side * -0.18;
      return arm;
    }

    fpLeftArm = makeFpSleeve(-1);
    fpRightArm = makeFpSleeve(1);
    group.add(fpLeftArm, fpRightArm);
    return group;
  }

  // 3D Collectibles: Button, Needle, Scissors
  function createCollectibleMesh(kind) {
    const group = new THREE.Group();
    if (kind === "button") {
      // Gold/yellow 4-hole tailor button
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.12, 20),
        new THREE.MeshStandardMaterial({ color: 0xf0c239, metalness: 0.35, roughness: 0.3, emissive: 0x4a3805 })
      );
      disc.rotation.x = Math.PI / 2;
      group.add(disc);
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.055, 8, 20),
        new THREE.MeshStandardMaterial({ color: 0x16202a, roughness: 0.5 })
      );
      rim.position.z = 0.04;
      group.add(rim);
      [[-0.1, 0.1], [0.1, 0.1], [-0.1, -0.1], [0.1, -0.1]].forEach(([hx, hy]) => {
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 8), new THREE.MeshBasicMaterial({ color: 0x16202a }));
        hole.rotation.x = Math.PI / 2;
        hole.position.set(hx, hy, 0);
        group.add(hole);
      });
    } else if (kind === "needle") {
      // Silver sewing needle + red thread loop
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.012, 1.25, 10),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 })
      );
      shaft.rotation.z = -0.35;
      group.add(shaft);
      const eye = new THREE.Mesh(
        new THREE.TorusGeometry(0.08, 0.025, 8, 14),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      eye.position.set(0.2, 0.55, 0);
      group.add(eye);
      const thread = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.028, 6, 16, Math.PI * 1.4),
        new THREE.MeshStandardMaterial({ color: 0xc93b33, roughness: 0.5, emissive: 0x450b08 })
      );
      thread.position.set(0.32, 0.42, 0);
      group.add(thread);
    } else {
      // Tailor Scissors (+30 pts)
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.88, roughness: 0.18 });
      const handleMat = new THREE.MeshStandardMaterial({ color: 0xc93b33, roughness: 0.4, emissive: 0x3b0a07 });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.04), bladeMat);
      b1.rotation.z = 0.34;
      b1.position.y = 0.12;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.95, 0.04), bladeMat);
      b2.rotation.z = -0.34;
      b2.position.y = 0.12;
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 16), handleMat);
      r1.position.set(-0.24, -0.4, 0);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 16), handleMat);
      r2.position.set(0.24, -0.4, 0);
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), new THREE.MeshStandardMaterial({ color: 0xf0c239, metalness: 0.7 }));
      screw.rotation.x = Math.PI / 2;
      group.add(b1, b2, r1, r2, screw);
    }
    return group;
  }

  // 3D Obstacles: Overlock (jump), Red Thread Gate (slide), Fabric Roll Stack (dodge)
  function createObstacleMesh(obsKind) {
    const group = new THREE.Group();
    if (obsKind === "overlock") {
      // Low white-and-emerald overlock sewing machine obstacle (jump over with W)
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 0.85, 1.05),
        new THREE.MeshStandardMaterial({ color: 0xfaf9f5, roughness: 0.45 })
      );
      body.position.y = 0.43;
      const accent = new THREE.Mesh(
        new THREE.BoxGeometry(1.58, 0.20, 1.08),
        new THREE.MeshStandardMaterial({ color: 0x136a4e, roughness: 0.4 })
      );
      accent.position.y = 0.85;
      // 3 thread cones on top
      [ -0.45, 0, 0.45 ].forEach((cx, i) => {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(0.13, 0.34, 12),
          new THREE.MeshStandardMaterial({ color: i === 1 ? 0xc93b33 : 0xf0c239, roughness: 0.5 })
        );
        cone.position.set(cx, 1.10, -0.2);
        group.add(cone);
      });
      group.add(body, accent);
    } else if (obsKind === "threadbar") {
      // High horizontal crimson laser-thread bar (slide under with S)
      const poleMat = new THREE.MeshStandardMaterial({ color: 0x16202a, roughness: 0.5 });
      const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.3, 10), poleMat);
      pL.position.set(-0.92, 1.15, 0);
      const pR = pL.clone();
      pR.position.x = 0.92;
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 1.96, 12),
        new THREE.MeshStandardMaterial({ color: 0xc93b33, emissive: 0x6e1410, roughness: 0.35 })
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.y = 1.65;
      const tag = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.42, 0.14),
        new THREE.MeshStandardMaterial({ color: 0xf0c239, roughness: 0.45 })
      );
      tag.position.set(0, 1.95, 0);
      group.add(pL, pR, bar, tag);
    } else {
      // Tall fabric roll stack (dodge with A / D)
      const rollMat1 = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 });
      const rollMat2 = new THREE.MeshStandardMaterial({ color: 0xc93b33, roughness: 0.65 });
      for (let i = 0; i < 3; i++) {
        const roll = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.45, 1.75, 16),
          i % 2 === 0 ? rollMat1 : rollMat2
        );
        roll.rotation.z = Math.PI / 2;
        roll.position.y = 0.45 + i * 0.78;
        group.add(roll);
      }
    }
    return group;
  }

  function initThreeWorld() {
    const host = document.getElementById("runner3dCanvasHost");
    if (!host) return false;

    if (typeof THREE === "undefined") {
      host.innerHTML = `<div class="runner3d-fallback">Не удалось загрузить библиотеку Three.js — проверьте подключение к интернету.</div>`;
      return false;
    }

    try {
      const w = host.clientWidth || 860;
      const h = host.clientHeight || 460;

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x131b24);
      scene.fog = new THREE.FogExp2(0x131b24, 0.022);

      camera = new THREE.PerspectiveCamera(62, w / h, 0.1, 140);
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      host.innerHTML = "";
      host.appendChild(renderer.domElement);

      // Studio Lighting
      const hemi = new THREE.HemisphereLight(0xfffbeb, 0x1e293b, 1.05);
      scene.add(hemi);
      const dir = new THREE.DirectionalLight(0xffffff, 1.1);
      dir.position.set(6, 14, 10);
      scene.add(dir);
      const rim = new THREE.DirectionalLight(0xf0c239, 0.45);
      rim.position.set(-8, 6, -12);
      scene.add(rim);

      // Endless Floor with Tailor Measuring Tape markings
      floorTapeTex = createTapeFloorTexture();
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(8.2, 130),
        new THREE.MeshStandardMaterial({ map: floorTapeTex, roughness: 0.85 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.z = -50;
      scene.add(floor);

      // Atelier side rails & repeating colorful fabric bolts along the corridor
      const railGeo = new THREE.BoxGeometry(0.35, 0.35, 130);
      const railMat = new THREE.MeshStandardMaterial({ color: 0xf0c239, roughness: 0.5 });
      const leftRail = new THREE.Mesh(railGeo, railMat);
      leftRail.position.set(-4.25, 0.18, -50);
      const rightRail = leftRail.clone();
      rightRail.position.x = 4.25;
      scene.add(leftRail, rightRail);

      propsPool = [];
      const colors = [0x136a4e, 0xc93b33, 0xf0c239, 0x3b82f6, 0x7c3aed];
      for (let i = 0; i < 16; i++) {
        const zPos = -i * 7.5;
        [-5.2, 5.2].forEach((sx, sIdx) => {
          const pillar = new THREE.Group();
          const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.32, 0.36, 3.6, 12),
            new THREE.MeshStandardMaterial({ color: colors[(i + sIdx) % colors.length], roughness: 0.7 })
          );
          post.position.y = 1.8;
          const lamp = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.18, 0.55),
            new THREE.MeshStandardMaterial({ color: 0xfaf9f5, emissive: 0xf0c239, emissiveIntensity: 0.45 })
          );
          lamp.position.y = 3.7;
          pillar.add(post, lamp);
          pillar.position.set(sx, 0, zPos);
          scene.add(pillar);
          propsPool.push(pillar);
        });
      }

      // 3D Stepa + First-Person Sleeves
      stepaGroup = buildStepa3DModel();
      scene.add(stepaGroup);

      fpArmsGroup = buildFirstPersonArms();
      camera.add(fpArmsGroup);
      scene.add(camera);

      // Floating "ТАТЬЯНА АРТУРОВНА!" badge behind when chasing
      chaserBannerGroup = new THREE.Group();
      scene.add(chaserBannerGroup);

      finishDoorGroup = buildFinishDoor3D();
      finishDoorGroup.visible = false;
      scene.add(finishDoorGroup);

      window.addEventListener("resize", handleResize);
      return true;
    } catch (err) {
      host.innerHTML = `<div class="runner3d-fallback">WebGL в этом браузере недоступен (${err.message || "WebGL"}). Остальные 4 игры работают в обычном режиме!</div>`;
      return false;
    }
  }

  function handleResize() {
    if (!renderer || !camera) return;
    const host = document.getElementById("runner3dCanvasHost");
    if (!host || host.clientWidth === 0) return;
    const w = host.clientWidth;
    const h = host.clientHeight || 460;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function buildFinishDoor3D() {
    const door = new THREE.Group();

    // Glowing emerald portal frame across the center of the corridor
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x136a4e,
      emissive: 0x0c4d38,
      emissiveIntensity: 0.55,
      roughness: 0.35
    });
    const postGeo = new THREE.BoxGeometry(0.48, 5.2, 0.48);
    const leftPost = new THREE.Mesh(postGeo, frameMat);
    leftPost.position.set(-2.1, 2.6, 0);
    const rightPost = new THREE.Mesh(postGeo, frameMat);
    rightPost.position.set(2.1, 2.6, 0);
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.55, 0.55), frameMat);
    topBeam.position.set(0, 5.2, 0);

    // Glowing green doorway threshold inside
    const innerPortal = new THREE.Mesh(
      new THREE.PlaneGeometry(3.75, 4.9),
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide
      })
    );
    innerPortal.position.set(0, 2.45, 0);

    // Big bright sign above the door: "ВЫХОД / СВОБОДА"
    const signCanvas = document.createElement("canvas");
    signCanvas.width = 512;
    signCanvas.height = 128;
    const sCtx = signCanvas.getContext("2d");
    sCtx.fillStyle = "#0c4d38";
    sCtx.fillRect(0, 0, 512, 128);
    sCtx.strokeStyle = "#f0c239";
    sCtx.lineWidth = 8;
    sCtx.strokeRect(8, 8, 496, 112);
    sCtx.fillStyle = "#faf9f5";
    sCtx.font = "900 42px sans-serif";
    sCtx.textAlign = "center";
    sCtx.textBaseline = "middle";
    sCtx.fillText("ВЫХОД / СВОБОДА", 256, 66);

    const signTex = new THREE.CanvasTexture(signCanvas);
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 1.1),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signMesh.position.set(0, 6.1, 0.15);

    const glowLight = new THREE.PointLight(0x22c55e, 1.8, 18);
    glowLight.position.set(0, 3.2, 2.2);

    door.add(leftPost, rightPost, topBeam, innerPortal, signMesh, glowLight);
    return door;
  }

  function clearEntities() {
    while (entities.length > 0) {
      const e = entities.pop();
      if (scene && e.mesh) scene.remove(e.mesh);
    }
  }

  function spawnWave() {
    if (!scene) return;
    const zSpawn = -74;
    // Choose 1 or 2 lanes for obstacles, and 1 safe lane with collectible path
    const obsLanes = [];
    const safeLane = Math.floor(Math.random() * 3);
    obsLanes.push((safeLane + 1 + Math.floor(Math.random() * 2)) % 3);
    if (Math.random() < 0.42 && rState.distance > 40) {
      for (let l = 0; l < 3; l++) {
        if (l !== safeLane && !obsLanes.includes(l)) obsLanes.push(l);
      }
    }

    const obsKinds = ["overlock", "threadbar", "stack"];
    obsLanes.forEach((laneIdx) => {
      const kind = obsKinds[Math.floor(Math.random() * obsKinds.length)];
      const mesh = createObstacleMesh(kind);
      mesh.position.set(LANES[laneIdx], 0, zSpawn);
      scene.add(mesh);
      entities.push({ type: "obstacle", obsKind: kind, lane: laneIdx, mesh, hit: false });
    });

    // Spawn 2–3 collectibles on the safe lane (or above low overlock!)
    const colKinds = ["button", "button", "needle", "scissors"];
    const chosenKind = colKinds[Math.floor(Math.random() * colKinds.length)];
    for (let k = 0; k < 2; k++) {
      const mesh = createCollectibleMesh(chosenKind);
      mesh.position.set(LANES[safeLane], 1.15, zSpawn - k * 3.4);
      scene.add(mesh);
      entities.push({ type: "collect", kind: chosenKind, lane: safeLane, mesh, collected: false });
    }
  }

  function startRun() {
    clearEntities();
    rState.running = true;
    rState.crashed = false;
    rState.finished = false;
    rState.lane = 1;
    rState.playerX = LANES[1];
    rState.playerY = 0;
    rState.velY = 0;
    rState.isJumping = false;
    rState.slideTimer = 0;
    rState.speed = 15.5;
    rState.distance = 0;
    rState.score = 0;
    rState.scissorsCount = 0;
    rState.needleCount = 0;
    rState.buttonCount = 0;
    rState.cmAwardedBlocks = 0;
    rState.revivedUsed = false;
    rState.invulnTimer = 0.8;
    rState.spawnTimer = 0.35;

    if (finishDoorGroup) finishDoorGroup.visible = false;
    const finalModal = document.getElementById("modalRunnerFinal");
    const finalVid = document.getElementById("runnerFinalVideoEl");
    if (finalModal) finalModal.hidden = true;
    if (finalVid) {
      try {
        finalVid.pause();
        finalVid.currentTime = 0;
      } catch (_) {}
      finalVid.controls = false;
      if (finalVid.networkState === 0) finalVid.load();
    }

    document.getElementById("runner3dStartOverlay").hidden = true;
    document.getElementById("runner3dCrashOverlay").hidden = true;
    updateHudUI();
    playSfx("jump");
  }

  function handleCrash(obsKind) {
    rState.running = false;
    rState.crashed = true;
    playSfx("crash");

    const crashOverlay = document.getElementById("runner3dCrashOverlay");
    const reasonEl = document.getElementById("runnerCrashReason");
    const reviveBox = document.getElementById("runnerReviveBox");
    const crashStats = document.getElementById("runnerCrashStats");

    const reasonText =
      obsKind === "overlock"
        ? "Ты запнулся об оверлок (нужно было прыгнуть на W) — Татьяна Артуровна уже рядом!"
        : obsKind === "threadbar"
        ? "Ты зацепил красную нить (нужно было пригнуться на S) — Татьяна Артуровна догнала!"
        : "Ты врезался в рулоны трикотажа (обходи на A / D)!";

    reasonEl.textContent = reasonText;
    crashStats.textContent = `Счёт: ${Math.floor(rState.score)} · Дистанция: ${Math.floor(rState.distance)} м · Ножницы: ${rState.scissorsCount}, Иглы: ${rState.needleCount}, Пуговицы: ${rState.buttonCount}`;

    if (!rState.revivedUsed) {
      const q = REVIVE_QUESTIONS[Math.floor(Math.random() * REVIVE_QUESTIONS.length)];
      document.getElementById("runnerReviveQ").textContent = q.q;
      const opts = document.getElementById("runnerReviveOptions");
      opts.innerHTML = "";
      q.options.forEach((optTxt, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "care-quiz-opt";
        b.textContent = optTxt;
        b.addEventListener("click", () => {
          if (idx === q.a) {
            rState.revivedUsed = true;
            rState.crashed = false;
            rState.running = true;
            rState.invulnTimer = 2.0;
            clearEntities();
            crashOverlay.hidden = true;
            playSfx("scissors");
          } else {
            b.classList.add("is-wrong");
            b.disabled = true;
            playSfx("crash");
          }
        });
        opts.appendChild(b);
      });
      reviveBox.hidden = false;
    } else {
      reviveBox.hidden = true;
    }

    crashOverlay.hidden = false;
  }

  function updateHudUI() {
    const scoreInt = Math.floor(rState.score);
    if (scoreInt > rState.bestScore) rState.bestScore = scoreInt;
    const distClamped = Math.min(FINISH_DISTANCE, Math.floor(rState.distance));
    const el = (id) => document.getElementById(id);
    if (el("runnerScorePill")) el("runnerScorePill").textContent = `Очки: ${scoreInt}`;
    if (el("runnerDistPill")) el("runnerDistPill").textContent = `${distClamped} м`;
    if (el("runnerProgressLabel")) {
      el("runnerProgressLabel").textContent = `До выхода: ${distClamped} / ${FINISH_DISTANCE} м`;
    }
    if (el("runnerProgressFill")) {
      const pct = Math.min(100, (Math.min(FINISH_DISTANCE, rState.distance) / FINISH_DISTANCE) * 100);
      el("runnerProgressFill").style.width = `${pct.toFixed(1)}%`;
    }
    if (el("runnerScissorsCount")) el("runnerScissorsCount").textContent = String(rState.scissorsCount);
    if (el("runnerNeedlesCount")) el("runnerNeedlesCount").textContent = String(rState.needleCount);
    if (el("runnerButtonsCount")) el("runnerButtonsCount").textContent = String(rState.buttonCount);
    if (el("runnerBestPill")) el("runnerBestPill").textContent = `Рекорд: ${rState.bestScore}`;

    const camBtn = el("btnRunnerCamera");
    if (camBtn) {
      camBtn.textContent =
        rState.cameraMode === "fp" ? "Камера: 1-е лицо (V)" : "Камера: 3D-Степа (V)";
    }
  }

  function playFinalVideo() {
    const vid = document.getElementById("runnerFinalVideoEl");
    const unmuteCover = document.getElementById("runnerFinalUnmuteCover");
    if (!vid) return;
    if (unmuteCover) unmuteCover.hidden = true;
    vid.controls = false;
    vid.muted = false;
    try {
      vid.currentTime = 0;
    } catch (_) {}
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (unmuteCover) unmuteCover.hidden = false;
      });
    }
  }

  function triggerFinishFinale() {
    rState.distance = FINISH_DISTANCE;
    rState.finished = true;
    rState.running = false;
    updateHudUI();
    playSfx("scissors");

    const flash = document.getElementById("runnerFlashOverlay");
    const modal = document.getElementById("modalRunnerFinal");
    const vidStage = document.getElementById("runnerFinalVideoStage");
    const victoryCard = document.getElementById("runnerFinalVictoryCard");

    function openVideoModal() {
      if (flash) flash.hidden = true;
      if (vidStage) vidStage.hidden = false;
      if (victoryCard) victoryCard.hidden = true;
      if (modal) modal.hidden = false;
      playFinalVideo();
    }

    if (flash) {
      flash.hidden = false;
      setTimeout(openVideoModal, 200);
    } else {
      openVideoModal();
    }
  }

  function triggerControl(action) {
    // Visual press feedback on HUD WASD buttons
    const keyMap = { up: "btnKeyW", left: "btnKeyA", down: "btnKeyS", right: "btnKeyD" };
    const btn = document.getElementById(keyMap[action]);
    if (btn) {
      btn.classList.add("is-pressed");
      setTimeout(() => btn.classList.remove("is-pressed"), 140);
    }

    if (!rState.running || rState.crashed) return;

    if (action === "left") {
      if (rState.lane > 0) {
        rState.lane -= 1;
      }
    } else if (action === "right") {
      if (rState.lane < 2) {
        rState.lane += 1;
      }
    } else if (action === "up") {
      if (!rState.isJumping) {
        rState.isJumping = true;
        rState.velY = 9.4;
        rState.slideTimer = 0;
        playSfx("jump");
      }
    } else if (action === "down") {
      if (rState.isJumping) {
        // Fast-drop into slide
        rState.velY = -12;
      }
      rState.slideTimer = 0.68;
      playSfx("slide");
    }
  }

  function setCameraMode(mode) {
    rState.cameraMode = mode === "tp" ? "tp" : "fp";
    document.querySelectorAll("[data-runner-cam]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.runnerCam === rState.cameraMode);
    });
    updateHudUI();
  }

  function stepSimulation(dt) {
    rState.runTime += dt;

    if (!rState.running) {
      // Showroom mode: Stepa rotates cleanly in 3D on the start runway!
      if (stepaGroup && camera) {
        stepaGroup.visible = true;
        stepaGroup.position.set(0, 0, 0);
        stepaGroup.scale.set(1, 1, 1);
        stepaGroup.rotation.y = rState.runTime * 0.85;
        leftArmPivot.rotation.x = Math.sin(rState.runTime * 2.2) * 0.12;
        rightArmPivot.rotation.x = -Math.sin(rState.runTime * 2.2) * 0.12;
        leftLegPivot.rotation.x = 0;
        rightLegPivot.rotation.x = 0;
        fpArmsGroup.visible = false;
        camera.position.set(0, 1.85, 3.65);
        camera.rotation.set(-0.08, 0, 0);
      }
      return;
    }

    // Running Physics
    rState.speed = Math.min(28, rState.speed + dt * 0.25);
    const moveZ = rState.speed * dt;
    rState.distance += moveZ * 0.7;
    rState.score += moveZ * 0.9;
    if (rState.invulnTimer > 0) rState.invulnTimer = Math.max(0, rState.invulnTimer - dt);

    // Safe finish straight at 955m+ so player reaches the door cleanly
    if (rState.distance >= SAFE_STRAIGHT_DISTANCE + 5) {
      rState.invulnTimer = Math.max(rState.invulnTimer, 0.25);
    }

    // Approach 3D exit door on 960–1000m
    if (finishDoorGroup) {
      if (rState.distance >= DOOR_APPEAR_DISTANCE) {
        finishDoorGroup.visible = true;
        const remainRatio = Math.max(0, (FINISH_DISTANCE - rState.distance) / (FINISH_DISTANCE - DOOR_APPEAR_DISTANCE));
        finishDoorGroup.position.set(0, 0, -remainRatio * 68);
      } else {
        finishDoorGroup.visible = false;
      }
    }

    // Trigger 1000m finish finale
    if (rState.distance >= FINISH_DISTANCE && !rState.finished) {
      triggerFinishFinale();
      return;
    }

    // Award +5 cm per 100 points to shared Tailor Measuring Tape
    const blocks = Math.floor(rState.score / 100);
    if (blocks > rState.cmAwardedBlocks) {
      rState.cmAwardedBlocks = blocks;
      if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.addCm === "function") {
        window.QUEST_BRIDGE.addCm(5);
      }
    }

    // Lane smooth X
    const targetX = LANES[rState.lane];
    const diffX = targetX - rState.playerX;
    rState.playerX += diffX * Math.min(1, dt * 15);

    // Jump & Gravity
    if (rState.isJumping) {
      rState.playerY += rState.velY * dt;
      rState.velY -= 24.5 * dt;
      if (rState.playerY <= 0) {
        rState.playerY = 0;
        rState.velY = 0;
        rState.isJumping = false;
      }
    }

    // Slide timer
    if (rState.slideTimer > 0) {
      rState.slideTimer = Math.max(0, rState.slideTimer - dt);
    }
    const isSliding = rState.slideTimer > 0 && rState.playerY < 0.25;

    // Scroll floor tape texture & side fabric bolts
    if (floorTapeTex) {
      floorTapeTex.offset.y = (floorTapeTex.offset.y + moveZ * 0.11) % 1;
    }
    propsPool.forEach((p) => {
      p.position.z += moveZ;
      if (p.position.z > 8) {
        p.position.z -= 120;
      }
    });

    // Spawn waves only before 950m safe straight
    if (rState.distance < SAFE_STRAIGHT_DISTANCE) {
      rState.spawnTimer -= dt;
      if (rState.spawnTimer <= 0) {
        spawnWave();
        rState.spawnTimer = Math.max(0.65, 1.35 - (rState.speed - 15) * 0.045);
      }
    }

    // Update entities & collision detection
    const playerZ = 0;
    for (let i = entities.length - 1; i >= 0; i--) {
      const ent = entities[i];
      ent.mesh.position.z += moveZ;

      if (ent.type === "collect") {
        ent.mesh.rotation.y += dt * 3.2;
        ent.mesh.position.y = 1.15 + Math.sin(rState.runTime * 4 + i) * 0.12;

        if (!ent.collected && Math.abs(ent.mesh.position.z - playerZ) < 1.05 && Math.abs(ent.mesh.position.x - rState.playerX) < 1.05 && Math.abs(ent.mesh.position.y - (rState.playerY + 0.9)) < 1.35) {
          ent.collected = true;
          scene.remove(ent.mesh);
          entities.splice(i, 1);

          if (ent.kind === "button") {
            rState.buttonCount += 1;
            rState.score += 10;
            playSfx("button");
          } else if (ent.kind === "needle") {
            rState.needleCount += 1;
            rState.score += 20;
            playSfx("needle");
          } else {
            rState.scissorsCount += 1;
            rState.score += 30;
            playSfx("scissors");
          }
          continue;
        }
      } else if (ent.type === "obstacle") {
        if (rState.invulnTimer <= 0 && !ent.hit && Math.abs(ent.mesh.position.z - playerZ) < 0.85 && Math.abs(ent.mesh.position.x - rState.playerX) < 0.92) {
          let collided = false;
          if (ent.obsKind === "overlock") {
            collided = rState.playerY < 0.72;
          } else if (ent.obsKind === "threadbar") {
            collided = !isSliding;
          } else {
            collided = rState.playerY < 2.2;
          }

          if (collided) {
            ent.hit = true;
            handleCrash(ent.obsKind);
            return;
          }
        }
      }

      if (ent.mesh.position.z > 8) {
        scene.remove(ent.mesh);
        entities.splice(i, 1);
      }
    }

    // Animate Stepa 3D & Camera
    const swing = Math.sin(rState.runTime * rState.speed * 0.82);
    if (stepaGroup) {
      stepaGroup.position.set(rState.playerX, rState.playerY, 0);
      stepaGroup.rotation.y = Math.PI - diffX * 0.14; // Facing away down -Z corridor
      stepaGroup.scale.y = isSliding ? 0.56 : 1;
      leftArmPivot.rotation.x = swing * 0.75;
      rightArmPivot.rotation.x = -swing * 0.75;
      leftLegPivot.rotation.x = -swing * 0.85;
      rightLegPivot.rotation.x = swing * 0.85;
    }

    if (rState.cameraMode === "fp") {
      if (stepaGroup) stepaGroup.visible = false;
      if (fpArmsGroup) {
        fpArmsGroup.visible = true;
        fpLeftArm.position.y = -0.34 + swing * 0.045 - (isSliding ? 0.12 : 0);
        fpRightArm.position.y = -0.34 - swing * 0.045 - (isSliding ? 0.12 : 0);
      }
      const eyeY = rState.playerY + (isSliding ? 0.86 : 1.72) + Math.abs(swing) * 0.035;
      camera.position.set(rState.playerX, eyeY, 0.2);
      camera.rotation.set(isSliding ? 0.08 : -0.05, 0, -diffX * 0.045);
    } else {
      if (stepaGroup) stepaGroup.visible = true;
      if (fpArmsGroup) fpArmsGroup.visible = false;
      camera.position.set(rState.playerX * 0.72, 2.75 + rState.playerY * 0.45, 4.4);
      camera.rotation.set(-0.22, 0, -diffX * 0.03);
    }

    updateHudUI();
  }

  function loop(ts) {
    if (!rState.active) {
      animFrameId = null;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    stepSimulation(dt);
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
    }

    animFrameId = requestAnimationFrame(loop);
  }

  function bindRunnerControls() {
    document.getElementById("btnRunnerStart").addEventListener("click", startRun);
    document.getElementById("btnRunnerRestart").addEventListener("click", startRun);
    document.getElementById("btnRunnerCamera").addEventListener("click", () => {
      setCameraMode(rState.cameraMode === "fp" ? "tp" : "fp");
    });

    const finalVid = document.getElementById("runnerFinalVideoEl");
    const vidStage = document.getElementById("runnerFinalVideoStage");
    const victoryCard = document.getElementById("runnerFinalVictoryCard");
    const finalModal = document.getElementById("modalRunnerFinal");

    if (finalVid) {
      finalVid.addEventListener("ended", () => {
        if (vidStage) vidStage.hidden = true;
        if (victoryCard) victoryCard.hidden = false;
        if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.confetti === "function") {
          window.QUEST_BRIDGE.confetti(45);
        }
        if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.timurSay === "function") {
          window.QUEST_BRIDGE.timurSay("1000 м! Код КОКЕТКА-1000 получен!", 4000);
        }
      });
    }

    const playSoundBtn = document.getElementById("btnRunnerFinalPlaySound");
    if (playSoundBtn) {
      playSoundBtn.addEventListener("click", playFinalVideo);
    }

    const rewatchBtn = document.getElementById("btnRunnerFinalRewatch");
    if (rewatchBtn) {
      rewatchBtn.addEventListener("click", () => {
        if (victoryCard) victoryCard.hidden = true;
        if (vidStage) vidStage.hidden = false;
        playFinalVideo();
      });
    }

    const finalRestartBtn = document.getElementById("btnRunnerFinalRestart");
    if (finalRestartBtn) {
      finalRestartBtn.addEventListener("click", () => {
        if (finalModal) finalModal.hidden = true;
        startRun();
      });
    }

    const finalNextBtn = document.getElementById("btnRunnerFinalNext");
    if (finalNextBtn) {
      finalNextBtn.addEventListener("click", () => {
        if (finalModal) finalModal.hidden = true;
        if (finalVid) {
          try {
            finalVid.pause();
          } catch (_) {}
        }
        if (window.QUEST_BRIDGE && typeof window.QUEST_BRIDGE.switchGame === "function") {
          window.QUEST_BRIDGE.switchGame("ta_audit", true);
        }
      });
    }

    document.querySelectorAll("[data-runner-cam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCameraMode(btn.dataset.runnerCam);
      });
    });

    const dpadMap = [
      ["btnKeyW", "up"],
      ["btnKeyA", "left"],
      ["btnKeyS", "down"],
      ["btnKeyD", "right"]
    ];
    dpadMap.forEach(([id, act]) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener(
        "touchstart",
        (e) => {
          e.preventDefault();
          triggerControl(act);
        },
        { passive: false }
      );
      btn.addEventListener("click", () => triggerControl(act));
    });

    // Mobile Touch Swipe Controls on the 3D viewport (Subway-Surfers feel)
    const canvasHost = document.getElementById("runner3dCanvasHost");
    if (canvasHost) {
      let touchStartX = 0;
      let touchStartY = 0;
      let touchHandled = false;

      function resolveSwipe(dx, dy, threshold) {
        if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return null;
        if (Math.abs(dx) > Math.abs(dy)) {
          return dx < 0 ? "left" : "right";
        }
        return dy < 0 ? "up" : "down";
      }

      canvasHost.addEventListener(
        "touchstart",
        (e) => {
          if (!e.touches || !e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchHandled = false;
        },
        { passive: true }
      );

      canvasHost.addEventListener(
        "touchmove",
        (e) => {
          if (!rState.running || rState.crashed) return;
          e.preventDefault();
          if (touchHandled || !e.touches || !e.touches.length) return;
          const dx = e.touches[0].clientX - touchStartX;
          const dy = e.touches[0].clientY - touchStartY;
          const action = resolveSwipe(dx, dy, 26);
          if (action) {
            touchHandled = true;
            triggerControl(action);
          }
        },
        { passive: false }
      );

      canvasHost.addEventListener(
        "touchend",
        (e) => {
          if (!rState.running || rState.crashed || touchHandled) return;
          const t = e.changedTouches && e.changedTouches[0];
          if (!t) return;
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;
          const action = resolveSwipe(dx, dy, 24);
          if (action) {
            touchHandled = true;
            triggerControl(action);
          }
        },
        { passive: true }
      );
    }

    // Keyboard WASD handler using physical e.code so both EN and RU layouts work!
    document.addEventListener("keydown", (e) => {
      if (!rState.active) return;
      const introGate = document.getElementById("introGate");
      if (introGate && !introGate.hidden) return;
      const tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.code === "KeyW") {
        e.preventDefault();
        triggerControl("up");
      } else if (e.code === "KeyA") {
        e.preventDefault();
        triggerControl("left");
      } else if (e.code === "KeyS") {
        e.preventDefault();
        triggerControl("down");
      } else if (e.code === "KeyD") {
        e.preventDefault();
        triggerControl("right");
      } else if (e.code === "KeyV") {
        e.preventDefault();
        setCameraMode(rState.cameraMode === "fp" ? "tp" : "fp");
      }
    });
  }

  window.Runner3DGame = {
    onEnter() {
      rState.active = true;
      if (!rState.initialized) {
        rState.initialized = true;
        initThreeWorld();
        bindRunnerControls();
      }
      handleResize();
      updateHudUI();
      lastTs = 0;
      if (!animFrameId) {
        animFrameId = requestAnimationFrame(loop);
      }
    },
    onLeave() {
      rState.active = false;
      rState.pausedByModal = false;
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
      const finalVid = document.getElementById("runnerFinalVideoEl");
      const finalModal = document.getElementById("modalRunnerFinal");
      if (finalVid && !finalVid.paused) {
        try {
          finalVid.pause();
        } catch (_) {}
      }
      if (finalModal) finalModal.hidden = true;
    },
    pauseForModal() {
      if (rState.active && rState.running && !rState.crashed && !rState.finished) {
        rState.running = false;
        rState.pausedByModal = true;
      }
    },
    resumeFromModal() {
      if (rState.active && rState.pausedByModal && !rState.crashed && !rState.finished) {
        rState.pausedByModal = false;
        rState.running = true;
      } else {
        rState.pausedByModal = false;
      }
    }
  };
})();
