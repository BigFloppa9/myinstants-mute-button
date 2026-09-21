// ==UserScript==
// @name         Myinstants MUTE Button
// @name:en      Myinstants MUTE Button
// @namespace    http://tampermonkey.net/
// @version      1.2.0
// @description  Кнопка мгновенной остановки звука на Myinstants + удаление дублей кнопок + регулятор громкости (громкость: Kamikaze, https://greasyfork.org/en/scripts/465425-adjust-instant-buttons-sound-volume-myinstants)
// @description:en Instant sound stop button for Myinstants + duplicate button removal + volume control (volume feature by Kamikaze, https://greasyfork.org/en/scripts/465425-adjust-instant-buttons-sound-volume-myinstants)
// @author       BigFloppa9
// @license      MIT
// @match        https://www.myinstants.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// ==/UserScript==

/*
 * Код открытый - смотри, изучай, используй сколько хочешь.
 * Автор: BigFloppa9 - https://github.com/BigFloppa9/myinstants-mute-button
 * Публикуешь свою версию - укажи автора :)
 */

(function () {
  'use strict';

  const SPRITE_URL = 'https://www.myinstants.com/media/images/transparent_button_small_sprite.png';
  const SHADOW_URL = 'https://www.myinstants.com/media/images/transparent_button_small_shadow.png';

  const BASE = { w:94, h:89, bgW:86, bgH:84, mt:3, ml:3, sprTotalW:208, sprTotalH:99 };
  const SETTINGS_MIN_WIDTH = 185;

  const DEF = { btnColor:'#c0392b', btnText:'MUTE', hotkey:'q',
                fixedSize:false, posXRatio:1.0, posYRatio:0.0, collapsed:false,
                volume:0.5, volStep:0.05 };
  const load = k => { const v = GM_getValue(k,null); return v===null ? DEF[k] : v; };
  const save = (k,v) => GM_setValue(k,v);
  const cfg = {};
  Object.keys(DEF).forEach(k => cfg[k] = load(k));

  const isRu = ((navigator.language || navigator.userLanguage || 'en') + '')
    .toLowerCase().startsWith('ru');
  const T = isRu ? {
    settingsTitle: 'Настройки',
    colorLabel:    'Цвет кнопки',
    stepLabel:     'Шаг громкости',
    textLabel:     'Текст кнопки',
    hotkeyLabel:   'Горячая клавиша',
    saveBtn:       'Сохранить',
  } : {
    settingsTitle: 'Settings',
    colorLabel:    'Button color',
    stepLabel:     'Volume step',
    textLabel:     'Button text',
    hotkeyLabel:   'Hotkey',
    saveBtn:       'Save',
  };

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

    #mi-body {
      padding: 6px 6px 2px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    #mi-btn-wrap {
      position: relative;
      cursor: pointer;
      flex-shrink: 0;
    }

    #mi-circle {
      position: absolute;
      border-radius: 50%;
    }

    #mi-sprite {
      position: absolute;
      top: 0; left: 0;
      background-repeat: no-repeat;
      border: 0;
      background-color: transparent;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    #mi-shadow {
      display: block;
      background-repeat: no-repeat;
      background-color: transparent;
      flex-shrink: 0;
    }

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
    .mi-col { display: flex; flex-direction: column; gap: 3px; margin-bottom: 7px; }
    .mi-col label { font-size: 11px; color: rgba(255,255,255,0.55); }
    .mi-row { display: flex; gap: 10px; margin-bottom: 7px; }
    .mi-row .mi-subcol { display: flex; flex-direction: column; gap: 3px; }
    .mi-row .mi-subcol label { font-size: 11px; color: rgba(255,255,255,0.55); }
    .mi-subcol-grow { flex: 1; }
    .mi-col input[type=color],
    .mi-row input[type=color] {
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
    #mi-cfg-volstep {
      width:100%; box-sizing:border-box;
      background: rgb(17,17,20);
      border:1px solid rgba(255,255,255,0.13); border-radius:4px;
      color:#fff; font-size:11px; padding:3px 6px; outline:none;
      cursor:pointer;
    }
    #mi-cfg-volstep:focus { border-color:rgba(255,255,255,0.35); }
    #mi-cfg-volstep option {
      background: rgb(17,17,20);
      color: #fff;
    }
    #mi-cfg-volstep option:checked,
    #mi-cfg-volstep option:hover {
      background: rgb(34,34,37);
    }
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

    .mi-persistent-vol {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 8px 0;
      box-sizing: border-box;
    }
    .mi-persistent-vol input[type=range] {
      flex: 1;
      cursor: pointer;
      height: 3px;
    }
    .mi-persistent-vol span {
      font-size: 9px;
      color: rgba(255,255,255,0.4);
      width: 28px;
      text-align: right;
      flex-shrink: 0;
    }
    .mi-credit {
      margin-top: 8px;
      font-size: 9px;
      color: rgba(255,255,255,0.25);
      text-align: center;
    }
    .mi-credit a {
      color: rgba(255,255,255,0.4);
      text-decoration: none;
    }
    .mi-credit a:hover { color: rgba(255,255,255,0.7); text-decoration: underline; }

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
      <div id="mi-persistent-vol" class="mi-persistent-vol">
        <input type="range" id="mi-vol-mini" min="0" max="1" step="0.05">
        <span id="mi-vol-mini-value">50%</span>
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
        <h3>${T.settingsTitle}</h3>
        <div class="mi-row">
          <div class="mi-subcol">
            <label>${T.colorLabel}</label>
            <input type="color" id="mi-cfg-color">
          </div>
          <div class="mi-subcol mi-subcol-grow">
            <label>${T.stepLabel}</label>
            <select id="mi-cfg-volstep">
              <option value="1">1</option>
              <option value="5">5</option>
              <option value="10">10</option>
            </select>
          </div>
        </div>
        <div class="mi-col">
          <label>${T.textLabel}</label>
          <input type="text" id="mi-cfg-text" maxlength="12">
        </div>
        <div class="mi-col">
          <label>${T.hotkeyLabel}</label>
          <input type="text" id="mi-hk-col" readonly>
        </div>
        <button id="mi-save">${T.saveBtn}</button>
        <div class="mi-credit">Volume by: <a href="https://greasyfork.org/en/scripts/465425-adjust-instant-buttons-sound-volume-myinstants" target="_blank" rel="noopener">Kamikaze</a></div>
        <div class="mi-credit">By: <a href="https://github.com/BigFloppa9" target="_blank" rel="noopener">Bigfloppa9</a></div>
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
  const volMini       = document.getElementById('mi-vol-mini');
  const volMiniValue  = document.getElementById('mi-vol-mini-value');
  const volStepInput  = document.getElementById('mi-cfg-volstep');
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

    applyFrameWidth();
  }

  function applyFrameWidth() {
    const target = Math.max(BASE.w * getScale() + 14, SETTINGS_MIN_WIDTH);
    frame.style.width = target + 'px';
  }

  function applyAppearance() {
    circle.style.backgroundColor = cfg.btnColor;
    linkText.textContent = cfg.btnText || 'MUTE';
    volMini.style.accentColor  = cfg.btnColor;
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

  function applyVolume() {
    if (uw.audio) {
      try { uw.audio.volume = cfg.volume; } catch(e) {}
    }
  }

  function applyStep() {
    volMini.step = cfg.volStep || 0.05;
  }

  function syncVolumeUI() {
    volMini.value = cfg.volume;
    volMiniValue.textContent = Math.round(cfg.volume * 100) + '%';
  }

  function watchAudioForVolume() {
    if (uw.audio) { applyVolume(); return; }
    const obs = new MutationObserver(() => {
      if (uw.audio) { applyVolume(); obs.disconnect(); }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), 8000);
  }
  watchAudioForVolume();

  document.addEventListener('click', () => {
    setTimeout(applyVolume, 50);
  }, true);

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
    applyStep();
    syncVolumeUI();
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

  const STEP_OPTIONS = [1, 5, 10];
  const nearestStepOption = pct =>
    STEP_OPTIONS.reduce((a, b) => (Math.abs(b - pct) < Math.abs(a - pct) ? b : a));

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

  let settingsOpenBeforeCollapse = false;
  let gearOpenedFromCollapsed = false;

  function populateSettingsFields() {
    cfgColor.value = cfg.btnColor;
    cfgText.value = cfg.btnText;
    hkInput.value = cfg.hotkey.toUpperCase();
    hkInput.classList.remove('listening');
    volStepInput.value = String(nearestStepOption(Math.round((cfg.volStep || 0.05) * 100)));
    syncVolumeUI();
  }

  function collapseWidget() {
    settingsOpenBeforeCollapse = settingsBox.style.display !== 'none';
    cfg.collapsed = true;
    body.style.display = 'none';
    settingsBox.style.display = 'none';
    colBtn.textContent = '+';
    save('collapsed', cfg.collapsed);
    applyFrameWidth();
    requestAnimationFrame(savePos);
  }

  function expandWidget(withSettings) {
    cfg.collapsed = false;
    body.style.display = '';
    colBtn.textContent = '−';
    if (withSettings) {
      populateSettingsFields();
      settingsBox.style.display = 'block';
    } else {
      settingsBox.style.display = 'none';
    }
    save('collapsed', cfg.collapsed);
    applyFrameWidth();
    requestAnimationFrame(savePos);
  }

  colBtn.addEventListener('click', () => {
    if (cfg.collapsed) {
      expandWidget(settingsOpenBeforeCollapse);
    } else {
      collapseWidget();
    }
  });

  gearBtn.addEventListener('click', () => {
    if (cfg.collapsed) {
      gearOpenedFromCollapsed = true;
      expandWidget(true);
      return;
    }
    const open = settingsBox.style.display !== 'none';
    if (open && gearOpenedFromCollapsed) {
      gearOpenedFromCollapsed = false;
      collapseWidget();
      return;
    }
    if (open) {
      settingsBox.style.display = 'none';
    } else {
      populateSettingsFields();
      settingsBox.style.display = 'block';
    }
    applyFrameWidth();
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

  volMini.addEventListener('input', () => {
    cfg.volume = parseFloat(volMini.value);
    syncVolumeUI();
    applyVolume();
    save('volume', cfg.volume);
  });

  volStepInput.addEventListener('change', () => {
    const s = parseInt(volStepInput.value, 10) || 5;
    cfg.volStep = s / 100;
    save('volStep', cfg.volStep);
    applyStep();
  });

  saveBtn.addEventListener('click', () => {
    cfg.btnColor  = cfgColor.value;
    cfg.btnText   = cfgText.value.trim() || 'MUTE';
    cfg.hotkey    = (hkInput.value||'q').toLowerCase();
    const vs = parseInt(volStepInput.value, 10) || 5;
    cfg.volStep   = vs / 100;
    Object.keys(cfg).forEach(k => save(k, cfg[k]));
    applyAppearance();
    applyStep();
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

  function normalizeHref(href) {
    try {
      const u = new URL(href, location.origin);
      return u.origin + u.pathname;
    } catch (e) {
      return href.split('?')[0];
    }
  }

  function dedupeInstants() {
    const seen = new Set();
    document.querySelectorAll('.instant').forEach(block => {
      const link = block.querySelector('.instant-link');
      if (!link || !link.href) return;
      const key = normalizeHref(link.href);
      if (seen.has(key)) {
        block.remove();
      } else {
        seen.add(key);
      }
    });
  }

  dedupeInstants();
  let dedupeTimer = null;
  const dedupeObserver = new MutationObserver(() => {
    clearTimeout(dedupeTimer);
    dedupeTimer = setTimeout(dedupeInstants, 200);
  });
  const instantsContainer = document.querySelector('.instants') || document.body;
  dedupeObserver.observe(instantsContainer, { childList: true, subtree: true });

})();