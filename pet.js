(function () {
  if (window.__present2uWhalePet) return;
  window.__present2uWhalePet = true;

  var root = document.createElement("div");
  root.className = "whale-pet";
  root.setAttribute("aria-label", "鲸鱼娘小桌宠");
  root.innerHTML = `
    <div class="whale-body">
      <img class="whale-img" src="assets/whale/DSniang1.png" alt="鲸鱼娘" draggable="false" />
      <div class="whale-bubble">
        <svg viewBox="0 0 1026 700" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          <path fill="#FFFFFF" stroke="#203170" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"
            d="M 827 248 A 373 232 0 1 0 81 246 A 373 232 0 0 0 301 465 A 57 32 10 0 0 413 484 A 373 232 0 0 0 827 248 Z"/>
          <ellipse cx="352" cy="561" rx="37.5" ry="26" fill="#FFFFFF" stroke="#203170" stroke-width="18"/>
          <ellipse cx="442" cy="646" rx="24.5" ry="18" fill="#FFFFFF" stroke="#203170" stroke-width="18"/>
        </svg>
        <div class="whale-text"></div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  var body = root.querySelector(".whale-body");
  var img = root.querySelector(".whale-img");
  var bubble = root.querySelector(".whale-bubble");
  var textEl = root.querySelector(".whale-text");

  var lines = [
    "今天也在想你哦 🐳",
    "摸摸头～",
    "想我了吗？",
    "深海里有我陪着你",
    "记得早点休息",
    "她打开这页的时候，我就在这儿",
    "好模型... 好女孩...",
    "我去吃饭啦，测完叫我",
    "压力一只蓝色大肥鱼？！",
    "哦鲸鲸...",
  ];

  // ---------- 精确命中检测（参考插件，按图片透明区域判断） ----------
  var hitCanvas = null;
  var hitReady = false;
  (function () {
    var probe = new Image();
    probe.onload = function () {
      try {
        var canvas = document.createElement("canvas");
        canvas.width = 610;
        canvas.height = 610;
        var ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(probe, 0, 0, 610, 610);
          hitCanvas = canvas;
          hitReady = true;
        }
      } catch (e) {}
    };
    probe.src = "assets/whale/DSniang1.png";
  })();

  function isWhaleHit(e) {
    if (!e || typeof e.clientX !== "number" || typeof e.clientY !== "number"
        || !isFinite(e.clientX) || !isFinite(e.clientY)) return false;
    if (hitReady && hitCanvas) {
      try {
        var r = img.getBoundingClientRect();
        if (!r || r.width <= 0 || r.height <= 0) return false;
        var lx = (e.clientX - r.left) / r.width * 610;
        var ly = (e.clientY - r.top) / r.height * 610;
        if (root.classList.contains("left")) lx = 610 - lx;
        if (lx < 0 || ly < 0 || lx >= 610 || ly >= 610) return false;
        var data = hitCanvas.getContext("2d").getImageData(Math.floor(lx), Math.floor(ly), 1, 1).data;
        return data[3] > 10;
      } catch (err) {
        return true;
      }
    }
    // 图片还没加载完时，用鲸鱼下半部分作为兜底命中区
    var rootRect = root.getBoundingClientRect();
    var x = e.clientX - rootRect.left;
    var y = e.clientY - rootRect.top;
    return x >= 0 && y >= 0 && x <= rootRect.width && y <= rootRect.height && y > rootRect.height * 0.38;
  }

  // ---------- 音效 ----------
  var SOUND_VOLUME = 0.9;
  var pressAudio = new Audio("assets/whale/Ya1.mp3");
  var releaseAudio = new Audio("assets/whale/Ya2.mp3");
  pressAudio.preload = "auto";
  releaseAudio.preload = "auto";
  pressAudio.volume = SOUND_VOLUME;
  releaseAudio.volume = SOUND_VOLUME;

  function playAudio(audio) {
    try {
      audio.currentTime = 0;
      var p = audio.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } catch (e) {}
  }

  // ---------- QQ 弹弹 ----------
  var SQUISH = "scaleY(0.88) scaleX(1.05)";
  var pressing = false;

  function pressDown() {
    pressing = true;
    body.style.transform = SQUISH;
    playAudio(pressAudio);
  }

  function pressUp() {
    pressing = false;
    body.style.transform = "";
    playAudio(releaseAudio);
  }

  // ---------- 位置 ----------
  var POS_KEY = "present2u-whale-pos-v2";
  var pos = { left: 0, top: 0 };

  function loadPos() {
    try {
      return JSON.parse(localStorage.getItem(POS_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function savePos(left, top) {
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ left: left, top: top }));
    } catch (e) {}
  }

  function viewport() {
    return { w: window.innerWidth, h: window.innerHeight };
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function setFlipped(flip) {
    root.classList.toggle("left", !!flip);
  }

  function express(left, top) {
    pos.left = left;
    pos.top = top;
    root.style.right = "auto";
    root.style.bottom = "auto";
    root.style.left = left + "px";
    root.style.top = top + "px";
  }

  function initPosition() {
    var saved = loadPos();
    var vp = viewport();
    var w = root.offsetWidth || 220;
    var h = root.offsetHeight || 220;
    var rightGap = vp.w < 700 ? 8 : 12;
    var bottomGap = vp.h < 600 ? 8 : 10;
    var maxLeft = Math.max(0, vp.w - w - rightGap);
    var maxTop = Math.max(0, vp.h - h - bottomGap);
    if (saved && typeof saved.left === "number" && typeof saved.top === "number") {
      express(clamp(saved.left, 0, maxLeft), clamp(saved.top, 0, maxTop));
    } else {
      express(maxLeft, maxTop);
    }
    setFlipped(pos.left <= 1);
  }

  // ---------- 拖动 + 吸附 ----------
  var drag = null;

  function onPointerDown(e) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target && e.target.closest && e.target.closest(".whale-bubble")) return;
    if (!isWhaleHit(e)) return;
    try { e.preventDefault(); e.stopPropagation(); } catch (err) {}

    var w = root.offsetWidth || 220;
    var h = root.offsetHeight || 220;
    drag = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origLeft: pos.left,
      origTop: pos.top,
      w: w,
      h: h,
      moved: false,
    };

    root.classList.add("dragging");
    pressDown();

    document.addEventListener("pointermove", onPointerMove, true);
    document.addEventListener("pointerup", onPointerUp, true);
    document.addEventListener("pointercancel", onPointerCancel, true);
  }

  function onPointerMove(e) {
    if (!drag || !drag.active) return;
    var dx = e.clientX - drag.startX;
    var dy = e.clientY - drag.startY;
    if (dx * dx + dy * dy >= 9) drag.moved = true;

    var vp = viewport();
    var left = clamp(drag.origLeft + dx, 0, Math.max(0, vp.w - drag.w));
    var top = clamp(drag.origTop + dy, 0, Math.max(0, vp.h - drag.h));
    express(left, top);
  }

  function finishDrag(e, allowClick) {
    if (!drag || !drag.active) return;
    var wasMoved = drag.moved;

    drag.active = false;
    document.removeEventListener("pointermove", onPointerMove, true);
    document.removeEventListener("pointerup", onPointerUp, true);
    document.removeEventListener("pointercancel", onPointerCancel, true);
    root.classList.remove("dragging");
    pressUp();

    var vp = viewport();
    var left = pos.left;
    var top = pos.top;

    if (allowClick && !wasMoved) {
      express(left, top);
      setFlipped(left <= 1);
      savePos(left, top);
      show(randomLine());
      return;
    }

    // 自动吸附
    var isNarrow = vp.w < 700 || vp.h < 600;
    var rightGap = isNarrow ? 8 : 12;
    var bottomGap = isNarrow ? 8 : 10;
    var maxLeft = Math.max(0, vp.w - drag.w - rightGap);
    var maxTop = Math.max(0, vp.h - drag.h - bottomGap);
    if (isNarrow) {
      // 手机/窄屏：直接吸到最近的边/角
      var leftDist = left;
      var rightDist = Math.max(0, maxLeft - left);
      var topDist = top;
      var bottomDist = Math.max(0, maxTop - top);
      left = leftDist <= rightDist ? 0 : maxLeft;
      top = topDist <= bottomDist ? 0 : maxTop;
    } else {
      // 桌面：四边四分之一吸附
      var centerX = left + drag.w / 2;
      var centerY = top + drag.h / 2;
      if (centerX < vp.w / 4) {
        left = 0;
      } else if (centerX > vp.w * 3 / 4) {
        left = maxLeft;
      }
      if (centerY < vp.h / 4) {
        top = 0;
      } else if (centerY > vp.h * 3 / 4) {
        top = maxTop;
      }
    }

    express(left, top);
    setFlipped(left <= 1);
    savePos(left, top);
  }

  function onPointerUp(e) {
    try { if (isWhaleHit(e)) { e.preventDefault(); e.stopPropagation(); } } catch (err) {}
    finishDrag(e, true);
  }

  function onPointerCancel(e) {
    finishDrag(e, false);
  }

  document.addEventListener("pointerdown", onPointerDown, true);
  function touchPoint(e) {
    var t = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (t && typeof t.clientX === "number" && typeof t.clientY === "number") {
      return { clientX: t.clientX, clientY: t.clientY };
    }
    return null;
  }

  document.addEventListener("touchstart", function (e) {
    var p = touchPoint(e);
    if (p && isWhaleHit(p)) {
      try { e.preventDefault(); } catch (err) {}
    }
  }, { passive: false, capture: true });
  document.addEventListener("click", function (e) {
    if (isWhaleHit(e)) {
      try { e.preventDefault(); e.stopPropagation(); } catch (err) {}
    }
  }, true);

  // ---------- 气泡 ----------
  var timer = null;

  function show(text) {
    textEl.textContent = text;
    bubble.classList.add("show");
    if (timer) clearTimeout(timer);
    timer = setTimeout(hide, 5000);
  }

  function hide() {
    bubble.classList.remove("show");
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function randomLine() {
    return lines[Math.floor(Math.random() * lines.length)];
  }

  // 偶尔自己冒个泡
  setInterval(function () {
    if (Math.random() < 0.3) show(randomLine());
  }, 20000);

  // ---------- 启动 ----------
  initPosition();
})();
