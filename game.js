(() => {
  "use strict";

  const canvas = document.querySelector("#garden");
  const ctx = canvas.getContext("2d");
  const titleScreen = document.querySelector("#title-screen");
  const endScreen = document.querySelector("#end-screen");
  const hud = document.querySelector("#game-hud");
  const scoreLabel = document.querySelector("#score");
  const timeLabel = document.querySelector("#time");
  const timerFill = document.querySelector("#timer-fill");
  const announcement = document.querySelector("#game-announcement");
  const roundLength = 45;
  const fireflies = [];
  const motes = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let state = "title";
  let score = 0;
  let remaining = roundLength;
  let previousTime = 0;
  let elapsed = 0;
  let lastAnnouncement = 0;

  const random = (min, max) => min + Math.random() * (max - min);

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function createFirefly() {
    return {
      x: random(.12, .88),
      y: random(.37, .68),
      phase: random(0, Math.PI * 2),
      speed: random(.025, .065),
      drift: random(.008, .024),
      radius: random(3, 5),
      direction: Math.random() < .5 ? -1 : 1,
      turn: random(1.3, 4)
    };
  }

  function startGame() {
    score = 0;
    remaining = roundLength;
    elapsed = 0;
    lastAnnouncement = 0;
    fireflies.length = 0;
    for (let i = 0; i < 13; i++) fireflies.push(createFirefly());
    scoreLabel.textContent = "00";
    timeLabel.textContent = String(roundLength);
    timerFill.style.transform = "scaleX(1)";
    titleScreen.hidden = true;
    endScreen.hidden = true;
    hud.hidden = false;
    state = "playing";
    announcement.textContent = "The garden is open. Tap or click fireflies to gather them.";
  }

  function finishGame() {
    state = "finished";
    hud.hidden = true;
    endScreen.hidden = false;
    document.querySelector("#final-score").textContent = String(score);
    announcement.textContent = `The night is complete. You gathered ${score} fireflies.`;
  }

  function update(dt) {
    elapsed += dt;
    if (state === "playing") {
      remaining = Math.max(0, remaining - dt);
      timeLabel.textContent = String(Math.ceil(remaining));
      timerFill.style.transform = `scaleX(${remaining / roundLength})`;
      if (remaining === 0) finishGame();
    }

    for (const fly of fireflies) {
      fly.phase += dt * fly.turn;
      fly.x += Math.sin(fly.phase * .63) * fly.speed * dt * fly.direction;
      fly.y += Math.cos(fly.phase) * fly.drift * dt;
      if (fly.x < .1 || fly.x > .9) fly.direction *= -1;
      fly.x = Math.max(.1, Math.min(.9, fly.x));
      fly.y = Math.max(.32, Math.min(.71, fly.y));
    }

    for (let i = motes.length - 1; i >= 0; i--) {
      const mote = motes[i];
      mote.life -= dt;
      mote.x += mote.vx * dt;
      mote.y += mote.vy * dt;
      if (mote.life <= 0) motes.splice(i, 1);
    }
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

  function drawFirefly(fly) {
    const x = fly.x * width;
    const y = fly.y * height;
    const pulse = .55 + .45 * Math.sin(elapsed * 4 + fly.phase);
    const radius = fly.radius * Math.max(.75, Math.min(width / 900, height / 600));
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * (4 + pulse * 2));
    glow.addColorStop(0, `rgba(202, 241, 150, ${.6 + pulse * .3})`);
    glow.addColorStop(.2, `rgba(163, 219, 131, ${.26 + pulse * .17})`);
    glow.addColorStop(1, "rgba(163, 219, 131, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * (4 + pulse * 2), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(236, 249, 194, ${.75 + pulse * .25})`;
    ctx.beginPath();
    ctx.arc(x, y, radius * (.68 + pulse * .28), 0, Math.PI * 2);
    ctx.fill();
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
    for (const fly of fireflies) drawFirefly(fly);
    drawMotes();
  }

  function frame(timestamp) {
    const dt = previousTime ? Math.min((timestamp - previousTime) / 1000, .05) : 0;
    previousTime = timestamp;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  function gatherAt(event) {
    if (state !== "playing") return;
    const bounds = canvas.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    const hitRadius = Math.max(24 / width, 26 / height);
    let nearestIndex = -1;
    let nearestDistance = Infinity;

    for (let i = 0; i < fireflies.length; i++) {
      const fly = fireflies[i];
      const dx = (fly.x - px) * width;
      const dy = (fly.y - py) * height;
      const distance = Math.hypot(dx, dy);
      if (distance < Math.max(28, hitRadius * width) && distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = i;
      }
    }

    if (nearestIndex < 0) return;
    const caught = fireflies.splice(nearestIndex, 1)[0];
    score++;
    scoreLabel.textContent = String(score).padStart(2, "0");
    motes.push(...Array.from({ length: 8 }, () => ({
      x: caught.x * width,
      y: caught.y * height,
      vx: random(-45, 45),
      vy: random(-70, 10),
      life: random(.35, .7)
    })));
    fireflies.push(createFirefly());
    if (score - lastAnnouncement >= 5) {
      lastAnnouncement = score;
      announcement.textContent = `${score} fireflies gathered.`;
    }
  }

  document.querySelector("#start-button").addEventListener("click", startGame);
  document.querySelector("#play-again-button").addEventListener("click", startGame);
  canvas.addEventListener("pointerdown", gatherAt);
  window.addEventListener("resize", resize);
  for (let i = 0; i < 13; i++) fireflies.push(createFirefly());
  resize();
  requestAnimationFrame(frame);
})();
