/* Nikah proposal site — no libraries, plain JavaScript.
   Screens: envelope video -> greeting -> 5-second wait -> 3 questions
   (each with its own real PNG and styling) -> "I already knew it" pop-up
   -> congratulations with balloons you can drag.
   The No button only ever moves inside its own box (.noZone). Yes lives in a
   separate row above it, so the two buttons can never overlap. */
(function () {
  "use strict";
  var lang = SITE.DEFAULT_LANG || "en";
  var step = 0;

  function $(id) { return document.getElementById(id); }
  function fill(s, n) {
    return s.replace("{groom}", SITE.groom[lang])
            .replace("{bride}", SITE.bride[lang])
            .replace("{n}", n);
  }

  /* ---------- language: both variants are built in ---------- */
  function setLang(next) {
    lang = next;
    var T = SITE.text[lang];
    var groom = SITE.groom[lang], bride = SITE.bride[lang];
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
    $("langEn").classList.toggle("active", lang === "en");
    $("langUr").classList.toggle("active", lang === "ur");
    $("tapHint").textContent = T.tap;
    $("bism").textContent = T.bismillah;
    $("salam").textContent = T.salam;
    $("salamSub").textContent = T.salamSub;
    $("nextBtn").textContent = T.next;
    $("waitTitle").textContent = T.waitTitle;
    $("waitSub").textContent = T.waitSub;
    $("popText").textContent = T.pop;
    $("n1").textContent = groom; $("n2").textContent = bride;
    $("c1").textContent = groom; $("c2").textContent = bride;
    $("yesBtn").textContent = T.yes; $("noBtn").textContent = T.no;
    $("cTitle").textContent = T.congrats; $("cSub").textContent = T.congratsSub;
    $("dua").textContent = T.dua; $("duaSub").textContent = T.duaSub;
    $("inshallah").textContent = T.inshallah;
    $("homeBtn").textContent = T.home;
    document.querySelector("#cinematic-text .sub-line").textContent = T.tunnelSub;
    document.querySelector("#cinematic-text .main-line").textContent = T.tunnelMain;
    if ($("ask").classList.contains("show")) setQuestion(true);
  }
  $("langEn").addEventListener("click", function () { setLang("en"); });
  $("langUr").addEventListener("click", function () { setLang("ur"); });

  /* ---------- switch between screens ---------- */
  function show(id) {
    var all = document.querySelectorAll(".screen");
    for (var i = 0; i < all.length; i++) all[i].classList.remove("show");
    $(id).classList.add("show");
  }

  /* ---------- 1. envelope video ----------
     The video is loaded in the background from the moment the page opens,
     so it is ready when she taps. The video itself never takes the tap
     (pointer-events: none), so the browser's own play button and controls
     can never flash over it. The poster stays up until the video is really
     playing — only then does the video fade in over it. */
  var vid = $("vid"), started = false;
  function openEnvelope() {
    if (started) return;
    started = true;
    $("tapHint").style.display = "none";
    var p = vid.play();
    if (p && p.catch) p.catch(function () { show("greet"); }); // phone blocked video: just continue
  }
  $("intro").addEventListener("click", openEnvelope);
  $("intro").addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
  });
  vid.addEventListener("playing", function () { vid.classList.add("on"); });
  vid.addEventListener("ended", function () {
    /* hide the video the instant it ends, so the browser's own ended play
       button can never show — not even for a flash while the screen fades */
    vid.classList.remove("on");
    vid.style.visibility = "hidden";
    show("greet");
  });
  vid.addEventListener("error", function () { show("greet"); });

  /* ---------- 2. greeting -> 5-second wait -> questions ---------- */
  var waitTimer = null;
  function startWait() {
    show("wait");
    var n = 5;
    var num = $("waitNum"), bar = $("waitBar");
    num.textContent = n;
    bar.style.transition = "none"; bar.style.width = "0%";
    void bar.offsetWidth; // restart the bar
    bar.style.transition = "width 5s linear"; bar.style.width = "100%";
    waitTimer = setInterval(function () {
      n--;
      if (n <= 0) { clearInterval(waitTimer); waitTimer = null; showAsk(); return; }
      num.textContent = n;
    }, 1000);
  }
  function showAsk() {
    if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
    step = 0;
    show("ask");
    setQuestion();
  }
  $("nextBtn").addEventListener("click", startWait);
  $("wait").addEventListener("click", showAsk); // tap to skip the wait

  /* ---------- 3. questions: each one has its own look, but they all share
     the golden arch scene, like the congratulations page ----------
     Q1 — gold rings, inside the floral frame
     Q2 — a red rose, on the golden arch scene
     Q3 — a gold heart, inside a double gold border */
  function setQuestion(instant) {
    var T = SITE.text[lang];
    var q = $("question");
    var ask = $("ask");
    ask.classList.remove("q1", "q2", "q3", "arch", "paper");
    ask.classList.add("q" + (step + 1), "arch"); // every question on the arch, like congratulations
    function paint() {
      $("counter").textContent = fill(T.counter, step + 1);
      q.textContent = fill(T.q[step], 0);
      q.classList.remove("fade");
      setTimeout(placeNo, 60); // wait until the box is visible, then centre No
    }
    if (instant) { paint(); return; }
    q.classList.add("fade");
    setTimeout(paint, 350);
  }

  /* ---------- Yes button: 3 times, then the pop-up, then congratulations ----------
     Every Yes makes a little burst of golden hearts fly out of the button. */
  $("yesBtn").addEventListener("click", function () {
    var b = $("yesBtn");
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    heartBurst(b);
    petalShower(5); // a few real rose petals fall every time she says yes
    step++;
    if (step < 3) { setTimeout(function () { setQuestion(); }, 300); }
    else {
      setTimeout(function () {
        $("popup").classList.add("show");
        setTimeout(function () {
          $("popup").classList.remove("show");
          startTunnel(); // the 3D heart tunnel, then the congratulations
        }, 2000); // the pop-up disappears on its own after 2 seconds
      }, 400);
    }
  });

  /* a burst of small golden hearts flying out of a button */
  function heartBurst(btn) {
    var stage = $("stage");
    var r = btn.getBoundingClientRect(), s = stage.getBoundingClientRect();
    var cx = r.left - s.left + r.width / 2, cy = r.top - s.top + r.height / 2;
    for (var i = 0; i < 8; i++) {
      var h = document.createElement("img");
      h.src = "qart-heart.png";
      h.className = "burst-heart";
      h.alt = "";
      var ang = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
      var dist = 60 + Math.random() * 50;
      h.style.left = cx + "px";
      h.style.top = cy + "px";
      h.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      h.style.setProperty("--dy", (Math.sin(ang) * dist - 40) + "px");
      h.style.width = (22 + Math.random() * 14) + "px";
      $("burst").appendChild(h);
      (function (el) { setTimeout(function () { el.remove(); }, 1100); })(h);
    }
  }

  /* ---------- No button: moves ONLY inside its own box ----------
     - The box (.noZone) is in normal page flow, so it is always on screen.
     - Yes is in a different row (.yesZone) above the box, so No can never
       cover it, hide under it, or touch any text (the box holds only No).
     - Every new spot is clamped inside the box with a margin, and picked a
       good way from the old spot so the move is always visible.
     - The spot is kept in plain variables (not read back from the style),
       so the first press moves it just like every later one.
     - Pressing No does nothing else: the click is swallowed here.
     - Every press also makes No a little smaller, so it gets harder to
       catch the more she tries. */
  var no = $("noBtn"), zone = $("noZone");
  var noX = 0, noY = 0, noScale = 1, lastNoMove = 0;
  function placeNo() {
    noX = Math.max(0, (zone.clientWidth - no.offsetWidth) / 2);
    noY = Math.max(0, (zone.clientHeight - no.offsetHeight) / 2);
    no.style.left = noX + "px";
    no.style.top = noY + "px";
  }
  function moveNo(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    var now = Date.now();
    if (now - lastNoMove < 200) return; // pointerdown and click fire for one press: move once
    lastNoMove = now;
    var pad = 8;
    var maxX = zone.clientWidth - no.offsetWidth - pad;
    var maxY = zone.clientHeight - no.offsetHeight - pad;
    if (maxX < pad || maxY < pad) { placeNo(); return; } // tiny screen: stay centred
    var x = noX, y = noY, tries = 0;
    do {
      x = pad + Math.random() * (maxX - pad);
      y = pad + Math.random() * (maxY - pad);
      tries++;
    } while (Math.abs(x - noX) + Math.abs(y - noY) < 90 && tries < 25);
    noX = Math.min(maxX, Math.max(pad, x));
    noY = Math.min(maxY, Math.max(pad, y));
    no.style.left = noX + "px";
    no.style.top = noY + "px";
    noScale = Math.max(0.55, noScale * 0.94); // a little smaller every press
    no.style.transform = "scale(" + noScale + ")";
  }
  no.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") moveNo(e); });
  no.addEventListener("pointerdown", moveNo);          // touch / mouse press: moves before the tap lands
  no.addEventListener("click", moveNo);                // pressing No does nothing except move
  window.addEventListener("resize", function () { if ($("ask").classList.contains("show")) placeNo(); });

  /* ---------- 4. congratulations: hearts, balloons + petals ----------
     About ten seconds after the congratulations appear, a small button
     shows in the bottom corner: back to the envelope, to start again. */
  var balloonTimer = null, spawned = 0, homeTimer = null;
  function finish() {
    show("done");
    startHearts();
    for (var i = 0; i < 6; i++) setTimeout(addBalloon, i * 160);
    for (var j = 0; j < 12; j++) setTimeout(addPetal, j * 220);
    balloonTimer = setInterval(function () {
      addBalloon();
      if (++spawned > 26) clearInterval(balloonTimer);
    }, 700);
    homeTimer = setTimeout(function () { $("homeBtn").classList.add("show"); }, 10000);
  }
  /* back to the envelope, to start the whole thing again */
  $("homeBtn").addEventListener("click", function () {
    if (homeTimer) { clearTimeout(homeTimer); homeTimer = null; }
    if (balloonTimer) { clearInterval(balloonTimer); balloonTimer = null; }
    $("homeBtn").classList.remove("show");
    $("balloons").innerHTML = "";
    $("petals").innerHTML = "";
    spawned = 0;
    step = 0;
    noScale = 1;
    no.style.transform = "";
    placeNo();
    // the envelope video, ready to play again from the start
    started = false;
    vid.style.visibility = "";
    vid.classList.remove("on");
    try { vid.load(); } catch (err) {}
    $("tapHint").style.display = "";
    show("intro");
  });
  /* floating hearts + golden sparkles, drawn on a canvas in our own colours
     (gold, burgundy, rose on ivory) — the same kind of animation as the
     anniversary heart tunnel, recoloured to match this invitation */
  var heartsStarted = false;
  function startHearts() {
    if (heartsStarted) return;
    heartsStarted = true;
    var cv = $("hearts-canvas");
    var c = cv.getContext("2d");
    if (!c) return;
    var stage = $("stage");
    function sizeCv() {
      cv.width = stage.clientWidth || 480;
      cv.height = stage.clientHeight || 800;
    }
    sizeCv();
    window.addEventListener("resize", sizeCv);
    var colours = ["#d4af37", "#a8213a", "#e8a7b8", "#b98a3e", "#f7e5a0", "#c92a42"];
    var hearts = [];
    for (var i = 0; i < 22; i++) {
      hearts.push({
        x: Math.random(), y: Math.random(),
        s: 7 + Math.random() * 13,
        vy: 0.00025 + Math.random() * 0.0005,
        sway: 0.02 + Math.random() * 0.05,
        ph: Math.random() * 6.28,
        col: colours[i % colours.length],
        al: 0.45 + Math.random() * 0.4
      });
    }
    var sparks = [];
    for (var j = 0; j < 30; j++) {
      sparks.push({
        x: Math.random(), y: Math.random(),
        r: 0.8 + Math.random() * 1.8,
        vy: 0.0002 + Math.random() * 0.0004,
        ph: Math.random() * 6.28
      });
    }
    function drawHeart(x, y, s) {
      c.beginPath();
      c.moveTo(x, y - s * 0.35);
      c.bezierCurveTo(x - s * 0.55, y - s * 0.85, x - s * 1.1, y - s * 0.15, x, y + s * 0.75);
      c.bezierCurveTo(x + s * 1.1, y - s * 0.15, x + s * 0.55, y - s * 0.85, x, y - s * 0.35);
      c.closePath();
    }
    function tick(now) {
      c.clearRect(0, 0, cv.width, cv.height);
      var t = now / 1000;
      for (var i = 0; i < hearts.length; i++) {
        var h = hearts[i];
        h.y -= h.vy;
        if (h.y < -0.08) { h.y = 1.08; h.x = Math.random(); }
        var hx = (h.x + Math.sin(t * 0.7 + h.ph) * h.sway) * cv.width;
        var hy = h.y * cv.height;
        var beat = 1 + Math.sin(t * 3 + h.ph) * 0.12;
        c.save();
        c.globalAlpha = h.al;
        c.fillStyle = h.col;
        c.shadowBlur = 10;
        c.shadowColor = h.col;
        drawHeart(hx, hy, h.s * beat);
        c.fill();
        c.restore();
      }
      for (var k = 0; k < sparks.length; k++) {
        var sp = sparks[k];
        sp.y -= sp.vy;
        if (sp.y < -0.02) { sp.y = 1.02; sp.x = Math.random(); }
        c.save();
        c.globalAlpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2 + sp.ph));
        c.fillStyle = "#d4af37";
        c.beginPath();
        c.arc(sp.x * cv.width, sp.y * cv.height, sp.r, 0, 6.2832);
        c.fill();
        c.restore();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  function addBalloon() {
    var b = document.createElement("img");
    b.src = "balloon" + (1 + Math.floor(Math.random() * 6)) + ".png";
    b.className = "bal";
    b.alt = "";
    b.style.width = (48 + Math.random() * 42) + "px";
    b.style.left = (Math.random() * 86) + "%";
    b.style.animationDuration = (7 + Math.random() * 5) + "s";
    makeDraggable(b);
    $("balloons").appendChild(b);
    setTimeout(function () { b.remove(); }, 13000);
  }
  /* a balloon can be dragged up, down or sideways with a finger: while it
     is held its rise pauses, and when you let go it floats up again from
     exactly where you left it */
  var drag = null;
  function makeDraggable(b) {
    b.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      b.classList.add("drag");
      try { b.setPointerCapture(e.pointerId); } catch (err) {}
      drag = { b: b, x: e.clientX, y: e.clientY, left: b.offsetLeft, top: b.offsetTop };
    });
    b.addEventListener("pointermove", function (e) {
      if (!drag || drag.b !== b) return;
      b.style.left = (drag.left + e.clientX - drag.x) + "px";
      b.style.top = (drag.top + e.clientY - drag.y) + "px";
    });
    function end() {
      if (drag && drag.b === b) { b.classList.remove("drag"); drag = null; }
    }
    b.addEventListener("pointerup", end);
    b.addEventListener("pointercancel", end);
  }
  /* real rose petals, falling: six different real petal PNGs, each one a
     different shape, at a different size and turned a different way, so
     they fall like real petals — small, so they never cover a word — and
     you can drag one with a finger, just like a balloon */
  function addPetal() {
    var p = document.createElement("img");
    p.src = "petal" + (1 + Math.floor(Math.random() * 6)) + ".png";
    p.className = "petal";
    p.alt = "";
    p.style.width = (18 + Math.random() * 16) + "px"; // small: 18-34px
    p.style.left = (Math.random() * 94) + "%";
    p.style.setProperty("--rot", (Math.random() * 360) + "deg");
    p.style.setProperty("--sway", (10 + Math.random() * 22) + "px");
    p.style.animationDuration = (6 + Math.random() * 5) + "s";
    p.style.animationDelay = (Math.random() * 1.5) + "s";
    makeDraggable(p);
    $("petals").appendChild(p);
    setTimeout(function () { p.remove(); }, 14000);
  }
  /* a few petals at once, when she says yes */
  function petalShower(n) {
    for (var k = 0; k < n; k++) setTimeout(addPetal, k * 180);
  }

  /* ---------- the 3D heart tunnel (after the third Yes) ----------
     The anniversary animation, used here exactly as the user gave it, and
     recoloured to this invitation: golden, burgundy and rose hearts flying
     towards you in a tunnel, the light growing, a flash — and then the
     congratulations appear. The canvas is the size of the stage (not the
     whole window) and the loop stops once the flash is done, so it stays
     fast on a phone and never lags. */
  var tunnelCv = $("tunnel-canvas"), tunnelCtx = tunnelCv.getContext("2d");
  var flashEl = $("flash-overlay"), cineEl = $("cinematic-text");
  var TUN = { TEXT_IN: 0.6, TEXT_OUT: 2.3, TUNNEL_END: 3.0, LIGHT_END: 4.6, FLASH_PEAK: 4.95, FLASH_END: 5.5 };
  var PALETTE = [ // gold, rose, burgundy, ivory — [hue, sat%, light%]
    [45, 70, 55], [345, 75, 60], [350, 70, 40], [48, 85, 80], [350, 90, 68], [42, 60, 45]
  ];
  var NUM_RINGS = 50, Z_NEAR = 0.15, Z_FAR = 12.0, Z_SPAN = Z_FAR - Z_NEAR, FOCAL = 420;
  var rings = [], parts = [], tunnelT0 = null, tunnelRevealed = false, tunnelTextShown = false, tunnelRunning = false;
  var TW = 0, TH = 0;
  function tunnelSize() {
    var stage = $("stage");
    TW = tunnelCv.width = stage.clientWidth || 480;
    TH = tunnelCv.height = stage.clientHeight || 800;
  }
  for (var ri = 0; ri < NUM_RINGS; ri++) {
    rings.push({ z: Z_NEAR + (ri / NUM_RINGS) * Z_SPAN, col: ri % PALETTE.length });
  }
  for (var pi = 0; pi < 280; pi++) {
    var ang = Math.random() * Math.PI * 2, dist = Math.random() * 600 + 40;
    parts.push({
      x: Math.cos(ang) * dist, y: Math.sin(ang) * dist,
      z: Z_NEAR + Math.random() * Z_SPAN,
      sz: Math.random() * 2.5 + 1.0, col: Math.floor(Math.random() * PALETTE.length)
    });
  }
  function tEaseIn3(t) { return t * t * t; }
  function tEaseOut3(t) { return 1 - Math.pow(1 - t, 3); }
  function tEaseOut4(t) { return 1 - Math.pow(1 - t, 4); }
  function tClamp01(t) { return Math.max(0, Math.min(1, t)); }
  function tunnelHeart(scale, rot, beat) {
    var s = scale * beat * 0.95, c = tunnelCtx;
    c.save();
    c.rotate(rot);
    c.beginPath();
    c.moveTo(0, -s * 0.35);
    c.bezierCurveTo(-s * 0.55, -s * 0.85, -s * 1.1, -s * 0.15, 0, s * 0.75);
    c.bezierCurveTo(s * 1.1, -s * 0.15, s * 0.55, -s * 0.85, 0, -s * 0.35);
    c.closePath();
    c.restore();
  }
  function tunnelRender(now) {
    if (!tunnelRunning) return;
    requestAnimationFrame(tunnelRender);
    if (tunnelT0 === null) tunnelT0 = now;
    var sec = (now - tunnelT0) / 1000;
    if (tunnelRevealed && sec > TUN.FLASH_END + 3) { tunnelRunning = false; return; }
    if (sec >= TUN.TEXT_IN && sec < TUN.TEXT_OUT) {
      if (!tunnelTextShown) { tunnelTextShown = true; cineEl.classList.add("visible"); }
    } else if (sec >= TUN.TEXT_OUT) {
      if (tunnelTextShown) { tunnelTextShown = false; cineEl.classList.remove("visible"); }
    }
    var speed, trail, alphaMod;
    if (sec < TUN.TUNNEL_END) {
      var p = sec / TUN.TUNNEL_END;
      speed = 0.9 + tEaseIn3(p) * 3.5;
      trail = 0.18 + p * 0.16;
      alphaMod = 1.0;
    } else if (sec < TUN.LIGHT_END) {
      var p2 = (sec - TUN.TUNNEL_END) / (TUN.LIGHT_END - TUN.TUNNEL_END);
      speed = 4.4 * (1 - tEaseOut3(p2) * 0.9);
      trail = 0.34 - p2 * 0.18;
      alphaMod = 1.0 - tEaseIn3(p2) * 0.9;
    } else {
      speed = 0.4; trail = 0.14; alphaMod = 0.1;
    }
    var c = tunnelCtx;
    c.fillStyle = "rgba(24, 4, 12, " + trail.toFixed(2) + ")";
    c.fillRect(0, 0, TW, TH);
    var shakeX = 0, shakeY = 0;
    if (sec > TUN.TUNNEL_END + 0.3 && sec < TUN.FLASH_PEAK) {
      var si = tClamp01((sec - TUN.TUNNEL_END - 0.3) / (TUN.FLASH_PEAK - TUN.TUNNEL_END - 0.3));
      var mag = si * si * 6;
      shakeX = (Math.random() - 0.5) * mag;
      shakeY = (Math.random() - 0.5) * mag;
    }
    c.save();
    c.translate(TW / 2 + shakeX, TH / 2 + shakeY);
    c.globalCompositeOperation = "lighter";
    var dt = 0.028, TAU = Math.PI * 2;
    for (var i = 0; i < parts.length; i++) {
      var pt = parts[i];
      pt.z -= speed * dt;
      if (pt.z <= Z_NEAR) pt.z += Z_SPAN;
      var sc = FOCAL / pt.z;
      var px = pt.x * sc / FOCAL, py = pt.y * sc / FOCAL;
      var a = tClamp01((Z_FAR - pt.z) / 3) * tClamp01((pt.z - Z_NEAR) * 4) * alphaMod;
      if (a > 0.01) {
        var col = PALETTE[pt.col];
        var r = Math.max(0.5, pt.sz * sc / 320);
        c.fillStyle = "hsla(" + col[0] + "," + col[1] + "%," + col[2] + "%," + (a * 0.6).toFixed(3) + ")";
        c.beginPath();
        c.arc(px, py, r, 0, TAU);
        c.fill();
      }
    }
    rings.sort(function (x, y) { return y.z - x.z; });
    for (var j = 0; j < rings.length; j++) {
      var ring = rings[j];
      ring.z -= speed * dt;
      if (ring.z <= Z_NEAR) ring.z += Z_SPAN;
      var sc2 = FOCAL / ring.z;
      var a2 = tClamp01((Z_FAR - ring.z) / 2.5) * tClamp01((ring.z - Z_NEAR) * 5) * alphaMod;
      if (a2 < 0.01) continue;
      var col2 = PALETTE[ring.col];
      var rot = Math.sin(sec * 0.5 + ring.z * 0.35) * 0.12;
      var beat;
      if (sec < TUN.TUNNEL_END) {
        beat = 1 + Math.sin(sec * 3.5 - ring.z * 0.5) * 0.06;
      } else {
        var sync = tClamp01((sec - TUN.TUNNEL_END) / 1.2);
        beat = 1 + Math.sin(sec * 3.5 - ring.z * 0.5) * 0.06 * (1 - sync)
                 + Math.sin(sec * 5.5) * 0.16 * sync;
      }
      var bw = Math.max(1, sc2 * 0.024);
      tunnelHeart(sc2, rot, beat);
      c.strokeStyle = "hsla(" + col2[0] + "," + col2[1] + "%,60%," + (a2 * 0.28).toFixed(3) + ")";
      c.lineWidth = bw * 4.5;
      c.stroke();
      tunnelHeart(sc2, rot, beat);
      c.strokeStyle = "hsla(" + col2[0] + "," + col2[1] + "%,72%," + (a2 * 0.75).toFixed(3) + ")";
      c.lineWidth = bw * 1.8;
      c.stroke();
      tunnelHeart(sc2, rot, beat);
      c.strokeStyle = "rgba(255,255,255," + (a2 * 0.95).toFixed(3) + ")";
      c.lineWidth = Math.max(1, bw * 0.6);
      c.stroke();
    }
    if (sec >= TUN.TUNNEL_END) {
      var rawP = tClamp01((sec - TUN.TUNNEL_END) / (TUN.LIGHT_END - TUN.TUNNEL_END));
      var ep = tEaseOut4(rawP);
      var maxR = Math.hypot(TW, TH) * 0.65;
      var hb = 1 + Math.sin(sec * 5.5) * 0.13 * (1 - ep * 0.4);
      var glowR = (10 + ep * maxR) * hb;
      var g = c.createRadialGradient(0, 0, 0, 0, 0, glowR);
      if (ep < 0.4) {
        g.addColorStop(0, "rgba(255,215,235," + (0.3 + ep * 1.5).toFixed(2) + ")");
        g.addColorStop(0.35, "rgba(255,155,195," + (0.12 + ep * 0.6).toFixed(2) + ")");
        g.addColorStop(0.75, "rgba(200,80,140," + (0.05 + ep * 0.2).toFixed(2) + ")");
        g.addColorStop(1, "rgba(120,30,80,0)");
      } else {
        g.addColorStop(0, "rgba(255,252,240," + (0.5 + ep * 0.5).toFixed(2) + ")");
        g.addColorStop(0.2, "rgba(255,235,180," + (0.4 + ep * 0.5).toFixed(2) + ")");
        g.addColorStop(0.5, "rgba(255,190,110," + (0.15 + ep * 0.35).toFixed(2) + ")");
        g.addColorStop(0.8, "rgba(220,120,50," + (0.03 + ep * 0.12).toFixed(2) + ")");
        g.addColorStop(1, "rgba(180,70,20,0)");
      }
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, glowR, 0, TAU);
      c.fill();
      if (rawP > 0.08) {
        var ha = tClamp01((rawP - 0.08) / 0.4);
        var hs = 16 + ep * 50;
        var hBeat = 1 + Math.sin(sec * 5.5) * 0.13;
        c.shadowBlur = 40 + ep * 30;
        c.shadowColor = "rgba(255,200,150," + (ha * 0.75).toFixed(2) + ")";
        tunnelHeart(hs, 0, hBeat);
        c.fillStyle = "rgba(255,245,225," + (ha * 0.9).toFixed(2) + ")";
        c.fill();
        c.shadowBlur = 0;
      }
    }
    c.restore();
    if (sec >= TUN.LIGHT_END && sec < TUN.FLASH_PEAK) {
      flashEl.style.opacity = tEaseIn3((sec - TUN.LIGHT_END) / (TUN.FLASH_PEAK - TUN.LIGHT_END));
    } else if (sec >= TUN.FLASH_PEAK && sec < TUN.FLASH_END) {
      flashEl.style.opacity = (1 - tEaseOut4((sec - TUN.FLASH_PEAK) / (TUN.FLASH_END - TUN.FLASH_PEAK))).toFixed(3);
    } else if (sec >= TUN.FLASH_END) {
      flashEl.style.opacity = 0;
    }
    if (sec >= TUN.FLASH_PEAK && !tunnelRevealed) {
      tunnelRevealed = true;
      tunnelCv.classList.remove("on");
      cineEl.classList.remove("visible");
      flashEl.style.opacity = 0;
      finish(); // the tunnel ends in the congratulations
    }
  }
  function startTunnel() {
    if (!tunnelCtx) { finish(); return; } // no canvas here: go straight to congratulations
    tunnelSize();
    tunnelT0 = null;
    tunnelRevealed = false;
    tunnelTextShown = false;
    tunnelRunning = true;
    tunnelCv.classList.add("on");
    requestAnimationFrame(tunnelRender);
  }

  /* ---------- music: paused at start, tap the corner button to play ----------
     The mp3 is already trimmed to start at 0:37 of the song and loops. */
  var song = $("song"), playing = false;
  function setIcon() {
    $("musicIcon").src = playing ? "sound-on.png" : "sound-off.png";
    $("music").setAttribute("aria-pressed", playing ? "true" : "false");
    $("music").setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
  $("music").addEventListener("click", function (e) {
    e.stopPropagation();
    if (playing) {
      song.pause();
      playing = false;
      setIcon();
    } else {
      if (SITE.MUSIC_START) { try { song.currentTime = SITE.MUSIC_START; } catch (err) {} }
      var p = song.play();
      if (p && p.then) {
        p.then(function () { playing = true; setIcon(); })
         .catch(function () { playing = false; setIcon(); });
      } else { playing = true; setIcon(); }
    }
  });
  song.addEventListener("ended", function () { // safety net if loop is ignored
    try { song.currentTime = SITE.MUSIC_START || 0; } catch (err) {}
    song.play();
  });

  /* ---------- start ----------
     The envelope video starts loading in the background now, so it is ready
     the moment she taps — no waiting, no player button flashing. */
  setLang(lang);
  try { vid.load(); } catch (err) {}
})();
