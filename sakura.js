(() => {
  // =========================================================================
  // 1. SAKURA PHYSICS ENGINE (Canvas + requestAnimationFrame)
  // =========================================================================
  const canvas = document.getElementById("sakura-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let petals = [];
  let mouseX = 0;
  let mouseY = 0;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;
  let time = 0;
  let rafId = null;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createPetal(randomY = false) {
    const depth = Math.random(); // 0 = far, 1 = foreground
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 80,
      size: 6 + depth * 9,
      speedY: 0.45 + depth * 1.1,
      speedX: (Math.random() - 0.3) * 0.6,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.03,
      opacity: 0.35 + depth * 0.55,
      depth,
      swayOffset: Math.random() * Math.PI * 2
    };
  }

  function initPetals() {
    if (prefersReduced) {
      petals = [];
      return;
    }
    const cores = navigator.hardwareConcurrency || 4;
    const baseCount = width < 768 ? 18 : cores >= 6 ? 42 : 28;
    petals = Array.from({ length: baseCount }, () => createPetal(true));
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;

    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, p.size);
    grad.addColorStop(0, "#FFDCE5");
    grad.addColorStop(0.7, "#FFB7C5");
    grad.addColorStop(1, "#D88CA5");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, -p.size * 0.5);
    ctx.bezierCurveTo(p.size * 0.6, -p.size * 0.5, p.size * 0.7, p.size * 0.4, 0, p.size * 0.6);
    ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.4, -p.size * 0.6, -p.size * 0.5, 0, -p.size * 0.5);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    if (document.hidden || prefersReduced) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    time += 0.015;
    scrollVelocity *= 0.92;
    ctx.clearRect(0, 0, width, height);

    const wind = Math.sin(time * 0.8) * 0.45 + (mouseX / Math.max(width, 1) - 0.5) * 0.4;

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY + Math.abs(scrollVelocity) * 0.08 * p.depth;
      p.x += p.speedX + wind * (0.5 + p.depth) + Math.sin(time + p.swayOffset) * 0.35;
      p.rot += p.rotSpeed;

      if (p.y > height + 30 || p.x > width + 40 || p.x < -40) {
        petals[i] = createPetal(false);
      }
      drawPetal(p);
    }
    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => {
    resize();
    initPetals();
  });

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const sy = window.scrollY;
    scrollVelocity = sy - lastScrollY;
    lastScrollY = sy;
  }, { passive: true });

  resize();
  initPetals();
  if (!prefersReduced) {
    rafId = requestAnimationFrame(tick);
  }

  // =========================================================================
  // 2. OPTIONAL AMBIENT SOUNDSCAPE (Disabled by default)
  // =========================================================================
  let audioCtx = null;
  let isPlaying = false;
  let masterGain = null;
  let chimeTimer = null;

  const audioBtn = document.getElementById("audio-toggle");
  const audioIcon = audioBtn ? audioBtn.querySelector(".audio-icon") : null;

  function playSoftChime() {
    if (!audioCtx || !isPlaying) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5]; // Pentatonic
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.2);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start();
    osc.stop(audioCtx.currentTime + 3.3);
  }

  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      if (!isPlaying) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        if (!audioCtx) {
          audioCtx = new AudioContext();
          masterGain = audioCtx.createGain();
          masterGain.gain.value = 0.5;
          masterGain.connect(audioCtx.destination);
        }
        if (audioCtx.state === "suspended") audioCtx.resume();
        isPlaying = true;
        if (audioBtn) audioBtn.innerHTML = '<svg class="audio-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
        audioBtn.title = "Ambient Soundscape (On)";
        playSoftChime();
        chimeTimer = setInterval(playSoftChime, 4200);
      } else {
        isPlaying = false;
        if (audioBtn) audioBtn.innerHTML = '<svg class="audio-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
        audioBtn.title = "Ambient Soundscape (Off)";
        clearInterval(chimeTimer);
      }
    });
  }
})();
