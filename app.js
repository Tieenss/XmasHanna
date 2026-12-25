(function () {
  const Art = window.XmasArt;
  const Config = window.XmasConfig;
  const Audio = window.XmasAudio;

  let cfg = Config.load();
  let currentScene = 'intro';
  let isSharedView = false;
  let sleighAnimId = null;
  let roofAnimId = null;
  let letterHeartInterval = null;
  let typewriterTimer = null;

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const scenes = {
    intro: $('scene-intro'),
    sleigh: $('scene-sleigh'),
    roof: $('scene-roof'),
    chimney: $('scene-chimney'),
    room: $('scene-room'),
    letter: $('scene-letter')
  };
  const hudBadge = $('hud-badge');
  const snowCanvas = $('snow-canvas');
  const curtain = $('transition-curtain');

  // ==================== SNOW BACKGROUND ====================
  const snowCtx = snowCanvas.getContext('2d');
  let snowflakes = [];
  let snowActive = true;

  function initSnow() {
    const w = snowCanvas.clientWidth || 430;
    const h = snowCanvas.clientHeight || 800;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    snowCanvas.width = Math.ceil(w * dpr);
    snowCanvas.height = Math.ceil(h * dpr);
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    snowflakes = Array.from({ length: 58 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.6,
      vx: -0.25 + Math.random() * 0.5,
      vy: 0.45 + Math.random() * 0.9,
      alpha: 0.45 + Math.random() * 0.55,
      isStar: Math.random() < 0.12
    }));
  }

  function loopSnow() {
    if (snowActive) {
      const w = snowCanvas.clientWidth || 430;
      const h = snowCanvas.clientHeight || 800;
      snowCtx.clearRect(0, 0, w + 20, h + 20);
      for (const f of snowflakes) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x < -6) f.x = w + 6;
        if (f.x > w + 6) f.x = -6;

        if (f.isStar) {
          snowCtx.fillStyle = `rgba(255, 240, 170, ${f.alpha})`;
          snowCtx.fillRect(f.x - 1, f.y - 4, 2, 8);
          snowCtx.fillRect(f.x - 4, f.y - 1, 8, 2);
        } else {
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          snowCtx.fillStyle = `rgba(255, 253, 245, ${f.alpha})`;
          snowCtx.fill();
        }
      }
    }
    requestAnimationFrame(loopSnow);
  }

  // ==================== SCENE SWITCHING ====================
  function showScene(name, useCurtain = false) {
    const doSwitch = () => {
      stopLoops();
      currentScene = name;
      Object.entries(scenes).forEach(([k, el]) => {
        el.classList.toggle('active', k === name);
      });

      const outdoor = name === 'intro' || name === 'sleigh' || name === 'roof';
      snowActive = outdoor;
      snowCanvas.classList.toggle('hidden', !outdoor);

      // Show/hide customize button only on intro & letter (and hide on intro when viewing a shared gift link)
      const hideEdit = (name !== 'intro' && name !== 'letter') || (isSharedView && name === 'intro');
      $('btn-customize').classList.toggle('hidden', hideEdit);

      // Subtle replay button at top-left ONLY on the final letter screen
      $('btn-replay-top').classList.toggle('hidden', name !== 'letter');

      if (name === 'intro') {
        hudBadge.classList.add('hidden');
        renderIntro();
      } else if (name === 'sleigh') {
        hudBadge.classList.remove('hidden');
        startSleighGame();
      } else if (name === 'roof') {
        hudBadge.classList.add('hidden');
        startRoofStage();
      } else if (name === 'chimney') {
        hudBadge.classList.remove('hidden');
        startChimneyStage();
      } else if (name === 'room') {
        hudBadge.classList.add('hidden');
        startRoomStage();
      } else if (name === 'letter') {
        hudBadge.classList.add('hidden');
        startLetterStage();
      }
    };

    if (useCurtain) {
      curtain.classList.add('show');
      setTimeout(() => {
        doSwitch();
        setTimeout(() => curtain.classList.remove('show'), 180);
      }, 420);
    } else {
      doSwitch();
    }
  }

  function stopLoops() {
    if (sleighAnimId) {
      cancelAnimationFrame(sleighAnimId);
      sleighAnimId = null;
    }
    if (roofAnimId) {
      cancelAnimationFrame(roofAnimId);
      roofAnimId = null;
    }
    if (letterHeartInterval) {
      clearInterval(letterHeartInterval);
      letterHeartInterval = null;
    }
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
  }

  function updateHud(text) {
    hudBadge.textContent = text;
    hudBadge.classList.remove('pop');
    void hudBadge.offsetWidth;
    hudBadge.classList.add('pop');
  }

  // ==================== STAGE 0: INTRO ====================
  function renderIntro() {
    $('intro-title').innerHTML = escapeHtml(cfg.introTitle).replace(/\n/g, '<br />');
    $('intro-subtitle').textContent = cfg.introSubtitle;
    $('intro-sleigh').innerHTML = Art.sleighSvg();
    $('intro-house-wrap').innerHTML = Art.houseSvg({ showMatArrow: true, showRoofCat: true });
  }

  $('btn-start').addEventListener('click', () => {
    Audio.click();
    showScene('sleigh');
  });

  // ==================== STAGE 1: SLEIGH GAME ====================
  let sleighImg = new Image();
  sleighImg.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Art.sleighSvg());

  let sleighKeys = { up: false, down: false };
  let sleighPointerY = null;

  function startSleighGame() {
    const canvas = $('sleigh-canvas');
    const ctx = canvas.getContext('2d');
    const rect = $('game-shell').getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = rect.width;
    const H = rect.height;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const captionEl = $('sleigh-caption');
    captionEl.textContent = 'Kéo lên xuống để lái, né mấy đám mây cáu nha';
    updateHud('Ảnh 0/8');

    const player = {
      x: 16,
      y: H * 0.42,
      w: 164,
      h: 72,
      vy: 0,
      hurtTimer: 0
    };

    let collected = 0;
    let finishing = false;
    let finishTimer = 0;
    let spawnPhotoTimer = 50;
    let spawnCloudTimer = 75;
    let frame = 0;

    const photos = [];
    const clouds = [];
    const bgClouds = Array.from({ length: 5 }, (_, i) => ({
      x: (W / 4) * i + Math.random() * 60,
      y: 90 + Math.random() * (H - 280),
      scale: 0.7 + Math.random() * 0.5,
      speed: 0.45 + Math.random() * 0.45
    }));
    const particles = [];
    const trail = [];

    // Pointer drag controls
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect();
      sleighPointerY = e.clientY - r.top;
    };
    const onMove = (e) => {
      if (sleighPointerY === null && e.buttons === 0) return;
      const r = canvas.getBoundingClientRect();
      sleighPointerY = e.clientY - r.top;
    };
    const onUp = () => {
      sleighPointerY = null;
    };

    canvas.onpointerdown = onDown;
    canvas.onpointermove = onMove;
    window.addEventListener('pointerup', onUp);

    function setProgressCaption(n) {
      if (n >= 8) captionEl.textContent = 'Đủ rồi! Giờ xuống mái nhà thôi';
      else if (n === 7) captionEl.textContent = 'Một tấm nữa thôi!';
      else if (n >= 4) captionEl.textContent = 'Nửa đường rồi, giỏi ghê';
      else if (n >= 1) captionEl.textContent = 'Đúng rồi đó, nhặt đủ 8 tấm nha';
      else captionEl.textContent = 'Kéo lên xuống để lái, né mấy đám mây cáu nha';
    }

    function spawnHeartBurst(x, y, color = '#e56b6f') {
      for (let i = 0; i < 7; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 3.2,
          vy: -1.5 - Math.random() * 2.2,
          life: 36 + Math.random() * 14,
          color,
          size: 7 + Math.random() * 6
        });
      }
    }

    function drawPolaroidItem(p) {
      ctx.save();
      ctx.translate(p.x, p.y + Math.sin(frame * 0.08 + p.phase) * 5);
      ctx.rotate(Math.sin(frame * 0.05 + p.phase) * 0.09);

      // Glow
      ctx.fillStyle = 'rgba(255, 245, 200, 0.25)';
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();

      // Card
      ctx.fillStyle = '#fbf7ee';
      ctx.strokeStyle = '#3b2e2a';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -18, -21, 36, 42, 5);
      ctx.fill();
      ctx.stroke();

      // Inner picture box
      ctx.fillStyle = p.tint;
      ctx.fillRect(-13, -15, 26, 23);
      ctx.strokeRect(-13, -15, 26, 23);

      // Cute heart inside
      ctx.fillStyle = '#e56b6f';
      drawHeart(ctx, 0, -5, 6);
      ctx.restore();
    }

    function drawGrumpyCloud(c) {
      ctx.save();
      ctx.translate(c.x, c.y);
      // Cloud puff
      ctx.fillStyle = '#a4b2be';
      ctx.strokeStyle = '#3b2e2a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-20, 6, 16, Math.PI * 0.5, Math.PI * 1.5);
      ctx.arc(-4, -8, 19, Math.PI, Math.PI * 2);
      ctx.arc(18, 2, 16, Math.PI * 1.3, Math.PI * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Grumpy brows
      ctx.beginPath();
      ctx.moveTo(-12, -2);
      ctx.lineTo(-4, 2);
      ctx.moveTo(12, -2);
      ctx.lineTo(4, 2);
      ctx.stroke();

      // Eyes
      ctx.fillStyle = '#3b2e2a';
      ctx.beginPath();
      ctx.arc(-7, 5, 2.1, 0, Math.PI * 2);
      ctx.arc(7, 5, 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Blush
      ctx.fillStyle = '#e59a9a';
      ctx.beginPath();
      ctx.ellipse(-14, 9, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.ellipse(14, 9, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Frown
      ctx.beginPath();
      ctx.arc(0, 14, 4.5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();
    }

    function tick() {
      if (currentScene !== 'sleigh') {
        window.removeEventListener('pointerup', onUp);
        return;
      }
      frame++;
      ctx.clearRect(0, 0, W, H);

      // Soft decorative background clouds
      for (const bc of bgClouds) {
        bc.x -= bc.speed;
        if (bc.x < -90) {
          bc.x = W + 80;
          bc.y = 85 + Math.random() * (H - 270);
        }
        ctx.save();
        ctx.translate(bc.x, bc.y);
        ctx.scale(bc.scale, bc.scale);
        ctx.fillStyle = 'rgba(130, 166, 194, 0.35)';
        ctx.beginPath();
        ctx.arc(-18, 6, 18, 0, Math.PI * 2);
        ctx.arc(2, -4, 22, 0, Math.PI * 2);
        ctx.arc(22, 6, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Player movement
      const minY = 66;
      const maxY = H - 225;
      if (!finishing) {
        if (sleighPointerY !== null) {
          const target = Math.max(minY, Math.min(maxY, sleighPointerY - player.h / 2));
          player.y += (target - player.y) * 0.2;
        } else {
          if (sleighKeys.up) player.y -= 5.4;
          if (sleighKeys.down) player.y += 5.4;
          player.y = Math.max(minY, Math.min(maxY, player.y));
        }
      } else {
        finishTimer++;
        player.y -= 1.2;
        player.x += 2.2;
        if (finishTimer > 62) {
          window.removeEventListener('pointerup', onUp);
          showScene('roof');
          return;
        }
      }

      if (player.hurtTimer > 0) player.hurtTimer--;

      // Spawn photos & clouds
      if (!finishing) {
        spawnPhotoTimer--;
        if (spawnPhotoTimer <= 0 && photos.length < 3) {
          const tints = ['#fde8d8', '#e5f2e8', '#e3eff8', '#fce4ec'];
          photos.push({
            x: W + 30,
            y: minY + 30 + Math.random() * (maxY - minY - 40),
            speed: 2.55 + Math.random() * 0.65,
            phase: Math.random() * Math.PI * 2,
            tint: tints[Math.floor(Math.random() * tints.length)]
          });
          spawnPhotoTimer = 78 + Math.floor(Math.random() * 28);
        }

        spawnCloudTimer--;
        if (spawnCloudTimer <= 0 && clouds.length < 3) {
          clouds.push({
            x: W + 45,
            y: minY + 35 + Math.random() * (maxY - minY - 40),
            speed: 2.2 + Math.random() * 0.9,
            hit: false
          });
          spawnCloudTimer = 85 + Math.floor(Math.random() * 45);
        }
      }

      // Update & draw photos
      const hitCx = player.x + player.w * 0.65;
      const hitCy = player.y + player.h * 0.52;

      for (let i = photos.length - 1; i >= 0; i--) {
        const p = photos[i];
        p.x -= p.speed;
        drawPolaroidItem(p);

        const dx = p.x - hitCx;
        const dy = p.y - hitCy;
        if (!finishing && Math.hypot(dx, dy) < 58) {
          photos.splice(i, 1);
          collected++;
          Audio.pickup();
          spawnHeartBurst(p.x, p.y, '#e56b6f');
          updateHud(`Ảnh ${collected}/8`);
          setProgressCaption(collected);
          if (collected >= 8) {
            finishing = true;
            Audio.land();
          }
          continue;
        }
        if (p.x < -40) photos.splice(i, 1);
      }

      // Update & draw grumpy clouds
      for (let i = clouds.length - 1; i >= 0; i--) {
        const c = clouds[i];
        c.x -= c.speed;
        drawGrumpyCloud(c);

        const dx = c.x - (player.x + player.w * 0.55);
        const dy = c.y - hitCy;
        if (!finishing && !c.hit && player.hurtTimer === 0 && Math.hypot(dx, dy) < 46) {
          c.hit = true;
          player.hurtTimer = 42;
          Audio.bump();
          if (collected > 0) {
            collected--;
            updateHud(`Ảnh ${collected}/8`);
            // Floating "-1" + tumbling lost Polaroid effect
            particles.push({
              x: player.x + player.w * 0.52,
              y: player.y + 8,
              vx: -1.1,
              vy: -1.8,
              life: 46,
              isLostText: true
            });
            captionEl.textContent = 'Á! Đụng mây cáu bị rơi mất 1 tấm rồi!';
          } else {
            captionEl.textContent = 'Á! Đụng mây cáu rồi, né né ra nha';
          }
          setTimeout(() => {
            if (currentScene === 'sleigh' && !finishing) setProgressCaption(collected);
          }, 1350);
        }
        if (c.x < -60) clouds.splice(i, 1);
      }

      // Draw sleigh sparkling snow-dust trail
      if (frame % 3 === 0) {
        trail.push({
          x: player.x + 12,
          y: player.y + player.h * 0.72 + (Math.random() - 0.5) * 14,
          life: 24,
          r: 1.8 + Math.random() * 2.2,
          gold: Math.random() < 0.4
        });
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const t = trail[i];
        t.x -= 2.3;
        t.life--;
        ctx.save();
        ctx.globalAlpha = Math.max(0, t.life / 24) * 0.85;
        ctx.fillStyle = t.gold ? '#fce494' : '#fffdf7';
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (t.life <= 0) trail.splice(i, 1);
      }

      // Draw Santa Sleigh
      ctx.save();
      const bob = Math.sin(frame * 0.14) * 3;
      const shakeX = player.hurtTimer > 0 ? Math.sin(frame * 1.4) * 5 : 0;
      if (player.hurtTimer > 0 && Math.floor(player.hurtTimer / 4) % 2 === 0) {
        ctx.globalAlpha = 0.65;
      }
      if (sleighImg.complete) {
        ctx.drawImage(sleighImg, player.x + shakeX, player.y + bob, player.w, player.h);
      }
      ctx.restore();

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.life--;
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / 45);
        if (pt.isLostText) {
          ctx.font = '700 20px Mali, sans-serif';
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#3b2e2a';
          ctx.strokeText('-1 ảnh', pt.x, pt.y);
          ctx.fillStyle = '#ff9a9a';
          ctx.fillText('-1 ảnh', pt.x, pt.y);
        } else {
          ctx.fillStyle = pt.color;
          drawHeart(ctx, pt.x, pt.y, pt.size * 0.5);
        }
        ctx.restore();
        if (pt.life <= 0) particles.splice(i, 1);
      }

      sleighAnimId = requestAnimationFrame(tick);
    }

    sleighAnimId = requestAnimationFrame(tick);
  }

  // Hold button helper for Up/Down/Left/Right
  function bindHoldButton(btnId, onChange) {
    const btn = $(btnId);
    const down = (e) => {
      e.preventDefault();
      btn.classList.add('pressed');
      onChange(true);
    };
    const up = () => {
      btn.classList.remove('pressed');
      onChange(false);
    };
    btn.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  let roofKeys = { left: false, right: false };
  bindHoldButton('btn-up', (v) => (sleighKeys.up = v));
  bindHoldButton('btn-down', (v) => (sleighKeys.down = v));
  bindHoldButton('btn-left', (v) => (roofKeys.left = v));
  bindHoldButton('btn-right', (v) => (roofKeys.right = v));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') sleighKeys.up = true;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') sleighKeys.down = true;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') roofKeys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') roofKeys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') sleighKeys.up = false;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') sleighKeys.down = false;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') roofKeys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') roofKeys.right = false;
  });

  // ==================== STAGE 2 & 3: PARACHUTE + CAT + CHIMNEY ====================
  function startRoofStage() {
    $('roof-moon').innerHTML = Art.moonSvg();
    $('roof-house-wrap').innerHTML = Art.houseSvg({ showMatArrow: true, showRoofCat: false });
    $('roof-sleigh-pass').innerHTML = Art.sleighSvg();
    $('roof-parachute').innerHTML = Art.parachuteSantaSvg();
    $('roof-santa').innerHTML = Art.santaWalkSvg(false);
    $('cat-sprite').innerHTML = Art.catSvg(false);

    const captionEl = $('roof-caption');
    const controlsEl = $('roof-controls');
    const sleighPass = $('roof-sleigh-pass');
    const parachuteEl = $('roof-parachute');
    const santaEl = $('roof-santa');
    const catHotspot = $('cat-hotspot');
    const catHearts = $('cat-hearts');

    sleighPass.classList.remove('hidden');
    sleighPass.style.opacity = '1';
    sleighPass.style.transform = 'translateX(-10px)';
    parachuteEl.classList.add('hidden');
    santaEl.classList.add('hidden');
    catHotspot.classList.remove('hidden');
    controlsEl.classList.remove('hidden');
    captionEl.textContent = 'Đủ rồi! Giờ xuống mái nhà thôi';

    // Compute exact roof coordinates based on rendered house SVG
    const shellRect = $('game-shell').getBoundingClientRect();
    const houseSvgEl = $('roof-house-wrap').querySelector('svg');
    const houseRect = houseSvgEl.getBoundingClientRect();
    const roofTopY = houseRect.top - shellRect.top + houseRect.height * 0.21;
    const matCenterX = houseRect.left - shellRect.left + houseRect.width * (142 / 430);
    const catX = houseRect.left - shellRect.left + houseRect.width * (238 / 430);
    const chimneyX = houseRect.left - shellRect.left + houseRect.width * (308 / 430);

    // Position sleeping cat right on the roof ridge
    catHotspot.style.left = `${catX}px`;
    catHotspot.style.top = `${roofTopY + 12}px`;

    let phase = 'intro_pass'; // intro_pass -> parachute -> walk_to_cat -> pet_cat -> walk_to_chimney -> jump_in
    let px = shellRect.width * 0.56;
    let py = 110;
    let santaX = matCenterX;
    let petProgress = 0;
    let lastPetTime = 0;
    let dragX = null;

    // Allow horizontal dragging on scene-roof
    const roofScene = scenes.roof;
    roofScene.onpointerdown = (e) => {
      if (e.target.closest('button') || e.target.closest('#cat-hotspot')) return;
      dragX = e.clientX;
    };
    roofScene.onpointermove = (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      if (phase === 'parachute') {
        px = Math.max(55, Math.min(shellRect.width - 55, px + dx * 1.15));
      } else if (phase === 'walk_to_cat' || phase === 'walk_to_chimney') {
        santaX += dx * 0.9;
      }
    };
    roofScene.onpointerup = () => (dragX = null);

    // Petting interaction on cat
    function handlePet() {
      if (phase !== 'pet_cat') return;
      const now = Date.now();
      if (now - lastPetTime < 150) return;
      lastPetTime = now;

      petProgress++;
      Audio.pet();
      catHotspot.classList.add('petting');
      setTimeout(() => catHotspot.classList.remove('petting'), 140);

      const h = document.createElement('span');
      h.className = 'float-heart';
      h.innerHTML = Art.iconHeartSvg(petProgress % 2 === 0 ? '#e56b6f' : '#f3a6b8', 18);
      h.style.left = `${30 + Math.random() * 40}%`;
      h.style.top = '18%';
      catHearts.appendChild(h);
      setTimeout(() => h.remove(), 1100);

      if (petProgress === 3) {
        captionEl.textContent = 'Sắp dậy rồi';
      } else if (petProgress >= 6) {
        phase = 'cat_waking';
        Audio.meow();
        $('cat-sprite').innerHTML = Art.catSvg(true);
        captionEl.textContent = 'Mèo dậy rồi, đòi đi theo luôn nè!';
        setTimeout(() => {
          if (currentScene !== 'roof') return;
          catHotspot.classList.add('hidden');
          santaEl.innerHTML = Art.santaWalkSvg(true);
          controlsEl.classList.remove('hidden');
          captionEl.textContent = 'Đi tới ống khói nào';
          phase = 'walk_to_chimney';
        }, 1050);
      }
    }

    catHotspot.onclick = handlePet;
    catHotspot.onpointermove = (e) => {
      if (e.buttons > 0 || e.pointerType === 'touch') handlePet();
    };

    // Start parachute drop after brief sleigh flyover
    setTimeout(() => {
      if (currentScene !== 'roof') return;
      sleighPass.style.transform = 'translateX(260px)';
      sleighPass.style.opacity = '0';
      setTimeout(() => {
        if (currentScene !== 'roof') return;
        sleighPass.classList.add('hidden');
        parachuteEl.classList.remove('hidden');
        captionEl.textContent = 'Lái dù trái phải, đáp trúng tấm thảm nha';
        phase = 'parachute';
      }, 500);
    }, 900);

    let sway = 0;
    function tickRoof() {
      if (currentScene !== 'roof') return;
      sway += 0.036;

      if (phase === 'parachute') {
        let steerTilt = 0;
        if (roofKeys.left) {
          px -= 2.9;
          steerTilt = -8;
        }
        if (roofKeys.right) {
          px += 2.9;
          steerTilt = 8;
        }
        // Gentle winter breeze drift + slow floaty descent
        px += Math.sin(sway) * 0.42;
        px = Math.max(55, Math.min(shellRect.width - 55, px));
        py += 0.78 + Math.cos(sway * 2) * 0.14;

        const swingAngle = Math.sin(sway) * 14 + steerTilt;
        const squash = Math.sin(sway * 2) * 0.025;
        parachuteEl.style.left = `${px}px`;
        parachuteEl.style.top = `${py}px`;
        parachuteEl.style.transform = `translate(-50%, -50%) rotate(${swingAngle.toFixed(2)}deg) scale(${(1 + squash).toFixed(3)}, ${(1 - squash).toFixed(3)})`;

        if (py >= roofTopY - 26) {
          if (Math.abs(px - matCenterX) <= 68) {
            // Landed on mat!
            Audio.land();
            parachuteEl.classList.add('hidden');
            santaEl.classList.remove('hidden');
            santaX = matCenterX;
            santaEl.style.left = `${santaX}px`;
            santaEl.style.top = `${roofTopY - 4}px`;
            captionEl.textContent = 'Đáp chuẩn quá! Đi tới ống khói nào';
            phase = 'walk_to_cat';
          } else {
            // Gently retry drop
            Audio.bump();
            captionEl.textContent = 'Hơi lệch tấm thảm rồi, thử đáp lại nha!';
            py = 95;
            px = shellRect.width * 0.52;
          }
        }
      } else if (phase === 'walk_to_cat') {
        if (roofKeys.left) santaX -= 2.8;
        if (roofKeys.right) santaX += 2.8;
        santaX = Math.max(matCenterX - 24, Math.min(catX - 42, santaX));
        santaEl.style.left = `${santaX}px`;
        santaEl.style.top = `${roofTopY - 4}px`;

        if (santaX >= catX - 46) {
          phase = 'pet_cat';
          controlsEl.classList.add('hidden');
          captionEl.textContent = 'Mèo ngủ chắn đường rồi, vuốt nó dậy đi em';
        }
      } else if (phase === 'walk_to_chimney') {
        if (roofKeys.left) santaX -= 3;
        if (roofKeys.right) santaX += 3;
        santaX = Math.max(matCenterX - 20, Math.min(chimneyX, santaX));
        santaEl.style.left = `${santaX}px`;
        santaEl.style.top = `${roofTopY - 4}px`;

        if (santaX >= chimneyX - 18) {
          phase = 'jump_in';
          controlsEl.classList.add('hidden');
          Audio.land();
          // Hop up and drop into chimney
          santaEl.style.transition = 'all 0.45s cubic-bezier(0.22, 1.2, 0.36, 1)';
          santaEl.style.left = `${chimneyX}px`;
          santaEl.style.top = `${roofTopY - 58}px`;
          setTimeout(() => {
            santaEl.style.transition = 'all 0.42s ease-in';
            santaEl.style.top = `${roofTopY + 12}px`;
            santaEl.style.opacity = '0';
            setTimeout(() => {
              santaEl.style.transition = '';
              santaEl.style.opacity = '1';
              showScene('chimney', true);
            }, 380);
          }, 420);
        }
      }

      roofAnimId = requestAnimationFrame(tickRoof);
    }

    roofAnimId = requestAnimationFrame(tickRoof);
  }

  // ==================== STAGE 4: CHIMNEY SCRATCH-OFF GALLERY ====================
  function startChimneyStage() {
    const scrollEl = $('chimney-scroll');
    const galleryEl = $('chimney-gallery');
    const ropeSanta = $('rope-santa');
    const btnDescend = $('btn-descend');

    $('chimney-top-santa').innerHTML = Art.santaWalkSvg(true);
    ropeSanta.innerHTML = Art.santaWalkSvg(true);
    ropeSanta.className = 'rope-santa side-right';
    galleryEl.innerHTML = '';
    scrollEl.scrollTop = 0;

    let wipedCount = 0;
    const total = cfg.photos.length;
    const wipedFlags = new Array(total).fill(false);
    updateHud(`Đã lau 0/${total}`);

    btnDescend.className = 'btn-secondary';
    btnDescend.textContent = 'Tụt xuống tiếp';

    const tapes = ['tape-yellow', 'tape-pink', 'tape-mint', 'tape-blue'];
    const cardEls = [];

    cfg.photos.forEach((photo, idx) => {
      const slot = document.createElement('div');
      slot.className = 'polaroid-slot';

      const card = document.createElement('div');
      card.className = `polaroid-card ${idx % 2 === 0 ? 'tilt-left' : 'tilt-right'}`;
      card.dataset.idx = idx;

      const tape = document.createElement('div');
      tape.className = `washi-tape ${tapes[idx % tapes.length]}`;

      const frame = document.createElement('div');
      frame.className = 'polaroid-frame';

      const img = document.createElement('img');
      img.className = 'polaroid-img';
      img.src = photo.image;
      img.alt = `Ảnh kỷ niệm ${idx + 1}`;

      const sootCanvas = document.createElement('canvas');
      sootCanvas.className = 'soot-canvas';

      const caption = document.createElement('div');
      caption.className = 'polaroid-caption';
      caption.textContent = 'chùi chùi đi em...';

      frame.appendChild(img);
      frame.appendChild(sootCanvas);
      card.appendChild(tape);
      card.appendChild(frame);
      card.appendChild(caption);
      slot.appendChild(card);

      // Decorative clothesline with sagging curved rope & 2 separate gently-swaying mini polaroids
      if (idx < total - 1) {
        const line = document.createElement('div');
        line.className = 'clothesline';
        const hanging =
          Array.isArray(cfg.hangingPhotos) && cfg.hangingPhotos.length >= 14
            ? cfg.hangingPhotos
            : Config.getDefaultConfig().hangingPhotos;
        const m1 = hanging[idx * 2] || Art.samplePhotoDataUrl((idx * 2 + 3) % 8);
        const m2 = hanging[idx * 2 + 1] || Art.samplePhotoDataUrl((idx * 2 + 4) % 8);
        const dur1 = (3.4 + (idx % 3) * 0.45).toFixed(2);
        const dur2 = (3.9 + ((idx + 1) % 3) * 0.42).toFixed(2);
        const del1 = (-0.5 * idx).toFixed(2);
        const del2 = (-1.1 - 0.4 * idx).toFixed(2);
        line.innerHTML = `
          ${Art.clotheslineSvg()}
          <div class="mini-polaroid sway-a" style="--sway-dur:${dur1}s;--sway-delay:${del1}s;"><img src="${m1}" alt="" /></div>
          <div class="mini-polaroid sway-b" style="--sway-dur:${dur2}s;--sway-delay:${del2}s;"><img src="${m2}" alt="" /></div>
        `;
        slot.appendChild(line);
      }

      galleryEl.appendChild(slot);
      cardEls.push(card);

      // Initialize soot scratch canvas
      setupSootCanvas(sootCanvas, idx, () => {
        if (wipedFlags[idx]) return;
        wipedFlags[idx] = true;
        wipedCount++;
        sootCanvas.classList.add('cleared');
        caption.textContent = photo.caption;
        caption.classList.add('revealed');
        Audio.sparkle();
        spawnCardSparkles(frame);
        updateHud(`Đã lau ${wipedCount}/${total}`);

        if (wipedCount >= total) {
          btnDescend.className = 'btn-primary';
          btnDescend.textContent = 'Xuống phòng khách thôi!';
        }
      });
    });

    // Update rope Santa side as user scrolls
    let activeCardIdx = 0;
    scrollEl.onscroll = () => {
      const mid = scrollEl.scrollTop + scrollEl.clientHeight * 0.42;
      cardEls.forEach((c, i) => {
        if (c.offsetTop <= mid) activeCardIdx = i;
      });
      // Keep Santa on opposite side of the tilted polaroid
      if (activeCardIdx % 2 === 0) {
        ropeSanta.className = 'rope-santa side-right';
      } else {
        ropeSanta.className = 'rope-santa side-left';
      }
    };

    // Descend button scrolls to next polaroid or enters Living Room
    btnDescend.onclick = () => {
      Audio.click();
      if (wipedCount >= total) {
        showScene('room', true);
        return;
      }
      const nextIdx = Math.min(total - 1, activeCardIdx + 1);
      const isAtBottom =
        scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 40;
      if (isAtBottom) {
        // Check if any photo is still unwiped; if user clicks again at bottom, let them proceed or jump to unwiped
        const firstUnwiped = wipedFlags.findIndex((w) => !w);
        if (firstUnwiped !== -1 && btnDescend.dataset.warned !== '1') {
          btnDescend.dataset.warned = '1';
          cardEls[firstUnwiped].scrollIntoView({ behavior: 'smooth', block: 'center' });
          btnDescend.textContent = `Còn ${total - wipedCount} tấm chưa lau (bấm nữa để đi tiếp)`;
        } else {
          showScene('room', true);
        }
      } else {
        cardEls[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        activeCardIdx = nextIdx;
      }
    };
  }

  function setupSootCanvas(canvas, idx, onCleared) {
    const W = 240;
    const H = 250;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Base dark soot layer
    ctx.fillStyle = '#5a4c49';
    ctx.fillRect(0, 0, W, H);

    // Organic smoky soot smudges
    for (let i = 0; i < 38; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(46, 37, 35, 0.42)' : 'rgba(108, 94, 89, 0.35)';
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * W,
        Math.random() * H,
        16 + Math.random() * 28,
        10 + Math.random() * 22,
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Cute finger-drawn doodle in the soot (alternating smiley / heart)
    ctx.strokeStyle = 'rgba(218, 206, 198, 0.55)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    if (idx % 2 === 0) {
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(218, 206, 198, 0.6)';
      ctx.beginPath();
      ctx.arc(W / 2 - 11, H / 2 - 7, 3.5, 0, Math.PI * 2);
      ctx.arc(W / 2 + 11, H / 2 - 7, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(W / 2, H / 2 + 3, 14, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      const cx = W / 2;
      const cy = H / 2 - 6;
      ctx.moveTo(cx, cy + 28);
      ctx.bezierCurveTo(cx - 42, cy + 2, cx - 34, cy - 30, cx, cy - 10);
      ctx.bezierCurveTo(cx + 34, cy - 30, cx + 42, cy + 2, cx, cy + 28);
      ctx.stroke();
    }

    let drawing = false;
    let strokeCount = 0;
    let cleared = false;

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * W,
        y: ((e.clientY - r.top) / r.height) * H
      };
    }

    function scratchAt(x, y) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 26, 0, Math.PI * 2);
      ctx.fill();
      Audio.scratch();
      strokeCount++;
      if (strokeCount % 4 === 0 && canvas.parentElement) {
        const puff = document.createElement('span');
        puff.className = 'soot-puff';
        puff.style.left = `${(x / W) * 100}%`;
        puff.style.top = `${(y / H) * 100}%`;
        canvas.parentElement.appendChild(puff);
        setTimeout(() => puff.remove(), 650);
      }
      if (strokeCount % 6 === 0) checkProgress();
    }

    function checkProgress() {
      if (cleared) return;
      const data = ctx.getImageData(0, 0, W, H).data;
      let transparent = 0;
      const step = 16; // sample every 4th pixel for speed
      let totalSamples = 0;
      for (let i = 3; i < data.length; i += step) {
        totalSamples++;
        if (data[i] < 40) transparent++;
      }
      if (transparent / totalSamples >= 0.45) {
        cleared = true;
        onCleared();
      }
    }

    canvas.addEventListener('pointerdown', (e) => {
      if (cleared) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      const p = getPos(e);
      scratchAt(p.x, p.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || cleared) return;
      e.preventDefault();
      const p = getPos(e);
      scratchAt(p.x, p.y);
    });
    canvas.addEventListener('pointerup', () => {
      drawing = false;
      checkProgress();
    });
    canvas.addEventListener('pointercancel', () => {
      drawing = false;
    });
  }

  // ==================== STAGE 5: LIVING ROOM TREE & GIFT ====================
  function startRoomStage() {
    $('room-bg-svg').innerHTML = Art.roomBgSvg();
    $('room-santa').innerHTML = Art.santaWalkSvg(true);
    $('room-tree-wrap').innerHTML = Art.treeSvg();
    const giftWrap = $('gift-box-wrap');
    giftWrap.innerHTML = Art.giftBoxSvg();
    giftWrap.classList.add('hidden');
    $('room-hearts').innerHTML = '';

    const captionEl = $('room-caption');
    captionEl.textContent = 'Cây thông chưa sáng, chạm vào mấy quả châu đi em';

    const ornamentEls = $('room-tree-wrap').querySelectorAll('.ornament-hit');
    const starEl = $('tree-star');
    let litCount = 0;
    const totalOrnaments = ornamentEls.length;
    let giftTaps = 0;

    ornamentEls.forEach((el) => {
      el.addEventListener('click', () => {
        if (el.classList.contains('lit')) return;
        el.classList.add('lit');
        const circle = el.querySelector('circle');
        circle.setAttribute('fill', el.dataset.color);
        Audio.ornament(litCount);
        litCount++;

        const remaining = totalOrnaments - litCount;
        if (remaining > 0) {
          captionEl.textContent = `Còn ${remaining} quả nữa thôi`;
        } else {
          // All ornaments lit!
          starEl.setAttribute('fill', '#fce494');
          starEl.classList.add('lit');
          Audio.sparkle();
          captionEl.textContent = 'Sáng rồi! Có quà rơi xuống kìa, chạm vào mở đi em';
          setTimeout(() => {
            if (currentScene === 'room') {
              giftWrap.classList.remove('hidden');
            }
          }, 350);
        }
      });
    });

    giftWrap.onclick = () => {
      giftTaps++;
      Audio.giftShake();
      giftWrap.classList.remove('shake');
      void giftWrap.offsetWidth;
      giftWrap.classList.add('shake');
      spawnRoomHearts(6);

      if (giftTaps === 2 || giftTaps === 3) {
        captionEl.textContent = 'Sắp bung rồi!';
      } else if (giftTaps >= 4) {
        Audio.celebrate();
        spawnRoomHearts(18);
        setTimeout(() => {
          showScene('letter');
        }, 500);
      }
    };
  }

  function spawnCardSparkles(container) {
    const colors = ['#fce494', '#f3a6b8', '#fffaf0', '#92d1b3'];
    for (let i = 0; i < 6; i++) {
      const sp = document.createElement('span');
      sp.className = 'float-heart';
      sp.innerHTML = Art.iconSparkleSvg(colors[i % colors.length], 16 + Math.random() * 8);
      sp.style.left = `${15 + Math.random() * 70}%`;
      sp.style.top = `${20 + Math.random() * 60}%`;
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 1100);
    }
  }

  function spawnRoomHearts(count) {
    const wrap = $('room-hearts');
    const colors = ['#e56b6f', '#f3a6b8', '#fce494', '#fffaf0'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'float-heart';
      const size = 16 + Math.random() * 12;
      el.innerHTML =
        i % 4 === 3
          ? Art.iconSparkleSvg('#fce494', size)
          : Art.iconHeartSvg(colors[i % colors.length], size);
      el.style.left = `${22 + Math.random() * 56}%`;
      el.style.top = `${52 + Math.random() * 26}%`;
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    }
  }

  // ==================== STAGE 6: LOVE LETTER ====================
  function updateLetterScrollbar() {
    const area = $('letter-scroll-area');
    const bar = $('letter-scrollbar');
    const thumb = $('letter-scrollbar-thumb');
    const hint = $('letter-scroll-hint');
    if (!area || !bar || !thumb) return;

    const overflow = area.scrollHeight - area.clientHeight;
    if (overflow <= 6) {
      bar.classList.add('hidden');
      hint.classList.add('hidden');
      return;
    }

    bar.classList.remove('hidden');
    const ratio = area.clientHeight / area.scrollHeight;
    const thumbPct = Math.max(18, Math.min(85, ratio * 100));
    const scrollPct = area.scrollTop / overflow;
    const topPct = scrollPct * (100 - thumbPct);

    thumb.style.height = `${thumbPct.toFixed(1)}%`;
    thumb.style.top = `${topPct.toFixed(1)}%`;

    // Show subtle "Vuốt xuống đọc tiếp" hint while user hasn't reached bottom
    hint.classList.toggle('hidden', area.scrollTop >= overflow - 14);
  }

  function startLetterStage() {
    $('letter-buddies').innerHTML = Art.letterBuddiesSvg();
    $('letter-title').textContent = cfg.letterTitle;

    const bodyEl = $('letter-body');
    const signEl = $('letter-signature');
    const scrollArea = $('letter-scroll-area');

    bodyEl.textContent = '';
    signEl.textContent = '';
    scrollArea.scrollTop = 0;

    const stampBtn = $('letter-stamp-btn');
    const stampImg = $('letter-stamp-img');
    const headerRow = stampBtn.closest('.letter-header-row');
    if (cfg.letterStamp) {
      stampImg.src = cfg.letterStamp;
      stampBtn.classList.remove('hidden');
      headerRow.classList.remove('no-stamp');
    } else {
      stampBtn.classList.add('hidden');
      headerRow.classList.add('no-stamp');
    }

    // Typewriter animation for letter body & signature
    const fullBody = cfg.letterBody || '';
    const fullSign = cfg.letterSignature || '';
    let charIdx = 0;
    let typingSign = false;
    let signIdx = 0;
    let userScrolledManually = false;
    let typingDone = false;

    const caret = document.createElement('span');
    caret.className = 'typing-caret';

    const finishTypingImmediately = () => {
      if (typingDone) return;
      typingDone = true;
      if (typewriterTimer) {
        clearTimeout(typewriterTimer);
        typewriterTimer = null;
      }
      caret.remove();
      bodyEl.textContent = fullBody;
      signEl.textContent = fullSign;
      requestAnimationFrame(updateLetterScrollbar);
    };

    // Tap letter area while typing to reveal full text immediately
    scrollArea.onclick = () => {
      if (!typingDone) finishTypingImmediately();
    };
    scrollArea.onscroll = () => {
      updateLetterScrollbar();
      const distFromBottom = scrollArea.scrollHeight - scrollArea.clientHeight - scrollArea.scrollTop;
      if (!typingDone && distFromBottom > 36) userScrolledManually = true;
    };

    function stepTypewriter() {
      if (currentScene !== 'letter' || typingDone) return;

      if (!typingSign) {
        if (charIdx < fullBody.length) {
          charIdx++;
          bodyEl.textContent = fullBody.slice(0, charIdx);
          bodyEl.appendChild(caret);
          const ch = fullBody[charIdx - 1];
          const delay = ch === '\n' ? 170 : ch === '.' || ch === '!' || ch === '?' ? 140 : ch === ',' ? 80 : 30;
          if (!userScrolledManually) {
            scrollArea.scrollTop = scrollArea.scrollHeight;
          }
          updateLetterScrollbar();
          typewriterTimer = setTimeout(stepTypewriter, delay);
          return;
        }
        typingSign = true;
        typewriterTimer = setTimeout(stepTypewriter, 220);
        return;
      }

      if (signIdx < fullSign.length) {
        signIdx++;
        signEl.textContent = fullSign.slice(0, signIdx);
        signEl.appendChild(caret);
        if (!userScrolledManually) {
          scrollArea.scrollTop = scrollArea.scrollHeight;
        }
        updateLetterScrollbar();
        typewriterTimer = setTimeout(stepTypewriter, 36);
      } else {
        typingDone = true;
        caret.remove();
        updateLetterScrollbar();
      }
    }

    updateLetterScrollbar();
    typewriterTimer = setTimeout(stepTypewriter, 360);

    const heartsWrap = $('letter-hearts');
    heartsWrap.innerHTML = '';

    const colors = ['#e56b6f', '#f3a6b8', '#fce494', '#fffaf0'];
    const spawnOne = () => {
      const el = document.createElement('span');
      el.className = 'float-heart';
      const size = 14 + Math.random() * 10;
      el.innerHTML = Art.iconHeartSvg(colors[Math.floor(Math.random() * colors.length)], size);
      el.style.left = `${8 + Math.random() * 84}%`;
      el.style.top = `${25 + Math.random() * 65}%`;
      heartsWrap.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    };
    for (let i = 0; i < 8; i++) setTimeout(spawnOne, i * 110);
    letterHeartInterval = setInterval(spawnOne, 420);
  }

  // Subtle top-left replay button with confirmation modal
  const replayModal = $('replay-modal');
  $('btn-replay-top').addEventListener('click', () => {
    Audio.click();
    replayModal.classList.remove('hidden');
  });
  $('btn-cancel-replay').addEventListener('click', () => {
    Audio.click();
    replayModal.classList.add('hidden');
  });
  $('btn-confirm-replay').addEventListener('click', () => {
    Audio.click();
    replayModal.classList.add('hidden');
    showScene('intro', true);
  });
  replayModal.addEventListener('click', (e) => {
    if (e.target === replayModal) replayModal.classList.add('hidden');
  });

  // Stamp photo lightbox
  const stampLightbox = $('stamp-lightbox');
  $('letter-stamp-btn').addEventListener('click', () => {
    if (!cfg.letterStamp) return;
    Audio.sparkle();
    $('lightbox-img').src = cfg.letterStamp;
    stampLightbox.classList.remove('hidden');
  });
  $('btn-close-lightbox').addEventListener('click', () => {
    Audio.click();
    stampLightbox.classList.add('hidden');
  });
  stampLightbox.addEventListener('click', (e) => {
    if (e.target === stampLightbox) stampLightbox.classList.add('hidden');
  });

  // ==================== SOUND TOGGLE & HAND-DRAWN UI ICONS ====================
  function renderStaticIcons() {
    $('btn-sound').innerHTML = Audio.isMuted() ? Art.iconSoundOff() : Art.iconSoundOn();
    $('btn-customize').innerHTML = Art.iconPencil();
    $('btn-replay-top').innerHTML = Art.iconReplaySvg();
    $('btn-edit-end').innerHTML = `${Art.iconPencil()}<span>Tạo / Sửa quà</span>`;
    $('lightbox-cap').innerHTML = `<span>Gửi riêng cho em</span> ${Art.iconHeartSvg('#e56b6f', 16)}`;
  }

  $('btn-sound').addEventListener('click', () => {
    const muted = Audio.toggleMute();
    $('btn-sound').innerHTML = muted ? Art.iconSoundOff() : Art.iconSoundOn();
    if (!muted) Audio.click();
  });

  // ==================== CUSTOMIZE MODAL ====================
  const modal = $('custom-modal');
  let draftCfg = null;
  let activePasteTarget = { type: 'photo', idx: 0 }; // { type: 'photo', idx } | { type: 'stamp' }

  function setActivePasteTarget(target) {
    activePasteTarget = target;
    document.querySelectorAll('.photo-editor-item').forEach((el, i) => {
      el.classList.toggle('paste-target', target.type === 'photo' && target.idx === i);
    });
    document.querySelectorAll('.hanging-editor-card').forEach((el, i) => {
      el.classList.toggle('paste-target', target.type === 'hanging' && target.idx === i);
    });
    const stampBox = document.querySelector('.stamp-editor-box');
    if (stampBox) {
      stampBox.classList.toggle('paste-target', target.type === 'stamp');
    }
  }

  function applyImageFilesToHanging(files, startIdx) {
    const imgFiles = Array.from(files || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (!imgFiles.length) return;
    if (!Array.isArray(draftCfg.hangingPhotos) || draftCfg.hangingPhotos.length !== 14) {
      draftCfg.hangingPhotos = Config.getDefaultConfig().hangingPhotos;
    }
    imgFiles.forEach((file, offset) => {
      const targetIdx = startIdx + offset;
      if (targetIdx >= 14) return;
      compressImageFile(file, 420, 0.8).then((dataUrl) => {
        draftCfg.hangingPhotos[targetIdx] = dataUrl;
        const thumb = document.querySelector(`.hanging-editor-card[data-hang="${targetIdx}"] .hanging-editor-thumb`);
        if (thumb) thumb.src = dataUrl;
        Audio.pickup();
      });
    });
  }

  function applyImageFilesToSlot(files, startIdx) {
    const imgFiles = Array.from(files || []).filter((f) => f && f.type && f.type.startsWith('image/'));
    if (!imgFiles.length) return;
    imgFiles.forEach((file, offset) => {
      const targetIdx = startIdx + offset;
      if (targetIdx >= draftCfg.photos.length) return;
      compressImageFile(file, 540, 0.82).then((dataUrl) => {
        draftCfg.photos[targetIdx].image = dataUrl;
        const thumb = document.querySelector(`.photo-editor-item[data-slot="${targetIdx}"] .photo-thumb`);
        if (thumb) thumb.src = dataUrl;
        Audio.pickup();
      });
    });
  }

  function applyImageFileToStamp(file) {
    if (!file || !file.type || !file.type.startsWith('image/')) return;
    compressImageFile(file, 540, 0.84).then((dataUrl) => {
      draftCfg.letterStamp = dataUrl;
      updateStampEditorPreview();
      Audio.pickup();
    });
  }

  function bindDropZone(el, onDropFiles, onSelect) {
    el.addEventListener('click', () => onSelect());
    el.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      el.classList.add('drag-over');
    });
    el.addEventListener('dragleave', (e) => {
      if (!el.contains(e.relatedTarget)) el.classList.remove('drag-over');
    });
    el.addEventListener('drop', (e) => {
      e.preventDefault();
      el.classList.remove('drag-over');
      onSelect();
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        onDropFiles(e.dataTransfer.files);
      }
    });
  }

  function updateStampEditorPreview() {
    const thumb = $('edit-stamp-preview');
    if (draftCfg.letterStamp) {
      thumb.src = draftCfg.letterStamp;
      thumb.classList.remove('empty');
    } else {
      thumb.src = Art.samplePhotoDataUrl(0);
      thumb.classList.add('empty');
    }
  }

  function renderGiftHistory() {
    const listEl = $('gift-history-list');
    const items = Config.getHistory();
    if (!items.length) {
      listEl.innerHTML = '<div class="hint-text" style="margin:0;">Chưa có link nào. Bấm "Tạo link tặng" để lưu lên Cloud nhé!</div>';
      return;
    }
    listEl.innerHTML = '';
    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      row.innerHTML = `
        <div class="history-meta">
          <div class="history-name">${escapeHtml(item.title || 'Hộp quà Noel')}</div>
          <div class="history-id">${escapeHtml(item.id)}</div>
        </div>
        <div class="history-actions">
          <button type="button" class="mini-pill-btn" data-copy-url="${escapeAttr(item.url)}">Copy</button>
          <a class="mini-pill-btn" href="${escapeAttr(item.url)}" target="_blank" rel="noopener">Mở</a>
        </div>
      `;
      listEl.appendChild(row);
      const copyBtn = row.querySelector('[data-copy-url]');
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(item.url);
        } catch {}
        copyBtn.textContent = 'Đã copy';
        Audio.pickup();
        setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
      });
    });
  }

  function openCustomizeModal() {
    Audio.click();
    draftCfg = JSON.parse(JSON.stringify(cfg));
    if (!Array.isArray(draftCfg.hangingPhotos) || draftCfg.hangingPhotos.length !== 14) {
      draftCfg.hangingPhotos = Config.getDefaultConfig().hangingPhotos;
    }
    renderPhotoEditorList();
    renderHangingEditorGrid();
    updateStampEditorPreview();
    renderGiftHistory();
    $('edit-letter-title').value = draftCfg.letterTitle;
    $('edit-letter-body').value = draftCfg.letterBody;
    $('edit-letter-sign').value = draftCfg.letterSignature;
    $('edit-intro-title').value = draftCfg.introTitle;
    $('edit-intro-sub').value = draftCfg.introSubtitle;
    $('share-result-box').classList.add('hidden');
    modal.classList.remove('hidden');
  }

  $('input-stamp-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    compressImageFile(file, 540, 0.84).then((dataUrl) => {
      draftCfg.letterStamp = dataUrl;
      updateStampEditorPreview();
      Audio.pickup();
    });
  });

  $('btn-clear-stamp').addEventListener('click', () => {
    draftCfg.letterStamp = '';
    updateStampEditorPreview();
    Audio.click();
  });

  function renderPhotoEditorList() {
    const list = $('photo-editor-list');
    list.innerHTML = '';
    draftCfg.photos.forEach((p, idx) => {
      const item = document.createElement('div');
      item.className = 'photo-editor-item';
      item.dataset.slot = idx;
      item.innerHTML = `
        <img class="photo-thumb" src="${p.image}" alt="Ảnh ${idx + 1}" title="Kéo thả ảnh vào đây hoặc bấm chọn rồi Ctrl+V" />
        <div class="photo-editor-fields">
          <div class="photo-editor-top">
            <span>Tấm ảnh #${idx + 1}<span class="paste-hint-tag">• Kéo thả / Ctrl+V</span></span>
            <label class="upload-mini-btn">
              📷 Chọn ảnh
              <input type="file" accept="image/*" hidden data-idx="${idx}" />
            </label>
          </div>
          <input type="text" class="text-input" value="${escapeAttr(p.caption)}" data-cap-idx="${idx}" placeholder="Chú thích cho ảnh..." />
        </div>
      `;
      list.appendChild(item);

      const fileInput = item.querySelector('input[type="file"]');
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          applyImageFilesToSlot(e.target.files, idx);
        }
      });

      const capInput = item.querySelector(`input[data-cap-idx="${idx}"]`);
      capInput.addEventListener('focus', () => setActivePasteTarget({ type: 'photo', idx }));
      capInput.addEventListener('input', (e) => {
        draftCfg.photos[idx].caption = e.target.value;
      });

      bindDropZone(
        item,
        (files) => applyImageFilesToSlot(files, idx),
        () => setActivePasteTarget({ type: 'photo', idx })
      );
    });
    setActivePasteTarget({ type: 'photo', idx: 0 });
  }

  function renderHangingEditorGrid() {
    const grid = $('hanging-editor-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const list =
      Array.isArray(draftCfg.hangingPhotos) && draftCfg.hangingPhotos.length === 14
        ? draftCfg.hangingPhotos
        : Config.getDefaultConfig().hangingPhotos;
    draftCfg.hangingPhotos = list;

    list.forEach((imgSrc, idx) => {
      const card = document.createElement('div');
      card.className = 'hanging-editor-card';
      card.dataset.hang = idx;
      card.innerHTML = `
        <img class="hanging-editor-thumb" src="${imgSrc}" alt="Ảnh treo #${idx + 1}" />
        <div class="hanging-editor-bar">
          <span>Dây ${Math.floor(idx / 2) + 1} • #${(idx % 2) + 1}</span>
          <label class="upload-mini-btn">
            📷 Chọn
            <input type="file" accept="image/*" hidden />
          </label>
        </div>
      `;
      grid.appendChild(card);

      const fileInput = card.querySelector('input[type="file"]');
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length) {
          applyImageFilesToHanging(e.target.files, idx);
        }
      });

      bindDropZone(
        card,
        (files) => applyImageFilesToHanging(files, idx),
        () => setActivePasteTarget({ type: 'hanging', idx })
      );
    });
  }

  // Bind drag & drop + click-to-paste on stamp editor box
  const stampBoxEl = document.querySelector('.stamp-editor-box');
  if (stampBoxEl) {
    bindDropZone(
      stampBoxEl,
      (files) => applyImageFileToStamp(files[0]),
      () => setActivePasteTarget({ type: 'stamp' })
    );
  }

  // Global paste handler when Customize modal is open
  window.addEventListener('paste', (e) => {
    if (modal.classList.contains('hidden') || !draftCfg) return;
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;

    const imageFiles = [];
    for (const item of items) {
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const f = item.getAsFile();
        if (f) imageFiles.push(f);
      }
    }
    if (!imageFiles.length) return; // Allow normal text paste into inputs!

    e.preventDefault();
    const activeTab = document.querySelector('.tab-btn.active')?.dataset?.tab;
    if (activeTab === 'tab-letter' || activePasteTarget.type === 'stamp') {
      applyImageFileToStamp(imageFiles[0]);
    } else if (activeTab === 'tab-hanging' || activePasteTarget.type === 'hanging') {
      applyImageFilesToHanging(imageFiles, activePasteTarget.type === 'hanging' ? activePasteTarget.idx : 0);
    } else {
      applyImageFilesToSlot(imageFiles, activePasteTarget.type === 'photo' ? activePasteTarget.idx : 0);
    }
  });

  // Modal tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $(btn.dataset.tab).classList.add('active');
    });
  });

  $('btn-customize').addEventListener('click', openCustomizeModal);
  $('btn-edit-end').addEventListener('click', openCustomizeModal);
  $('btn-close-modal').addEventListener('click', () => modal.classList.add('hidden'));

  function syncDraftFields() {
    draftCfg.letterTitle = $('edit-letter-title').value.trim() || 'Gửi em, mùa Noel này';
    draftCfg.letterBody = $('edit-letter-body').value;
    draftCfg.letterSignature = $('edit-letter-sign').value;
    draftCfg.introTitle = $('edit-intro-title').value.trim() || 'Ối, ảnh của em\nbay mất rồi!';
    draftCfg.introSubtitle = $('edit-intro-sub').value.trim();
  }

  $('btn-save-custom').addEventListener('click', () => {
    syncDraftFields();
    if (Config.save(draftCfg)) {
      cfg = draftCfg;
      modal.classList.add('hidden');
      Audio.sparkle();
      if (currentScene === 'intro') renderIntro();
      if (currentScene === 'letter') startLetterStage();
    }
  });

  $('btn-publish-cloud').addEventListener('click', async () => {
    const btn = $('btn-publish-cloud');
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Đang tải lên Cloud...';
    $('share-result-box').classList.add('hidden');

    try {
      syncDraftFields();

      // Upload any base64 photos (uploaded from user device) to Vercel Blob in parallel
      const uploadedPhotos = await Promise.all(
        draftCfg.photos.map(async (p, idx) => {
          if (typeof p.image === 'string' && p.image.startsWith('data:image/') && !p.image.startsWith('data:image/svg+xml')) {
            const upRes = await fetch('/api/upload-image', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ dataUrl: p.image, index: idx })
            });
            const upData = await upRes.json();
            if (!upRes.ok || !upData.url) {
              throw new Error(upData.error || `Không tải được ảnh #${idx + 1}`);
            }
            return { image: upData.url, caption: p.caption };
          }
          return { image: p.image, caption: p.caption };
        })
      );

      let uploadedStamp = draftCfg.letterStamp || '';
      if (
        typeof uploadedStamp === 'string' &&
        uploadedStamp.startsWith('data:image/') &&
        !uploadedStamp.startsWith('data:image/svg+xml')
      ) {
        const upStampRes = await fetch('/api/upload-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl: uploadedStamp, index: 99 })
        });
        const upStampData = await upStampRes.json();
        if (!upStampRes.ok || !upStampData.url) {
          throw new Error(upStampData.error || 'Không tải được ảnh con tem');
        }
        uploadedStamp = upStampData.url;
      }

      // Upload any base64 hanging mini-photos to Vercel Blob in parallel
      const hangingSource =
        Array.isArray(draftCfg.hangingPhotos) && draftCfg.hangingPhotos.length === 14
          ? draftCfg.hangingPhotos
          : Config.getDefaultConfig().hangingPhotos;
      const uploadedHanging = await Promise.all(
        hangingSource.map(async (imgUrl, idx) => {
          if (
            typeof imgUrl === 'string' &&
            imgUrl.startsWith('data:image/') &&
            !imgUrl.startsWith('data:image/svg+xml')
          ) {
            const upRes = await fetch('/api/upload-image', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ dataUrl: imgUrl, index: 20 + idx })
            });
            const upData = await upRes.json();
            if (!upRes.ok || !upData.url) {
              throw new Error(upData.error || `Không tải được ảnh treo #${idx + 1}`);
            }
            return upData.url;
          }
          return imgUrl;
        })
      );

      const finalPayload = {
        introTitle: draftCfg.introTitle,
        introSubtitle: draftCfg.introSubtitle,
        photos: uploadedPhotos,
        hangingPhotos: uploadedHanging,
        letterTitle: draftCfg.letterTitle,
        letterStamp: uploadedStamp,
        letterBody: draftCfg.letterBody,
        letterSignature: draftCfg.letterSignature
      };

      const saveRes = await fetch('/api/gift', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalPayload)
      });
      const saveData = await saveRes.json();
      if (!saveRes.ok || !saveData.id) {
        throw new Error(saveData.error || 'Không thể tạo link tặng trên Cloud');
      }

      // Update local state & localStorage with cloud URLs
      draftCfg = finalPayload;
      cfg = finalPayload;
      Config.save(cfg);
      if (currentScene === 'intro') renderIntro();
      if (currentScene === 'letter') startLetterStage();

      const shareUrl = `${window.location.origin}/?gift=${encodeURIComponent(saveData.id)}`;
      Config.addHistory({
        id: saveData.id,
        title: finalPayload.letterTitle,
        url: shareUrl,
        createdAt: new Date().toISOString()
      });
      renderGiftHistory();
      $('share-link-input').value = shareUrl;
      $('share-open-link').href = shareUrl;
      $('share-result-box').classList.remove('hidden');
      Audio.celebrate();
    } catch (err) {
      alert(`Chưa lưu được lên Cloud: ${err.message || err}`);
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  });

  $('btn-copy-link').addEventListener('click', async () => {
    const input = $('share-link-input');
    try {
      await navigator.clipboard.writeText(input.value);
    } catch {
      input.select();
      document.execCommand('copy');
    }
    const btn = $('btn-copy-link');
    btn.textContent = '✅ Đã copy!';
    Audio.pickup();
    setTimeout(() => (btn.textContent = '📋 Copy'), 1800);
  });

  $('btn-export-json').addEventListener('click', () => {
    draftCfg.letterTitle = $('edit-letter-title').value;
    draftCfg.letterBody = $('edit-letter-body').value;
    draftCfg.letterSignature = $('edit-letter-sign').value;
    draftCfg.introTitle = $('edit-intro-title').value;
    draftCfg.introSubtitle = $('edit-intro-sub').value;
    const blob = new Blob([JSON.stringify(draftCfg, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'qua-giang-sinh-config.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  $('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && Array.isArray(parsed.photos) && parsed.photos.length === 8) {
          draftCfg = parsed;
          renderPhotoEditorList();
          $('edit-letter-title').value = draftCfg.letterTitle || '';
          $('edit-letter-body').value = draftCfg.letterBody || '';
          $('edit-letter-sign').value = draftCfg.letterSignature || '';
          $('edit-intro-title').value = draftCfg.introTitle || '';
          $('edit-intro-sub').value = draftCfg.introSubtitle || '';
          Audio.sparkle();
        } else {
          alert('File JSON chưa đúng định dạng 8 tấm ảnh!');
        }
      } catch {
        alert('Không đọc được file JSON này.');
      }
    };
    reader.readAsText(file);
  });

  $('btn-reset-default').addEventListener('click', () => {
    if (!confirm('Khôi phục toàn bộ ảnh mẫu và lời chúc ban đầu?')) return;
    cfg = Config.reset();
    draftCfg = JSON.parse(JSON.stringify(cfg));
    renderPhotoEditorList();
    renderHangingEditorGrid();
    updateStampEditorPreview();
    $('edit-letter-title').value = draftCfg.letterTitle;
    $('edit-letter-body').value = draftCfg.letterBody;
    $('edit-letter-sign').value = draftCfg.letterSignature;
    $('edit-intro-title').value = draftCfg.introTitle;
    $('edit-intro-sub').value = draftCfg.introSubtitle;
    if (currentScene === 'intro') renderIntro();
    if (currentScene === 'letter') startLetterStage();
  });

  // ==================== UTILS ====================
  function compressImageFile(file, maxSize, quality) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const cw = Math.round(img.width * scale);
          const ch = Math.round(img.height * scale);
          const c = document.createElement('canvas');
          c.width = cw;
          c.height = ch;
          c.getContext('2d').drawImage(img, 0, 0, cw, ch);
          resolve(c.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawHeart(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s);
    ctx.bezierCurveTo(x - s * 1.4, y - s * 0.2, x - s * 0.9, y - s * 1.4, x, y - s * 0.4);
    ctx.bezierCurveTo(x + s * 0.9, y - s * 1.4, x + s * 1.4, y - s * 0.2, x, y + s);
    ctx.fill();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;');
  }

  function showToast(msg, duration = 2600) {
    const old = document.querySelector('.cloud-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'cloud-toast';
    el.textContent = msg;
    $('game-shell').appendChild(el);
    if (duration > 0) setTimeout(() => el.remove(), duration);
    return el;
  }

  // ==================== BOOT ====================
  async function boot() {
    renderStaticIcons();
    initSnow();
    window.addEventListener('resize', initSnow);
    loopSnow();

    const params = new URLSearchParams(window.location.search);
    const giftId = params.get('gift');
    if (giftId) {
      isSharedView = true;
      showScene('intro');
      const loadingToast = showToast('🎁 Đang mở hộp quà Giáng Sinh...', 0);
      try {
        const res = await fetch(`/api/gift?id=${encodeURIComponent(giftId)}`);
        if (!res.ok) throw new Error('Không tìm thấy hộp quà');
        const cloudData = await res.json();
        if (cloudData && Array.isArray(cloudData.photos) && cloudData.photos.length === 8) {
          cfg = cloudData;
          renderIntro();
          loadingToast.remove();
          showToast('✨ Đã mở hộp quà dành riêng cho bạn!', 2200);
        } else {
          loadingToast.remove();
        }
      } catch {
        loadingToast.remove();
        showToast('⚠️ Không tìm thấy hộp quà này, đang dùng bản mẫu', 3000);
      }
    } else {
      showScene('intro');
    }
  }

  boot();
})();
