// ==UserScript==
// @name         Myinstants MUTE Button
// @name:en      Myinstants MUTE Button
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Кнопка мгновенной остановки звука на Myinstants
// @description:en Instant sound stop button for Myinstants
// @author       BigFloppa9
// @license      MIT
// @match        https://www.myinstants.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  const SPRITE_URL = 'data:image/png;base64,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';
  const SHADOW_URL = 'data:image/png;base64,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';

  const BASE = { w:94, h:89, bgW:86, bgH:84, mt:3, ml:3, sprTotalW:208, sprTotalH:99 };

  const DEF = { btnColor:'#c0392b', btnText:'MUTE', hotkey:'q',
                fixedSize:false, posXRatio:1.0, posYRatio:0.0, collapsed:false };
  const load = k => { const v = GM_getValue(k,null); return v===null ? DEF[k] : v; };
  const save = (k,v) => GM_setValue(k,v);
  const cfg = {};
  Object.keys(DEF).forEach(k => cfg[k] = load(k));

  const styleEl = document.createElement('style');
  styleEl.textContent = `
    #mi-root {
      position: fixed;
      z-index: 2147483647;
      user-select: none;
      font-family: 'Segoe UI', Arial, sans-serif;
    }
    #mi-frame {
      background: #1a1a1f;
      border: 1.5px solid rgba(255,255,255,0.13);
      border-radius: 8px;
      box-shadow: 0 6px 28px rgba(0,0,0,0.7);
      overflow: visible;
    }
    /* Шапка */
    #mi-bar {
      display: flex;
      align-items: center;
      padding: 4px 6px;
      cursor: grab;
      background: rgba(255,255,255,0.05);
      border-bottom: 1px solid rgba(255,255,255,0.07);
      border-radius: 7px 7px 0 0;
      gap: 4px;
      box-sizing: border-box;
    }
    #mi-bar:active { cursor: grabbing; }
    #mi-gear {
      width: 14px; height: 14px;
      flex-shrink: 0; cursor: pointer;
      opacity: 0.5; color: #fff;
      transition: opacity .2s, transform .3s;
    }
    #mi-gear:hover { opacity: 1; transform: rotate(70deg); }
    #mi-bar-label {
      flex: 1; font-size: 9px;
      color: rgba(255,255,255,0.25);
      letter-spacing: .07em; text-align: center;
      pointer-events: none;
    }
    #mi-collapse {
      flex-shrink: 0; font-size: 15px; line-height: 1;
      color: rgba(255,255,255,0.45); cursor: pointer;
      padding: 0 1px; transition: color .15s;
    }
    #mi-collapse:hover { color: #fff; }

    /* Тело — точно как .instant на сайте */
    #mi-body {
      padding: 6px 6px 2px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    /* Обёртка кнопки — position:relative как .instant */
    #mi-btn-wrap {
      position: relative;
      cursor: pointer;
      flex-shrink: 0;
    }

    /* Слой 1: цветной круг — position:absolute, top:3, left:3 как .small-button-background */
    #mi-circle {
      position: absolute;
      border-radius: 50%;
    }

    /* Слой 2: кнопка-спрайт — position:absolute, top:0, left:0 как .small-button */
    #mi-sprite {
      position: absolute;
      top: 0; left: 0;
      background-repeat: no-repeat;
      border: 0;
      background-color: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    /* Слой 3: тень — как .small-button-shadow, стоит ПОСЛЕ спрайта в DOM как на сайте */
    #mi-shadow {
      display: block;
      background-repeat: no-repeat;
      background-color: transparent;
      flex-shrink: 0;
    }

    /* Текст под кнопкой — как .instant-link */
    #mi-link-text {
      font-size: 14px;
      text-decoration: none;
      display: block;
      line-height: 1.4em;
      text-align: center;
      color: #aaa;
      margin-top: 4px;
      word-break: break-word;
      cursor: pointer;
    }
    #mi-link-text:hover { color: #fff; }
    /* Настройки — label сверху, input снизу */
    .mi-col { display: flex; flex-direction: column; gap: 3px; margin-bottom: 7px; }
    .mi-col label { font-size: 11px; color: rgba(255,255,255,0.55); }
    .mi-col input[type=color] {
      width:26px; height:20px; padding:1px 2px;
      border:1px solid rgba(255,255,255,0.15); border-radius:3px;
      background:none; cursor:pointer;
    }
    .mi-col input[type=text] {
      width:100%; box-sizing:border-box;
      background:rgba(255,255,255,0.07);
      border:1px solid rgba(255,255,255,0.13); border-radius:4px;
      color:#fff; font-size:11px; padding:3px 6px; outline:none;
    }
    .mi-col input[type=text]:focus { border-color:rgba(255,255,255,0.35); }
    #mi-hk-col {
      width:100%; box-sizing:border-box;
      background:rgba(255,255,255,0.07);
      border:1px solid rgba(255,255,255,0.13); border-radius:4px;
      color:#fff; font-size:11px; padding:3px 6px;
      outline:none; cursor:pointer; text-align:left;
    }
    #mi-hk-col.listening {
      border-color:#e74c3c;
      animation: mi-pulse .65s infinite alternate;
    }

    /* Настройки */
    #mi-settings {
      border-top: 1px solid rgba(255,255,255,0.07);
      padding: 9px 9px 7px;
      background: #111114;
      border-radius: 0 0 7px 7px;
      box-sizing: border-box;
    }
    #mi-settings h3 {
      margin: 0 0 7px; font-size: 9px;
      color: rgba(255,255,255,0.35);
      letter-spacing: .1em; text-transform: uppercase;
    }

    @keyframes mi-pulse {
      from { box-shadow: none; }
      to   { box-shadow: 0 0 0 3px rgba(231,76,60,0.45); }
    }
    #mi-save {
      display:block; width:100%; margin-top:6px; padding:4px 0;
      background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.13);
      border-radius:4px; color:rgba(255,255,255,0.6);
      font-size:10px; letter-spacing:.08em; text-transform:uppercase;
      cursor:pointer; transition:background .15s;
    }
    #mi-save:hover { background:rgba(255,255,255,0.15); color:#fff; }

    /* Flash при нажатии мьют */
    @keyframes mi-mute-flash {
      0%   { opacity:1; }
      35%  { opacity:0.2; }
      100% { opacity:1; }
    }
    .mi-flash { animation: mi-mute-flash .3s ease-out; }
  `;
  document.head.appendChild(styleEl);

  const root = document.createElement('div');
  root.id = 'mi-root';
  root.innerHTML = `
    <div id="mi-frame">
      <div id="mi-bar">
        <svg id="mi-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06
            a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09
            A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83
            l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09
            A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83
            l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09
            a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83
            l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09
            a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
        <span id="mi-bar-label">mute</span>
        <span id="mi-collapse">−</span>
      </div>
      <div id="mi-body">
        <div id="mi-btn-wrap">
          <div id="mi-circle"></div>
          <div id="mi-sprite"></div>
          <div id="mi-shadow"></div>
        </div>
        <span id="mi-link-text">MUTE</span>
      </div>
      <div id="mi-settings" style="display:none">
        <h3>Настройки</h3>
        <div class="mi-col">
          <label>Цвет кнопки</label>
          <input type="color" id="mi-cfg-color">
        </div>
        <div class="mi-col">
          <label>Текст кнопки</label>
          <input type="text" id="mi-cfg-text" maxlength="12">
        </div>
        <div class="mi-col">
          <label>Горячая клавиша</label>
          <input type="text" id="mi-hk-col" readonly>
        </div>
        <button id="mi-save">Сохранить</button>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const frame       = document.getElementById('mi-frame');
  const bar         = document.getElementById('mi-bar');
  const wrap        = document.getElementById('mi-btn-wrap');
  const circle      = document.getElementById('mi-circle');
  const sprite      = document.getElementById('mi-sprite');
  const shadowEl    = document.getElementById('mi-shadow');
  const linkText    = document.getElementById('mi-link-text');
  const colBtn      = document.getElementById('mi-collapse');
  const gearBtn     = document.getElementById('mi-gear');
  const body        = document.getElementById('mi-body');
  const settingsBox = document.getElementById('mi-settings');
  const cfgColor    = document.getElementById('mi-cfg-color');
  const cfgText     = document.getElementById('mi-cfg-text');
  const hkInput     = document.getElementById('mi-hk-col');
  const saveBtn     = document.getElementById('mi-save');

  function getScale() {
    const el = document.querySelector('.small-button-shadow') ||
               document.querySelector('.small-button');
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width > 5) return r.width / BASE.w;
    }
    return 1.0;
  }

  function applySize() {
    const sc = getScale();
    const w   = BASE.w   * sc;
    const h   = BASE.h   * sc;
    const bgW = BASE.bgW * sc;
    const bgH = BASE.bgH * sc;
    const mt  = BASE.mt  * sc;
    const ml  = BASE.ml  * sc;

    wrap.style.width  = w + 'px';
    wrap.style.height = h + 'px';

    circle.style.width  = bgW + 'px';
    circle.style.height = bgH + 'px';
    circle.style.top    = mt  + 'px';
    circle.style.left   = ml  + 'px';

    sprite.style.width  = w + 'px';
    sprite.style.height = h + 'px';
    const sprW = BASE.sprTotalW * sc;
    const sprH = BASE.sprTotalH * sc;
    sprite.style.backgroundSize = sprW + 'px ' + sprH + 'px';
    const sx = 5 * sc;
    const sy = 5 * sc;
    sprite.dataset.sx1 = sx;
    sprite.dataset.sy1 = sy;
    sprite.dataset.sx2 = 109 * sc;
    sprite.dataset.sy2 = sy;
    sprite.style.backgroundImage    = 'url(' + SPRITE_URL + ')';
    sprite.style.backgroundPosition = '-' + sx + 'px -' + sy + 'px';

    shadowEl.style.width  = w + 'px';
    shadowEl.style.height = h + 'px';
    shadowEl.style.backgroundImage = 'url(' + SHADOW_URL + ')';
    shadowEl.style.backgroundSize  = w + 'px ' + h + 'px';

    frame.style.width = (w + 14) + 'px';
  }

  function applyAppearance() {
    circle.style.backgroundColor = cfg.btnColor;
    linkText.textContent = cfg.btnText || 'MUTE';
    applySize();
  }

  wrap.addEventListener('mousedown', () => {
    sprite.style.backgroundPosition =
      '-' + sprite.dataset.sx2 + 'px -' + sprite.dataset.sy2 + 'px';
  });
  document.addEventListener('mouseup', () => {
    sprite.style.backgroundPosition =
      '-' + sprite.dataset.sx1 + 'px -' + sprite.dataset.sy1 + 'px';
  });

  const uw = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

  function muteAll(withAnim) {
    const au = uw.audio;
    if (au) {
      try { au.pause(); au.currentTime = 0; } catch(e) {}
      try { uw.canPause = false; } catch(e) {}
    }
    document.querySelectorAll('audio,video').forEach(el => {
      try { el.pause(); el.currentTime = 0; } catch(e) {}
    });
    if (withAnim) {
      sprite.style.backgroundPosition =
        '-' + sprite.dataset.sx2 + 'px -' + sprite.dataset.sy2 + 'px';
      setTimeout(() => {
        sprite.style.backgroundPosition =
          '-' + sprite.dataset.sx1 + 'px -' + sprite.dataset.sy1 + 'px';
      }, 150);
    }
    wrap.classList.remove('mi-flash');
    void wrap.offsetWidth;
    wrap.classList.add('mi-flash');
  }

  wrap.addEventListener('click', () => muteAll(false));

  function applyPos() {
    const fw = root.offsetWidth  || 110;
    const fh = root.offsetHeight || 130;
    const x = Math.max(0, Math.min(Math.round(cfg.posXRatio * (window.innerWidth  - fw)), window.innerWidth  - fw));
    const y = Math.max(0, Math.min(Math.round(cfg.posYRatio * (window.innerHeight - fh)), window.innerHeight - fh));
    root.style.left = x + 'px';
    root.style.top  = y + 'px';
  }
  function savePos() {
    const fw = root.offsetWidth || 110;
    const fh = root.offsetHeight || 130;
    const px = parseInt(root.style.left) || 0;
    const py = parseInt(root.style.top)  || 0;
    const dw = window.innerWidth  - fw;
    const dh = window.innerHeight - fh;
    cfg.posXRatio = dw > 0 ? Math.max(0, Math.min(1, px/dw)) : 1;
    cfg.posYRatio = dh > 0 ? Math.max(0, Math.min(1, py/dh)) : 0;
    save('posXRatio', cfg.posXRatio);
    save('posYRatio', cfg.posYRatio);
  }

  requestAnimationFrame(() => {
    applyAppearance();
    applyPos();
    if (cfg.collapsed) {
      body.style.display = 'none';
      colBtn.textContent = '+';
    }
  });

  window.addEventListener('resize', () => { applySize(); applyPos(); });
  window.addEventListener('load',   () => { applySize(); applyPos(); });

  const codeToKey = code => {
    const m = code.match(/^(?:Key([A-Z])|Digit(\d))$/);
    return m ? (m[1]||m[2]).toLowerCase() : null;
  };

  const isInputActive = (doc) => {
    const tag = (doc.activeElement||{}).tagName||'';
    return ['INPUT','TEXTAREA'].includes(tag.toUpperCase()) ||
           !!(doc.activeElement||{}).isContentEditable;
  };

  const handleKey = (e, doc) => {
    if (isInputActive(doc)) return;
    const k = codeToKey(e.code);
    if (k && k === cfg.hotkey.toLowerCase()) {
      e.preventDefault();
      muteAll(true);
    }
  };

  document.addEventListener('keydown', e => handleKey(e, document));
  if (uw.document && uw.document !== document) {
    uw.document.addEventListener('keydown', e => handleKey(e, uw.document));
  }

  let drag=false, ox=0, oy=0;
  bar.addEventListener('mousedown', e => {
    if (e.target.closest('#mi-gear') || e.target===colBtn) return;
    drag=true;
    ox = e.clientX - parseInt(root.style.left||0);
    oy = e.clientY - parseInt(root.style.top||0);
    e.preventDefault();
  });
  document.addEventListener('mousemove', e => {
    if (!drag) return;
    const fw=root.offsetWidth, fh=root.offsetHeight;
    root.style.left = Math.max(0, Math.min(e.clientX-ox, window.innerWidth -fw)) + 'px';
    root.style.top  = Math.max(0, Math.min(e.clientY-oy, window.innerHeight-fh)) + 'px';
  });
  document.addEventListener('mouseup', () => { if(drag){drag=false; savePos();} });

  colBtn.addEventListener('click', () => {
    cfg.collapsed = !cfg.collapsed;
    body.style.display = cfg.collapsed ? 'none' : '';
    if (cfg.collapsed) settingsBox.style.display = 'none';
    colBtn.textContent = cfg.collapsed ? '+' : '−';
    save('collapsed', cfg.collapsed);
    requestAnimationFrame(savePos);
  });

  gearBtn.addEventListener('click', () => {
    const open = settingsBox.style.display !== 'none';
    if (open) {
      settingsBox.style.display = 'none';
    } else {
      cfgColor.value   = cfg.btnColor;
      cfgText.value    = cfg.btnText;
      hkInput.value    = cfg.hotkey.toUpperCase();
      hkInput.classList.remove('listening');
      if (cfg.collapsed) body.style.display = '';
      settingsBox.style.display = 'block';
    }
    requestAnimationFrame(savePos);
  });

  const FORBIDDEN_CODES = new Set([
    'Tab','Enter','Escape','ShiftLeft','ShiftRight','ControlLeft','ControlRight',
    'AltLeft','AltRight','MetaLeft','MetaRight','CapsLock',
    'Backspace','Delete','Insert','Space',
    'ArrowUp','ArrowDown','ArrowLeft','ArrowRight',
    'Home','End','PageUp','PageDown',
    'F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12',
  ]);
  let listening = false;
  hkInput.addEventListener('click', () => {
    listening = true; hkInput.value = '…'; hkInput.classList.add('listening');
  });
  document.addEventListener('keydown', e => {
    if (!listening) return;
    e.preventDefault(); e.stopPropagation();
    if (FORBIDDEN_CODES.has(e.code) || FORBIDDEN_CODES.has(e.key)) return;
    const k = codeToKey(e.code);
    if (!k) return;
    hkInput.value = k.toUpperCase();
    hkInput.classList.remove('listening');
    listening = false;
  }, true);

  saveBtn.addEventListener('click', () => {
    cfg.btnColor  = cfgColor.value;
    cfg.btnText   = cfgText.value.trim() || 'MUTE';
    cfg.hotkey    = (hkInput.value||'q').toLowerCase();
    Object.keys(cfg).forEach(k => save(k, cfg[k]));
    applyAppearance();
    settingsBox.style.display = 'none';
    if (cfg.collapsed) body.style.display = 'none';
    requestAnimationFrame(savePos);
  });

  let roTimer = null;
  const ro = new ResizeObserver(() => {
    clearTimeout(roTimer);
    roTimer = setTimeout(() => { applySize(); applyPos(); }, 80);
  });
  ro.observe(document.body);

})();