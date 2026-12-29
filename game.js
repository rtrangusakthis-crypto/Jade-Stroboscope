(() => {
  "use strict";

  const canvas = document.querySelector("#garden");
  const ctx = canvas.getContext("2d");
  const screens = {
    title: document.querySelector("#title-screen"),
    levelComplete: document.querySelector("#level-complete-screen"),
    win: document.querySelector("#win-screen"),
    lose: document.querySelector("#lose-screen")
  };
  const hud = document.querySelector("#game-hud");
  const controls = document.querySelector("#puzzle-controls");
  const interactionPrompt = document.querySelector("#interaction-prompt");
  const interactionLabel = document.querySelector("#interaction-label");
  const scoreLabel = document.querySelector("#score");
  const alignedLabel = document.querySelector("#aligned-count");
  const stageNameLabel = document.querySelector("#stage-name");
  const stageNumberLabel = document.querySelector("#stage-number");
  const timeLabel = document.querySelector("#time");
  const timerFill = document.querySelector("#timer-fill");
  const announcement = document.querySelector("#game-announcement");
  const gapProgress = document.querySelector("#gap-progress");
  const gapCountLabel = document.querySelector("#gap-count");
  const gapProgressFill = document.querySelector("#gap-progress-fill");
  const flashFeedback = document.querySelector("#flash-feedback");
  const stageInstruction = document.querySelector("#stage-instruction");
  const levels = [
    {
      name: "Moon Gate",
      timerSeconds: 120,
      score: { completion: 500, timeBonusPerSecond: 8, movePenalty: 5 },
      gears: [
        { id: "gear-a", label: "GEAR I", x: .32, y: .49, radius: 34, teeth: 12, spinSpeed: 120, freezeDuration: 2, gapWidth: 88, startAngle: 30, targetAngle: 120 },
        { id: "gear-b", label: "GEAR II", x: .68, y: .49, radius: 34, teeth: 12, spinSpeed: -150, freezeDuration: 2, gapWidth: 88, startAngle: 210, targetAngle: 300 }
      ],
      shutterDiscs: [
        { id: "shutter-a", label: "SHUTTER I", nodeId: "strobe-a", x: .4, y: .67, radius: 26, blades: 3, startAngle: 0, targetAngle: 120 },
        { id: "shutter-b", label: "SHUTTER II", nodeId: "strobe-b", x: .6, y: .67, radius: 26, blades: 4, startAngle: 300, targetAngle: 60 }
      ],
      stroboscopeNodes: [
        { id: "strobe-a", label: "NODE I", surface: "jade-table", x: .29, y: .67, shutterId: "shutter-a", gearId: "gear-a" },
        { id: "strobe-b", label: "NODE II", surface: "jade-table", x: .71, y: .67, shutterId: "shutter-b", gearId: "gear-b" }
      ],
      targetIndicators: [
        { targetId: "gear-a", x: .32, y: .49 },
        { targetId: "gear-b", x: .68, y: .49 },
        { targetId: "shutter-a", x: .4, y: .67 },
        { targetId: "shutter-b", x: .6, y: .67 }
      ],
      counterweightPaths: [],
      fog: { density: .2, opacity: .08, drift: .009, color: "#b3c5a1" }
    },
    {
      name: "Jade Observatory",
      timerSeconds: 80,
      score: { completion: 900, timeBonusPerSecond: 12, movePenalty: 8 },
      gears: [
        { id: "gear-a", label: "GEAR I", x: .14, y: .49, radius: 30, teeth: 12, spinSpeed: -540, freezeDuration: 1.25, gapWidth: 78, startAngle: 270, targetAngle: 60 },
        { id: "gear-b", label: "GEAR II", x: .32, y: .49, radius: 32, teeth: 14, spinSpeed: 570, freezeDuration: 1.25, gapWidth: 78, startAngle: 60, targetAngle: 150 },
        { id: "gear-c", label: "GEAR III", x: .5, y: .49, radius: 36, teeth: 16, spinSpeed: -600, freezeDuration: 1.25, gapWidth: 78, startAngle: 330, targetAngle: 90 },
        { id: "gear-d", label: "GEAR IV", x: .68, y: .49, radius: 32, teeth: 14, spinSpeed: 630, freezeDuration: 1.25, gapWidth: 78, startAngle: 120, targetAngle: 240 },
        { id: "gear-e", label: "GEAR V", x: .86, y: .49, radius: 30, teeth: 12, spinSpeed: -660, freezeDuration: 1.25, gapWidth: 78, startAngle: 210, targetAngle: 30 }
      ],
      shutterDiscs: [
        { id: "shutter-a", label: "SHUTTER I", nodeId: "strobe-a", x: .25, y: .7, radius: 27, blades: 4, startAngle: 210, targetAngle: 0 },
        { id: "shutter-b", label: "SHUTTER II", nodeId: "strobe-b", x: .75, y: .7, radius: 27, blades: 5, startAngle: 90, targetAngle: 210 }
      ],
      stroboscopeNodes: [
        { id: "strobe-a", label: "NODE I", surface: "jade-table", x: .14, y: .72, shutterId: "shutter-a", gearId: "gear-a" },
        { id: "strobe-b", label: "NODE II", surface: "jade-table", x: .86, y: .72, shutterId: "shutter-b", gearId: "gear-e" }
      ],
      targetIndicators: [
        { targetId: "gear-a", x: .14, y: .49 },
        { targetId: "gear-b", x: .32, y: .49 },
        { targetId: "gear-c", x: .5, y: .49 },
        { targetId: "gear-d", x: .68, y: .49 },
        { targetId: "gear-e", x: .86, y: .49 },
        { targetId: "shutter-a", x: .25, y: .7 },
        { targetId: "shutter-b", x: .75, y: .7 }
      ],
      counterweightPaths: [
        { id: "left-weight", speed: .11, radius: 11, points: [{ x: .08, y: .58 }, { x: .08, y: .62 }, { x: .48, y: .62 }, { x: .48, y: .58 }, { x: .08, y: .58 }] },
        { id: "right-weight", speed: .13, radius: 11, points: [{ x: .92, y: .58 }, { x: .92, y: .62 }, { x: .52, y: .62 }, { x: .52, y: .58 }, { x: .92, y: .58 }] }
      ],
      fog: { density: .76, opacity: .23, drift: .038, color: "#a9c2aa" },
      instruction: "REACH FAR NODE · AVOID STONE ROUTES · FLASH & CROSS GREEN GAP"
    }
  ];
  const playArea = { left: .08, right: .92, top: .25, bottom: .76 };
  const motes = [];
  const fogLayers = [];
  const movement = new Set();
  const movementKeys = {
    w: "up",
    arrowup: "up",
    s: "down",
    arrowdown: "down",
    a: "left",
    arrowleft: "left",
    d: "right",
    arrowright: "right"
  };
  const player = { x: .5, y: .83, vx: 0, vy: 0, facing: 1, walkTime: 0 };
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let state = "title";
  let stageIndex = 0;
  let activeLevel = levels[0];
  let runtime = { gears: [], shutters: [], nodes: [], targetIndicators: [] };
  let nearbyShutterId = null;
  let selectedNodeId = null;
  let score = 0;
  let stageStartingScore = 0;
  let remaining = activeLevel.timerSeconds;
  let previousTime = 0;
  let elapsed = 0;
  let moves = 0;
  let reachedGapIds = new Set();
  let flashFeedbackRemaining = 0;

  const normalizeAngle = angle => (angle % 360 + 360) % 360;
  const angleDistance = (first, second) => Math.abs(((first - second + 540) % 360) - 180);
  const fogBlockThreshold = .28;

  function isGearGapOpen(gear) {
    return gear.frozenTime > 0 && gear.gapTime > 0;
  }

  function isPlayerInGearPassage(gear, x, y, playerSize) {
    if (!isGearGapOpen(gear)) return false;
    const dx = x - gear.x * width;
    const dy = y - gear.y * height;
    if (Math.hypot(dx, dy) <= playerSize) return true;
    const angle = normalizeAngle(Math.atan2(dy, dx) * 180 / Math.PI + 90);
    const oppositeGapAngle = normalizeAngle(gear.gapAngle + 180);
    return Math.min(
      angleDistance(angle, gear.gapAngle),
      angleDistance(angle, oppositeGapAngle)
    ) <= gear.gapWidth / 2;
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    constrainRuntimeDevices();
  }

  function showState(nextState) {
    state = nextState;
    for (const [name, screen] of Object.entries(screens)) {
      screen.hidden = name !== nextState;
    }
    const isPlaying = nextState === "playing";
    hud.hidden = !isPlaying;
    controls.hidden = !isPlaying;
    if (!isPlaying) {
      movement.clear();
      player.vx = 0;
      player.vy = 0;
      nearbyShutterId = null;
      interactionPrompt.hidden = true;
      flashFeedbackRemaining = 0;
    }
  }

  function loadStage() {
    activeLevel = levels[stageIndex];
    stageStartingScore = score;
    runtime = {
      gears: activeLevel.gears.map(device => ({
        ...device,
        angle: device.startAngle,
        spinAngle: 0,
        frozenTime: 0,
        gapTime: 0,
        gapAngle: 180
      })),
      shutters: activeLevel.shutterDiscs.map(device => ({ ...device, angle: device.startAngle, flash: 0 })),
      nodes: activeLevel.stroboscopeNodes.map(node => ({ ...node, flash: 0 })),
      targetIndicators: activeLevel.targetIndicators.map(indicator => ({ ...indicator }))
    };
    reachedGapIds = new Set();
    flashFeedbackRemaining = 0;
    updateGapProgressIndicator();
    for (const button of controls.querySelectorAll('[data-device^="gear-"]')) {
      button.hidden = !runtime.gears.some(gear => gear.id === button.dataset.device);
    }
    constrainRuntimeDevices();
    selectedNodeId = runtime.nodes.length ? runtime.nodes[0].id : null;
    flashFeedback.textContent = "PLAYER · READY · SELECT NODE 1 / 2";
    flashFeedback.dataset.kind = "neutral";
    remaining = activeLevel.timerSeconds;
    moves = 0;
    stageNameLabel.textContent = activeLevel.name.toUpperCase();
    stageInstruction.textContent = activeLevel.instruction || "ALIGN SHUTTER · FLASH NODE · REACH THE OPEN GREEN GAP";
    stageNumberLabel.textContent = `${String(stageIndex + 1).padStart(2, "0")} / ${String(levels.length).padStart(2, "0")}`;
    timeLabel.textContent = String(remaining);
    timerFill.style.transform = "scaleX(1)";
    scoreLabel.textContent = String(score).padStart(4, "0");
    updateAlignedCount();
  }

  function constrainDevice(device, radiusX, radiusY) {
    const scale = deviceScale();
    const xPadding = radiusX * scale / width;
    const yPadding = radiusY * scale / height;
    device.x = Math.min(playArea.right - xPadding, Math.max(playArea.left + xPadding, device.x));
    device.y = Math.min(playArea.bottom - yPadding, Math.max(playArea.top + yPadding, device.y));
  }

  function constrainRuntimeDevices() {
    for (const gear of runtime.gears) constrainDevice(gear, gear.radius, gear.radius);
    for (const shutter of runtime.shutters) {
      constrainDevice(shutter, shutter.radius * 1.27, shutter.radius * 1.27);
    }
    for (const node of runtime.nodes) {
      if (node.surface === "jade-table") constrainDevice(node, 28, 19);
    }
    for (const indicator of runtime.targetIndicators) {
      const device = [...runtime.gears, ...runtime.shutters].find(item => item.id === indicator.targetId);
      if (device) {
        indicator.x = device.x;
        indicator.y = device.y;
      }
    }
  }

  function startGame() {
    stageIndex = 0;
    score = 0;
    resetPlayerForStage();
    loadStage();
    showState("playing");
    announcement.textContent = `Introduction, ${activeLevel.name}. Align both gears and shutters, then flash each aligned node to freeze its linked gear and open a crossing gap.`;
  }

  function resetPlayerForStage() {
    elapsed = 0;
    player.x = .5;
    player.y = .83;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.walkTime = 0;
    movement.clear();
    motes.length = 0;
  }

  function restartCurrentLevel() {
    score = stageStartingScore;
    resetPlayerForStage();
    loadStage();
    showState("playing");
    announcement.textContent = `Level ${stageIndex + 1} restarted: align ${runtime.gears.length + runtime.shutters.length} indicators and reach ${requiredGapGears().length} safe gaps before time expires.`;
  }

  function alignedDevices() {
    return [...runtime.gears, ...runtime.shutters].filter(device => angleDistance(device.angle, device.targetAngle) < 1);
  }

  function requiredGapGears() {
    const linkedGearIds = new Set(runtime.nodes.map(node => node.gearId).filter(Boolean));
    return runtime.gears.filter(gear => linkedGearIds.has(gear.id));
  }

  function updateGapProgressIndicator() {
    const total = requiredGapGears().length;
    const reached = Math.min(reachedGapIds.size, total);
    gapCountLabel.textContent = `${reached} / ${total}`;
    gapProgress.setAttribute("aria-valuemax", String(total));
    gapProgress.setAttribute("aria-valuenow", String(reached));
    gapProgress.setAttribute("aria-valuetext", `${reached} of ${total} safe gaps reached`);
    gapProgressFill.style.transform = `scaleX(${total ? reached / total : 1})`;
  }

  function showFlashFeedback(message, kind) {
    flashFeedback.textContent = `PLAYER · ${message}`;
    flashFeedback.dataset.kind = kind;
    flashFeedbackRemaining = 2.4;
  }

  function updateHudPlayerStatus() {
    if (state !== "playing" || flashFeedbackRemaining > 0) return;

    let status;
    if (Math.hypot(player.vx, player.vy) > 16) {
      status = "PLAYER · MOVING";
    } else {
      const nearby = nearestShutter();
      if (nearby) {
        status = `PLAYER · NEAR ${nearby.shutter.label} · E TO ACTIVATE`;
      } else {
        const node = runtime.nodes.find(item => item.id === selectedNodeId);
        const shutter = node && runtime.shutters.find(item => item.id === node.shutterId);
        if (!node || !shutter) {
          status = "PLAYER · READY · SELECT NODE 1 / 2";
        } else {
          const aligned = angleDistance(shutter.angle, shutter.targetAngle) < 1;
          status = `PLAYER · ${node.label} SELECTED · ${aligned ? "READY TO FLASH" : `ALIGN ${shutter.label}`}`;
        }
      }
    }

    if (flashFeedback.textContent !== status || flashFeedback.dataset.kind !== "neutral") {
      flashFeedback.textContent = status;
      flashFeedback.dataset.kind = "neutral";
    }
  }

  function tryFinishStage() {
    if (state !== "playing" || alignedDevices().length !== runtime.gears.length + runtime.shutters.length) return;
    const totalGaps = requiredGapGears().length;
    if (reachedGapIds.size < totalGaps) {
      const progress = `${reachedGapIds.size} of ${totalGaps}`;
      announcement.textContent = `All devices are aligned. Reach the required safe gaps (${progress}) to complete the stage.`;
      showFlashFeedback(`ALIGNED · REACH SAFE GAPS ${progress}`, "progress");
      return;
    }
    finishStage();
  }

  function updateAlignedCount() {
    alignedLabel.textContent = `${alignedDevices().length} / ${runtime.gears.length + runtime.shutters.length}`;
    const nodeStates = runtime.nodes.map(node => {
      const shutter = runtime.shutters.find(item => item.id === node.shutterId);
      if (!shutter) return `${node.label} disconnected`;
      const stateLabel = angleDistance(shutter.angle, shutter.targetAngle) < 1 ? "active" : "inactive";
      const selectedLabel = node.id === selectedNodeId ? ", selected" : "";
      return `${node.label} ${stateLabel}, aim ${shutter.targetAngle} degrees${selectedLabel}`;
    });
    const gapStates = runtime.gears.map(gear =>
      `${gear.label} gap ${isGearGapOpen(gear) ? "open, cross now" : "locked"}`
    );
    const progressState = `safe gaps reached ${reachedGapIds.size} of ${requiredGapGears().length}`;
    const deviceStates = [...nodeStates, ...gapStates, progressState].join("; ");
    canvas.setAttribute(
      "aria-label",
      `A moonlit garden with gears, shutters, and stroboscope nodes. ${deviceStates}.`
    );
  }

  function nearestShutter() {
    if (state !== "playing") return null;
    const playerX = player.x * width;
    const playerY = player.y * height;
    let nearest = null;
    let nearestDistance = Infinity;

    for (const shutter of runtime.shutters) {
      const node = runtime.nodes.find(item => item.id === shutter.nodeId);
      const anchor = node && node.surface === "jade-table" ? node : shutter;
      const distance = Math.hypot(anchor.x * width - playerX, anchor.y * height - playerY);
      const range = Math.max(shutter.radius * deviceScale() + playerRadius() + 14, 42);
      if (distance <= range && distance < nearestDistance) {
        nearest = { shutter, anchor };
        nearestDistance = distance;
      }
    }
    return nearest;
  }

  function updateInteractionPrompt() {
    const target = nearestShutter();
    const shutter = target ? target.shutter : null;
    if ((shutter && shutter.id) === nearbyShutterId) return;
    nearbyShutterId = shutter ? shutter.id : null;
    interactionPrompt.hidden = !shutter;
    if (!target) return;

    interactionLabel.textContent = `ACTIVATE ${shutter.label}`;
    interactionPrompt.style.left = `${target.anchor.x * 100}%`;
    interactionPrompt.style.top = `${target.anchor.y * 100}%`;
  }

  function activateNearbyShutter() {
    const target = nearestShutter();
    if (!target) {
      announcement.textContent = "Move close to a shutter disc to activate its stroboscope node.";
      return;
    }
    if (angleDistance(target.shutter.angle, target.shutter.targetAngle) < 1) {
      flashNode(target.shutter.nodeId);
    } else {
      rotateAndFlashShutter(target.shutter);
    }
  }

  function selectNode(nodeId) {
    const node = runtime.nodes.find(item => item.id === nodeId);
    if (!node) return null;
    selectedNodeId = node.id;
    updateAlignedCount();
    announcement.textContent = `${node.label} selected. Flash its linked shutter with Space or F.`;
    showFlashFeedback(`${node.label} SELECTED · SPACE / F TO FLASH`, "progress");
    return node;
  }

  function flashNode(nodeId) {
    if (state !== "playing") return false;
    const node = runtime.nodes.find(item => item.id === nodeId);
    if (!node) return false;
    const shutter = runtime.shutters.find(item => item.id === node.shutterId);
    if (!shutter) return false;

    selectedNodeId = node.id;
    updateAlignedCount();
    if (fogObscurationAt(node.x * width, node.y * height) >= fogBlockThreshold) {
      announcement.textContent = `${node.label} is obscured by drifting fog. Switch to the other node or wait for a clear view.`;
      showFlashFeedback(`${node.label} FOGGED · SWITCH OR WAIT`, "fog");
      return false;
    }
    node.flash = 1;
    shutter.flash = 1;
    if (angleDistance(shutter.angle, shutter.targetAngle) >= 1) {
      announcement.textContent = `${shutter.label} missed ${node.label}. Aim at ${shutter.targetAngle} degrees before flashing again.`;
      showFlashFeedback(`${shutter.label} MISSED · ALIGN TO ${shutter.targetAngle}°`, "miss");
      return false;
    }

    const gear = runtime.gears.find(item => item.id === node.gearId);
    if (!gear) {
      announcement.textContent = `${node.label} has no linked gear.`;
      showFlashFeedback(`${node.label} HAS NO LINKED GEAR`, "miss");
      return false;
    }
    const dx = player.x * width - gear.x * width;
    const dy = player.y * height - gear.y * height;
    gear.gapAngle = normalizeAngle(Math.atan2(dy, dx) * 180 / Math.PI + 90);
    gear.frozenTime = gear.freezeDuration;
    gear.gapTime = gear.freezeDuration;
    updateAlignedCount();
    announcement.textContent = `${shutter.label} hit ${node.label}. ${gear.label} is frozen; its safe boarding gap is open.`;
    showFlashFeedback(`${gear.label} FROZEN · SAFE GAP OPEN`, "success");
    return true;
  }

  function flashSelectedNode() {
    if (selectedNodeId) flashNode(selectedNodeId);
  }

  function rotateAndFlashShutter(shutter) {
    if (!shutter || state !== "playing") return;
    rotateDevice(shutter.id, true);
    if (flashNode(shutter.nodeId)) tryFinishStage();
  }

  function finishStage() {
    const award = Math.max(0,
      activeLevel.score.completion
      + Math.floor(remaining) * activeLevel.score.timeBonusPerSecond
      - moves * activeLevel.score.movePenalty
    );
    score += award;

    if (stageIndex === levels.length - 1) {
      document.querySelector("#win-score").textContent = String(score);
      showState("win");
      announcement.textContent = `Level ${stageIndex + 1} complete. ${activeLevel.name} cleared: all ${runtime.gears.length + runtime.shutters.length} indicators aligned and all ${requiredGapGears().length} safe gaps reached. Final score ${score}.`;
      return;
    }

    document.querySelector("#level-score").textContent = String(award);
    showState("levelComplete");
    announcement.textContent = `Level one complete. Moon Gate cleared: both gears and shutters aligned, and both safe gaps reached. You earned ${award} points. Restart level one or continue to level two.`;
  }

  function loseGame() {
    const aligned = alignedDevices().length;
    const total = runtime.gears.length + runtime.shutters.length;
    const requiredGaps = requiredGapGears().length;
    const reachedGaps = Math.min(reachedGapIds.size, requiredGaps);
    const result = `Time expired with ${aligned}/${total} indicators aligned and ${reachedGaps}/${requiredGaps} safe gaps reached.`;
    document.querySelector("#lose-level-label").textContent = `LEVEL ${stageIndex + 1} · ${activeLevel.name.toUpperCase()} · TIME EXPIRED`;
    document.querySelector("#lose-result").textContent = result;
    document.querySelector("#lose-score").textContent = String(score);
    document.querySelector("#retry-button span").textContent = `Restart Level ${stageIndex + 1}`;
    showState("lose");
    announcement.textContent = `Level ${stageIndex + 1}, ${activeLevel.name}: ${result} Restart this level to try again. Score ${score}.`;
  }

  function continueToNextStage() {
    stageIndex++;
    loadStage();
    showState("playing");
    announcement.textContent = `Stage two, ${activeLevel.name}. Align all ${runtime.gears.length + runtime.shutters.length} gold indicators and reach both far-side safe gaps before time runs out.`;
  }

  function rotateDevice(id, deferCompletion) {
    if (state !== "playing") return;
    const device = [...runtime.gears, ...runtime.shutters].find(item => item.id === id);
    if (!device) return;

    device.angle = normalizeAngle(device.angle + 30);
    moves++;
    updateAlignedCount();
    announcement.textContent = `${device.label} ${angleDistance(device.angle, device.targetAngle) < 1 ? "aligned" : "rotated"}. ${alignedDevices().length} of ${runtime.gears.length + runtime.shutters.length} aligned.`;
    if (!deferCompletion) tryFinishStage();
  }

  function update(dt) {
    elapsed += dt;
    let gapClosed = false;
    for (const gear of runtime.gears) {
      const gapWasOpen = gear.gapTime > 0;
      gear.frozenTime = Math.max(0, gear.frozenTime - dt);
      gear.gapTime = Math.max(0, gear.gapTime - dt);
      if (gapWasOpen && gear.gapTime === 0) gapClosed = true;
      if (gear.frozenTime === 0) gear.spinAngle = normalizeAngle(gear.spinAngle + gear.spinSpeed * dt);
    }
    if (gapClosed) updateAlignedCount();
    updatePlayer(dt);
    if (flashFeedbackRemaining > 0) {
      flashFeedbackRemaining = Math.max(0, flashFeedbackRemaining - dt);
    }
    for (const node of runtime.nodes) node.flash = Math.max(0, node.flash - dt * 1.8);
    for (const shutter of runtime.shutters) shutter.flash = Math.max(0, shutter.flash - dt * 5);
    updateInteractionPrompt();
    updateHudPlayerStatus();
    if (state === "playing") {
      remaining = Math.max(0, remaining - dt);
      timeLabel.textContent = String(Math.ceil(remaining));
      timerFill.style.transform = `scaleX(${remaining / activeLevel.timerSeconds})`;
      if (remaining === 0) loseGame();
    }

    for (let i = motes.length - 1; i >= 0; i--) {
      const mote = motes[i];
      mote.life -= dt;
      mote.x += mote.vx * dt;
      mote.y += mote.vy * dt;
      if (mote.life <= 0) motes.splice(i, 1);
    }
  }

  function playerRadius() {
    const scale = Math.max(.72, Math.min(1.05, Math.min(width / 900, height / 650)));
    return Math.max(13, 18 * scale);
  }

  function updatePlayer(dt) {
    const horizontal = Number(movement.has("right")) - Number(movement.has("left"));
    const vertical = Number(movement.has("down")) - Number(movement.has("up"));
    const inputLength = Math.hypot(horizontal, vertical) || 1;
    const speed = state === "playing" ? 220 : 0;
    const blend = 1 - Math.exp(-14 * dt);
    player.vx += (horizontal / inputLength * speed - player.vx) * blend;
    player.vy += (vertical / inputLength * speed - player.vy) * blend;
    if (Math.abs(player.vx) < .1) player.vx = 0;
    if (Math.abs(player.vy) < .1) player.vy = 0;

    const radius = playerRadius();
    const minX = Math.max(radius, width * .05);
    const maxX = Math.min(width - radius, width * .95);
    const minY = Math.min(height - radius, height * .42 + radius);
    const maxY = Math.max(minY, Math.min(height - radius, height * .91 - radius));
    const position = resolvePlayerCollisions(
      player.x * width + player.vx * dt,
      player.y * height + player.vy * dt,
      radius,
      minX,
      maxX,
      minY,
      maxY
    );
    player.x = position.x / width;
    player.y = position.y / height;
    if (position.counterweightContact) showFlashFeedback("STONE CONTACT · AVOID ROUTE", "warning");

    if (horizontal) player.facing = Math.sign(horizontal);
    if (Math.hypot(player.vx, player.vy) > 5) player.walkTime += dt * 12;
    trackSafeGapProgress();
  }

  function counterweightPosition(path, index) {
    if (path.points.length < 2) return null;
    const points = path.points.map(point => ({ x: point.x * width, y: point.y * height }));
    const phase = ((elapsed * path.speed + index * .43) % 1 + 1) % 1;
    const segment = phase * (points.length - 1);
    const pointIndex = Math.min(Math.floor(segment), points.length - 2);
    const mix = segment - pointIndex;
    const from = points[pointIndex];
    const to = points[pointIndex + 1];
    return {
      x: from.x + (to.x - from.x) * mix,
      y: from.y + (to.y - from.y) * mix,
      radius: path.radius
    };
  }

  function trackSafeGapProgress() {
    const playerX = player.x * width;
    const playerY = player.y * height;
    const radius = playerRadius();
    for (const gear of requiredGapGears()) {
      if (reachedGapIds.has(gear.id)) continue;
      const distance = Math.hypot(playerX - gear.x * width, playerY - gear.y * height);
      const reachDistance = gear.radius * deviceScale() + radius;
      if (distance > reachDistance || !isPlayerInGearPassage(gear, playerX, playerY, radius)) continue;

      reachedGapIds.add(gear.id);
      updateGapProgressIndicator();
      updateAlignedCount();
      const total = requiredGapGears().length;
      announcement.textContent = `Safe gap reached at ${gear.label}. ${reachedGapIds.size} of ${total} reached.`;
      showFlashFeedback(`${gear.label} GAP REACHED · ${reachedGapIds.size}/${total}`, "progress");
      if (reachedGapIds.size === total) {
        announcement.textContent = "All required safe gaps reached.";
        showFlashFeedback("ALL REQUIRED SAFE GAPS REACHED", "complete");
        tryFinishStage();
      }
    }
  }

  function resolvePlayerCollisions(x, y, playerSize, minX, maxX, minY, maxY) {
    x = Math.min(maxX, Math.max(minX, x));
    y = Math.min(maxY, Math.max(minY, y));
    const scale = deviceScale();
    const counterweightObstacles = activeLevel.counterweightPaths
      .map((path, index) => counterweightPosition(path, index))
      .filter(position => position)
      .map(position => ({ x: position.x, y: position.y, radius: position.radius, counterweight: true }));
    const obstacles = [
      ...runtime.gears
        .filter(gear => !isPlayerInGearPassage(gear, x, y, playerSize))
        .map(gear => ({
          x: gear.x * width,
          y: gear.y * height,
          radius: gear.radius * scale
        })),
      ...counterweightObstacles,
      ...runtime.shutters.map(shutter => ({
        x: shutter.x * width,
        y: shutter.y * height,
        radius: shutter.radius * scale * 1.27
      })),
      ...runtime.nodes
        .filter(node => node.surface === "jade-table")
        .map(node => ({ x: node.x * width, y: node.y * height, radius: 24 * scale }))
    ];

    let counterweightContact = false;
    for (let pass = 0; pass < 2; pass++) {
      for (const obstacle of obstacles) {
        let dx = x - obstacle.x;
        let dy = y - obstacle.y;
        let distance = Math.hypot(dx, dy);
        const minimumDistance = playerSize + obstacle.radius;
        if (distance >= minimumDistance) continue;
        if (obstacle.counterweight) counterweightContact = true;
        if (distance === 0) {
          dx = 0;
          dy = -1;
          distance = 1;
        }
        const normalX = dx / distance;
        const normalY = dy / distance;
        x = obstacle.x + normalX * minimumDistance;
        y = obstacle.y + normalY * minimumDistance;
        const inwardSpeed = player.vx * normalX + player.vy * normalY;
        if (inwardSpeed < 0) {
          player.vx -= inwardSpeed * normalX;
          player.vy -= inwardSpeed * normalY;
        }
      }
    }

    return {
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
      counterweightContact
    };
  }

  function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#172520");
    sky.addColorStop(.48, "#283b31");
    sky.addColorStop(1, "#48543d");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const glow = ctx.createRadialGradient(width * .51, height * .38, 4, width * .51, height * .38, Math.max(width, height) * .55);
    glow.addColorStop(0, "rgba(201, 188, 132, .15)");
    glow.addColorStop(1, "rgba(201, 188, 132, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const moonX = width * .79;
    const moonY = height * .17;
    const moonRadius = Math.min(width, height) * .047;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, moonRadius * .35, moonX, moonY, moonRadius * 3.8);
    moonGlow.addColorStop(0, "rgba(237, 220, 168, .18)");
    moonGlow.addColorStop(1, "rgba(237, 220, 168, 0)");
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius * 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e8dcb9";
    ctx.globalAlpha = .82;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    for (let i = 0; i < 45; i++) {
      const x = ((i * 197 + 31) % 997) / 997 * width;
      const y = ((i * 113 + 11) % 521) / 521 * height * .57;
      const flicker = .22 + .25 * (Math.sin(elapsed * .8 + i * 4) + 1);
      ctx.fillStyle = `rgba(237, 224, 185, ${flicker})`;
      ctx.fillRect(x, y, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
    }

    drawDistantHills();
    drawPavilion();
    drawTerrace();
    drawPlants();
  }

  function drawDistantHills() {
    ctx.fillStyle = "#283b30";
    ctx.beginPath();
    ctx.moveTo(0, height * .54);
    ctx.quadraticCurveTo(width * .2, height * .42, width * .4, height * .54);
    ctx.quadraticCurveTo(width * .66, height * .4, width, height * .52);
    ctx.lineTo(width, height * .79);
    ctx.lineTo(0, height * .79);
    ctx.closePath();
    ctx.fill();
  }

  function drawPavilion() {
    const center = width * .5;
    const baseY = height * .69;
    const scale = Math.min(width / 1000, height / 650);
    const half = Math.min(width * .29, 290 * scale);
    const roofTop = height * .245;

    ctx.fillStyle = "rgba(15, 25, 21, .5)";
    ctx.beginPath();
    ctx.moveTo(center - half - 52 * scale, roofTop + 43 * scale);
    ctx.quadraticCurveTo(center, roofTop - 91 * scale, center + half + 52 * scale, roofTop + 43 * scale);
    ctx.lineTo(center + half + 29 * scale, roofTop + 54 * scale);
    ctx.quadraticCurveTo(center, roofTop - 42 * scale, center - half - 29 * scale, roofTop + 54 * scale);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#66704f";
    ctx.beginPath();
    ctx.moveTo(center - half - 52 * scale, roofTop + 36 * scale);
    ctx.quadraticCurveTo(center - half * .73, roofTop - 8 * scale, center, roofTop - 37 * scale);
    ctx.quadraticCurveTo(center + half * .73, roofTop - 8 * scale, center + half + 52 * scale, roofTop + 36 * scale);
    ctx.lineTo(center + half + 31 * scale, roofTop + 47 * scale);
    ctx.quadraticCurveTo(center, roofTop - 20 * scale, center - half - 31 * scale, roofTop + 47 * scale);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(209, 193, 145, .5)";
    ctx.lineWidth = Math.max(1, scale * 1.4);
    ctx.beginPath();
    ctx.moveTo(center - half - 42 * scale, roofTop + 40 * scale);
    ctx.quadraticCurveTo(center, roofTop - 27 * scale, center + half + 42 * scale, roofTop + 40 * scale);
    ctx.stroke();

    ctx.fillStyle = "#38463a";
    ctx.fillRect(center - half, roofTop + 43 * scale, half * 2, baseY - roofTop - 43 * scale);
    ctx.fillStyle = "rgba(19, 30, 25, .6)";
    ctx.fillRect(center - half * .67, roofTop + 70 * scale, half * 1.34, baseY - roofTop);

    for (const side of [-1, 1]) {
      const colX = center + side * half * .79;
      ctx.fillStyle = "#b49a6c";
      ctx.globalAlpha = .72;
      ctx.fillRect(colX - 3 * scale, roofTop + 45 * scale, 6 * scale, baseY - roofTop - 45 * scale);
      ctx.fillRect(colX - 8 * scale, roofTop + 43 * scale, 16 * scale, 5 * scale);
      ctx.globalAlpha = 1;
    }

    const doorway = ctx.createRadialGradient(center, baseY - 5, 2, center, baseY - 5, half * .65);
    doorway.addColorStop(0, "rgba(207, 183, 117, .26)");
    doorway.addColorStop(1, "rgba(207, 183, 117, 0)");
    ctx.fillStyle = doorway;
    ctx.fillRect(center - half, roofTop, half * 2, baseY - roofTop);
  }

  function drawTerrace() {
    const top = height * .69;
    const floor = ctx.createLinearGradient(0, top, 0, height);
    floor.addColorStop(0, "#4c5140");
    floor.addColorStop(.13, "#635c43");
    floor.addColorStop(1, "#37392f");
    ctx.fillStyle = floor;
    ctx.fillRect(0, top, width, height - top);

    ctx.fillStyle = "#8d7954";
    ctx.fillRect(0, top, width, Math.max(2, height * .008));
    ctx.fillStyle = "rgba(221, 193, 137, .2)";
    ctx.fillRect(0, top + height * .008, width, 1);

    ctx.strokeStyle = "rgba(219, 195, 146, .12)";
    ctx.lineWidth = 1;
    for (let i = -5; i <= 5; i++) {
      ctx.beginPath();
      ctx.moveTo(width / 2 + i * width * .065, top);
      ctx.lineTo(width / 2 + i * width * .22, height);
      ctx.stroke();
    }
    for (let i = 1; i < 5; i++) {
      const y = top + (height - top) * i * .2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  function drawPlants() {
    const scale = Math.max(.68, Math.min(width / 1000, height / 650));
    for (const side of [-1, 1]) {
      const x = width * (side < 0 ? .08 : .92);
      const y = height * .73;
      const leaves = 10;
      for (let i = 0; i < leaves; i++) {
        const angle = -Math.PI * .88 + i * (Math.PI * .76 / (leaves - 1));
        const length = leafLength(i, scale);
        ctx.strokeStyle = i % 3 === 0 ? "#889063" : "#596b4b";
        ctx.lineWidth = 2.2 * scale;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
          x + Math.cos(angle) * length * .35,
          y + Math.sin(angle) * length * .68,
          x + Math.cos(angle) * length,
          y + Math.sin(angle) * length
        );
        ctx.stroke();
      }

      const potY = y + 15 * scale;
      ctx.fillStyle = "#68563f";
      ctx.beginPath();
      ctx.moveTo(x - 19 * scale, potY);
      ctx.lineTo(x + 19 * scale, potY);
      ctx.lineTo(x + 14 * scale, potY + 27 * scale);
      ctx.lineTo(x - 14 * scale, potY + 27 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#a58b60";
      ctx.fillRect(x - 21 * scale, potY - 4 * scale, 42 * scale, 6 * scale);
    }
  }

  function leafLength(index, scale) {
    return (35 + (index % 4) * 9) * scale;
  }

  function drawFog() {
    const fog = activeLevel.fog;
    const color = fog.color.match(/[a-f\d]{2}/gi).map(value => parseInt(value, 16)).join(",");
    const layers = Math.round(fog.density * 11);
    for (let i = 0; i < layers; i++) {
      const baseX = ((i * .618 + stageIndex * .23) % 1) * width;
      const drift = Math.sin(elapsed * fog.drift + i * 2.3) * width * .07;
      const x = baseX + drift;
      const y = height * (.38 + ((i * .37) % .42));
      const radius = width * (.12 + (i % 3) * .035);
      const layer = fogLayers[i] || (fogLayers[i] = {});
      layer.x = x;
      layer.y = y;
      layer.radius = radius;
      const haze = ctx.createRadialGradient(x, y, 0, x, y, radius);
      haze.addColorStop(0, `rgba(${color},${fog.opacity})`);
      haze.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = haze;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    fogLayers.length = layers;
  }

  function fogObscurationAt(x, y) {
    const fog = activeLevel.fog;
    const distance = Math.hypot(x - player.x * width, y - player.y * height);
    const nearDistance = Math.min(width, height) * .16;
    const farDistance = Math.max(width, height) * .48;
    const distanceFactor = Math.max(0, Math.min(1, (distance - nearDistance) / (farDistance - nearDistance)));
    if (!distanceFactor) return 0;

    let coverage = 0;
    for (const layer of fogLayers) {
      const spread = Math.hypot(x - layer.x, y - layer.y) / layer.radius;
      if (spread < 1) coverage += fog.opacity * (1 - spread);
    }
    return Math.min(.72, coverage * 2.2) * distanceFactor;
  }

  function drawCounterweights() {
    for (let index = 0; index < activeLevel.counterweightPaths.length; index++) {
      const path = activeLevel.counterweightPaths[index];
      const points = path.points.map(point => ({ x: point.x * width, y: point.y * height }));
      if (points.length < 2) continue;
      ctx.strokeStyle = "rgba(240, 212, 150, .68)";
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let i = 1; i < points.length; i++) {
        const from = points[i - 1];
        const to = points[i];
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        const x = from.x + (to.x - from.x) * .55;
        const y = from.y + (to.y - from.y) * .55;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(angle) * 5, y + Math.sin(angle) * 5);
        ctx.lineTo(x + Math.cos(angle + 2.5) * 4, y + Math.sin(angle + 2.5) * 4);
        ctx.lineTo(x + Math.cos(angle - 2.5) * 4, y + Math.sin(angle - 2.5) * 4);
        ctx.closePath();
        ctx.fillStyle = "rgba(245, 222, 169, .92)";
        ctx.fill();
      }

      const position = counterweightPosition(path, index);
      if (!position) continue;
      ctx.save();
      ctx.shadowColor = "#f3d996";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(position.x, position.y, position.radius + 3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(243, 217, 150, .9)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#75674b";
      ctx.strokeStyle = "#f3d996";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(position.x, position.y, position.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f5e1a9";
      ctx.beginPath();
      ctx.moveTo(position.x, position.y - 4);
      ctx.lineTo(position.x + 4, position.y);
      ctx.lineTo(position.x, position.y + 4);
      ctx.lineTo(position.x - 4, position.y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawStroboscopeNodes() {
    for (const node of runtime.nodes) {
      const shutter = runtime.shutters.find(item => item.id === node.shutterId);
      if (!shutter) continue;

      const x = node.x * width;
      const y = node.y * height;
      const radius = 8 * deviceScale();
      const aligned = angleDistance(shutter.angle, shutter.targetAngle) < 1;
      const selected = node.id === selectedNodeId;
      const pulse = .35 + .25 * (Math.sin(elapsed * 3 + x) + 1) + node.flash * .4;
      const color = aligned ? "183, 226, 155" : "230, 199, 128";

      ctx.strokeStyle = `rgba(218, 196, 146, ${aligned ? .72 : .42})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(shutter.x * width, shutter.y * height);
      ctx.stroke();
      ctx.setLineDash([]);

      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.8);
      glow.addColorStop(0, `rgba(${color},${Math.min(.7, pulse)})`);
      glow.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, radius * 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#25352b";
      ctx.fill();
      ctx.strokeStyle = `rgba(${color},${Math.min(1, .6 + pulse * .4)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      if (node.surface === "jade-table") {
        drawJadeTableNode(node, shutter, x, y, radius, aligned, selected, color, pulse);
      } else {
        if (selected) {
          ctx.beginPath();
          ctx.arc(x, y, radius * 1.65, 0, Math.PI * 2);
          ctx.strokeStyle = "#f3d996";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(${color},${Math.min(1, .55 + pulse * .4)})`;
        ctx.beginPath();
        ctx.arc(x, y, radius * .35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = aligned ? "#cde0b0" : "rgba(239, 230, 202, .88)";
        ctx.font = `600 ${Math.max(7, 7 * deviceScale())}px "Segoe UI", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, x, y - radius - 7 * deviceScale());
      }
    }
  }

  function drawJadeTableNode(node, shutter, x, y, radius, aligned, selected, color, pulse) {
    const scale = deviceScale();
    const halfWidth = 24 * scale;
    const tableTop = y + 3 * scale;

    ctx.fillStyle = "rgba(13, 21, 17, .55)";
    ctx.beginPath();
    ctx.ellipse(x, y + 13 * scale, halfWidth, 6 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#34483a";
    ctx.beginPath();
    ctx.moveTo(x - 15 * scale, tableTop);
    ctx.lineTo(x + 15 * scale, tableTop);
    ctx.lineTo(x + 12 * scale, y + 12 * scale);
    ctx.lineTo(x - 12 * scale, y + 12 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = aligned ? "#50785a" : "#304b3b";
    ctx.strokeStyle = selected ? "#f3d996" : `rgba(${color},${Math.min(1, .62 + pulse * .35)})`;
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.ellipse(x, tableTop, halfWidth, 8 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (selected) {
      ctx.beginPath();
      ctx.ellipse(x, tableTop, halfWidth + 4 * scale, 11 * scale, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(243, 217, 150, .82)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, radius * .42, 0, Math.PI * 2);
    ctx.fillStyle = aligned ? "#a4e0a1" : "#58775c";
    ctx.fill();
    ctx.strokeStyle = "#d7bd85";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = aligned ? "#cde0b0" : "rgba(239, 230, 202, .9)";
    ctx.font = `600 ${Math.max(7, 8 * scale)}px "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.label, x, y - radius - 8 * scale);
    ctx.fillStyle = aligned ? "#b6d5aa" : "rgba(227, 213, 177, .86)";
    ctx.font = `600 ${Math.max(7, 7 * scale)}px "Segoe UI", sans-serif`;
    ctx.fillText(aligned ? "ACTIVE" : "INACTIVE", x, y + 20 * scale);
    ctx.fillStyle = "#e4c77e";
    ctx.fillText(`AIM ${Math.round(shutter.targetAngle)}°`, x, y + 28 * scale);
  }

  function drawShutterFlashes() {
    for (const shutter of runtime.shutters) {
      if (shutter.flash <= 0) continue;
      const node = runtime.nodes.find(item => item.id === shutter.nodeId);
      if (!node) continue;

      const startX = shutter.x * width;
      const startY = shutter.y * height;
      const endX = node.x * width;
      const endY = node.y * height;
      const flash = shutter.flash;
      const beam = ctx.createLinearGradient(startX, startY, endX, endY);
      beam.addColorStop(0, `rgba(255, 246, 202, ${.82 * flash})`);
      beam.addColorStop(1, `rgba(174, 237, 177, ${.65 * flash})`);
      ctx.save();
      ctx.strokeStyle = beam;
      ctx.lineWidth = (2 + 3 * flash) * deviceScale();
      ctx.lineCap = "round";
      ctx.shadowColor = "#e9f4c2";
      ctx.shadowBlur = 12 * flash;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(endX, endY, (7 + 15 * (1 - flash)) * deviceScale(), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(230, 246, 196, ${.7 * flash})`;
      ctx.lineWidth = 2 * deviceScale();
      ctx.stroke();
      ctx.restore();
    }
  }

  function targetFor(device) {
    const indicator = runtime.targetIndicators.find(item => item.targetId === device.id);
    const angle = (device.targetAngle - 90) * Math.PI / 180;
    const radius = device.radius * deviceScale() + 8;
    return {
      x: (indicator ? indicator.x : device.x) * width + Math.cos(angle) * radius,
      y: (indicator ? indicator.y : device.y) * height + Math.sin(angle) * radius,
      angle
    };
  }

  function deviceScale() {
    return Math.max(.72, Math.min(1.15, Math.min(width / 900, height / 650)));
  }

  function drawTargetIndicator(device) {
    const target = targetFor(device);
    const aligned = angleDistance(device.angle, device.targetAngle) < 1;
    ctx.save();
    ctx.globalAlpha = 1 - fogObscurationAt(target.x, target.y);
    ctx.translate(target.x, target.y);
    ctx.rotate(target.angle);
    ctx.fillStyle = aligned ? "#b6d5aa" : "#e4c77e";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(5, 5);
    ctx.lineTo(-5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGear(gear) {
    const x = gear.x * width;
    const y = gear.y * height;
    const radius = gear.radius * deviceScale();
    const aligned = angleDistance(gear.angle, gear.targetAngle) < 1;
    const gapOpen = isGearGapOpen(gear);
    const gapHalf = gear.gapWidth * Math.PI / 360;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(gear.spinAngle * Math.PI / 180);
    ctx.beginPath();
    for (let i = 0; i < gear.teeth * 4; i++) {
      const toothPhase = i % 4;
      const toothRadius = toothPhase === 1 || toothPhase === 2 ? radius : radius * .82;
      const angle = i * Math.PI * 2 / (gear.teeth * 4);
      const px = Math.cos(angle) * toothRadius;
      const py = Math.sin(angle) * toothRadius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = gear.frozenTime > 0 ? "#9ab484" : aligned ? "#899c70" : "#657354";
    ctx.strokeStyle = aligned ? "#c4d2a0" : "#c0ad7b";
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    for (const mark of [0, 2.15, 4.3]) {
      ctx.beginPath();
      ctx.arc(Math.cos(mark) * radius * .72, Math.sin(mark) * radius * .72, 2.2 * deviceScale(), 0, Math.PI * 2);
      ctx.fillStyle = "#e7d49e";
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.arc(0, 0, radius * .61, 0, Math.PI * 2);
    ctx.fillStyle = "#27372d";
    ctx.fill();
    ctx.strokeStyle = "rgba(224, 206, 160, .52)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius * .48);
    ctx.strokeStyle = "#e9d9a9";
    ctx.lineWidth = 2;
    ctx.stroke();
    if (gear.frozenTime > 0) {
      ctx.fillStyle = "#cde0b0";
      ctx.fillRect(-4 * deviceScale(), -3 * deviceScale(), 2 * deviceScale(), 6 * deviceScale());
      ctx.fillRect(2 * deviceScale(), -3 * deviceScale(), 2 * deviceScale(), 6 * deviceScale());
    }
    ctx.beginPath();
    ctx.arc(0, 0, radius * .1, 0, Math.PI * 2);
    ctx.fillStyle = "#e9d9a9";
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((gear.gapAngle - 90) * Math.PI / 180);
    for (const side of [0, Math.PI]) {
      if (gapOpen) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius * 1.08, side - gapHalf, side + gapHalf);
        ctx.closePath();
        ctx.fillStyle = "rgba(22, 34, 28, .98)";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.08, side - gapHalf, side + gapHalf);
      ctx.strokeStyle = gapOpen ? "rgba(190, 231, 167, .95)" : "rgba(228, 199, 126, .78)";
      ctx.lineWidth = gapOpen ? 1.8 : 1.4;
      ctx.stroke();
      for (const edge of [side - gapHalf, side + gapHalf]) {
        ctx.beginPath();
        ctx.moveTo(Math.cos(edge) * radius * .58, Math.sin(edge) * radius * .58);
        ctx.lineTo(Math.cos(edge) * radius * 1.08, Math.sin(edge) * radius * 1.08);
        ctx.stroke();
      }
    }
    ctx.restore();

    drawTargetIndicator(gear);
    drawDeviceLabel(gear, y + radius + 16 * deviceScale());
    const gapLabel = gapOpen ? "CROSS NOW" : "GAP LOCKED";
    ctx.font = `700 ${Math.max(7, 8 * deviceScale())}px "Segoe UI", sans-serif`;
    const badgeWidth = ctx.measureText(gapLabel).width + 10 * deviceScale();
    const badgeHeight = Math.max(12, 16 * deviceScale());
    const badgeY = y + radius + 30 * deviceScale();
    ctx.fillStyle = "rgba(16, 25, 21, .94)";
    ctx.fillRect(x - badgeWidth / 2, badgeY - badgeHeight / 2, badgeWidth, badgeHeight);
    ctx.strokeStyle = gapOpen ? "rgba(190, 231, 167, .9)" : "rgba(228, 199, 126, .75)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x - badgeWidth / 2, badgeY - badgeHeight / 2, badgeWidth, badgeHeight);
    ctx.fillStyle = gapOpen ? "#cde0b0" : "#e4c77e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(gapLabel, x, badgeY);
  }

  function drawShutter(shutter) {
    const x = shutter.x * width;
    const y = shutter.y * height;
    const radius = shutter.radius * deviceScale();
    const rotation = (shutter.angle - 90) * Math.PI / 180;
    const aligned = angleDistance(shutter.angle, shutter.targetAngle) < 1;
    ctx.beginPath();
    ctx.arc(x, y, radius * 1.27, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(17, 26, 22, .45)";
    ctx.fill();
    ctx.strokeStyle = aligned ? "rgba(182, 213, 170, .65)" : "rgba(215, 189, 133, .4)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = aligned ? "#52674b" : "#3e5144";
    ctx.fill();
    ctx.strokeStyle = aligned ? "#c4d2a0" : "#c0ad7b";
    ctx.lineWidth = 2;
    ctx.stroke();
    for (let blade = 0; blade < shutter.blades; blade++) {
      const angle = blade * Math.PI * 2 / shutter.blades;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius * .87, angle + .17, angle + Math.PI * 2 / shutter.blades - .17);
      ctx.closePath();
      ctx.fillStyle = "rgba(18, 28, 23, .79)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, radius * .22, 0, Math.PI * 2);
    ctx.fillStyle = "#d8c38b";
    ctx.fill();
    ctx.restore();
    drawTargetIndicator(shutter);
    drawDeviceLabel(shutter, y + radius + 15 * deviceScale());
  }

  function drawDeviceLabel(device, y) {
    ctx.fillStyle = angleDistance(device.angle, device.targetAngle) < 1 ? "#cde0b0" : "rgba(239, 230, 202, .84)";
    ctx.font = `600 ${Math.max(7, 8 * deviceScale())}px "Segoe UI", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(device.label, device.x * width, y);
  }

  function drawMechanism() {
    for (const gear of runtime.gears) drawGear(gear);
    for (const shutter of runtime.shutters) drawShutter(shutter);
  }

  function drawPlayer() {
    const scale = Math.max(.72, Math.min(1.05, Math.min(width / 900, height / 650)));
    const x = player.x * width;
    const y = player.y * height;
    const moving = Math.hypot(player.vx, player.vy) > 5;
    const bob = moving ? Math.sin(player.walkTime * 2) * 1.5 * scale : 0;
    const stride = moving ? Math.sin(player.walkTime) * 3 * scale : 0;
    const lanternX = player.facing * 14 * scale;
    const lanternY = -17 * scale + bob;
    const lanternGlow = ctx.createRadialGradient(
      x + lanternX, y + lanternY, 1, x + lanternX, y + lanternY, 27 * scale
    );
    lanternGlow.addColorStop(0, "rgba(246, 222, 146, .34)");
    lanternGlow.addColorStop(1, "rgba(246, 222, 146, 0)");
    ctx.fillStyle = lanternGlow;
    ctx.beginPath();
    ctx.arc(x + lanternX, y + lanternY, 27 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(player.facing, 1);
    ctx.fillStyle = "rgba(13, 20, 17, .45)";
    ctx.beginPath();
    ctx.ellipse(0, 3 * scale, 13 * scale, 4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#d7bd85";
    ctx.lineWidth = 3 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4 * scale, -3 * scale);
    ctx.lineTo(-5 * scale - stride, 5 * scale);
    ctx.moveTo(4 * scale, -3 * scale);
    ctx.lineTo(5 * scale + stride, 5 * scale);
    ctx.stroke();
    ctx.fillStyle = "#292f27";
    ctx.beginPath();
    ctx.ellipse(-5 * scale - stride, 6 * scale, 4 * scale, 2 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(5 * scale + stride, 6 * scale, 4 * scale, 2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#879970";
    ctx.strokeStyle = "#d4c28e";
    ctx.lineWidth = 1.2 * scale;
    ctx.beginPath();
    ctx.moveTo(-7 * scale, -19 * scale);
    ctx.lineTo(7 * scale, -19 * scale);
    ctx.lineTo(11 * scale, 1 * scale);
    ctx.quadraticCurveTo(0, 5 * scale, -11 * scale, 1 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#d8c99e";
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.moveTo(-6 * scale, -15 * scale);
    ctx.lineTo(-12 * scale, -7 * scale);
    ctx.moveTo(6 * scale, -15 * scale);
    ctx.lineTo(11 * scale, -11 * scale);
    ctx.stroke();
    ctx.fillStyle = "#bd9970";
    ctx.beginPath();
    ctx.arc(0, -24 * scale, 5.5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#26352b";
    ctx.beginPath();
    ctx.arc(0, -26 * scale, 5.8 * scale, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.arc(1 * scale, -31 * scale, 2.5 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#e3d19e";
    ctx.lineWidth = 1 * scale;
    ctx.beginPath();
    ctx.moveTo(11 * scale, -11 * scale);
    ctx.lineTo(lanternX, lanternY + 3 * scale);
    ctx.stroke();
    ctx.fillStyle = "#d2ae6f";
    ctx.fillRect(lanternX - 3 * scale, lanternY, 6 * scale, 7 * scale);
    ctx.fillStyle = "#fff1bd";
    ctx.fillRect(lanternX - 1 * scale, lanternY + 2 * scale, 2 * scale, 3 * scale);
    ctx.restore();
  }

  function drawMotes() {
    for (const mote of motes) {
      ctx.globalAlpha = Math.min(1, mote.life * 2);
      ctx.fillStyle = "#dff4ab";
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    drawBackground();
    drawFog();
    drawCounterweights();
    drawStroboscopeNodes();
    drawMechanism();
    drawShutterFlashes();
    drawPlayer();
    drawMotes();
  }

  function frame(timestamp) {
    const dt = previousTime && Number.isFinite(timestamp)
      ? Math.max(0, Math.min((timestamp - previousTime) / 1000, .05))
      : 0;
    previousTime = timestamp;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  function rotateAt(event) {
    if (state !== "playing") return;
    const bounds = canvas.getBoundingClientRect();
    const px = event.clientX - bounds.left;
    const py = event.clientY - bounds.top;

    const node = runtime.nodes.find(item => {
      const radius = Math.max(24 * deviceScale(), 20);
      return Math.hypot(item.x * width - px, item.y * height - py) <= radius;
    });
    if (node) {
      flashNode(node.id);
      return;
    }

    let nearestId = null;
    let nearestDistance = Infinity;

    for (const device of [...runtime.gears, ...runtime.shutters]) {
      const dx = device.x * width - px;
      const dy = device.y * height - py;
      const distance = Math.hypot(dx, dy);
      const hitRadius = Math.max(device.radius * deviceScale() + 13, 30);
      if (distance < hitRadius && distance < nearestDistance) {
        nearestDistance = distance;
        nearestId = device.id;
      }
    }

    if (!nearestId) return;
    const shutter = runtime.shutters.find(item => item.id === nearestId);
    if (shutter) rotateAndFlashShutter(shutter);
    else rotateDevice(nearestId);
    motes.push(...Array.from({ length: 8 }, () => ({
      x: px,
      y: py,
      vx: (Math.random() - .5) * 90,
      vy: -Math.random() * 70,
      life: .45 + Math.random() * .25
    })));
  }

  document.querySelector("#start-button").addEventListener("click", startGame);
  document.querySelector("#next-level-button").addEventListener("click", continueToNextStage);
  document.querySelector("#restart-level-one-button").addEventListener("click", startGame);
  document.querySelector("#restart-level-two-button").addEventListener("click", restartCurrentLevel);
  document.querySelector("#play-again-button").addEventListener("click", startGame);
  document.querySelector("#retry-button").addEventListener("click", restartCurrentLevel);
  controls.addEventListener("click", event => {
    const button = event.target.closest("[data-device]");
    if (!button) return;
    const shutter = runtime.shutters.find(item => item.id === button.dataset.device);
    if (shutter) rotateAndFlashShutter(shutter);
    else rotateDevice(button.dataset.device);
  });
  window.addEventListener("keydown", event => {
    if (state !== "playing") return;
    const key = event.key.toLowerCase();
    if (key === "e") {
      event.preventDefault();
      if (!event.repeat) activateNearbyShutter();
      return;
    }
    if (key === "1" || key === "2") {
      event.preventDefault();
      const node = runtime.nodes[Number(key) - 1];
      if (node) selectNode(node.id);
      return;
    }
    if (key === "f" || key === " ") {
      event.preventDefault();
      if (!event.repeat) flashSelectedNode();
      return;
    }
    const direction = movementKeys[key];
    if (!direction) return;
    movement.add(direction);
    event.preventDefault();
  });
  window.addEventListener("keyup", event => {
    const direction = movementKeys[event.key.toLowerCase()];
    if (direction) movement.delete(direction);
  });
  window.addEventListener("blur", () => movement.clear());
  canvas.addEventListener("pointerdown", rotateAt);
  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
})();
