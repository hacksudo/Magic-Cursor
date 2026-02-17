// ===============================
// Cursor + FX (Snow + Stars + Skull + Glow Trail)
// Click toolbar icon to toggle ON/OFF & cycle cursors
// ===============================

// 12 custom SVG cursors (no icons needed)
const CURSORS = [
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,24 6,18 12,30 16,28 10,16 20,16' fill='red' stroke='black' stroke-width='1'/></svg>") 0 0, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,28 20,14' fill='deepskyblue'/></svg>") 0 0, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><line x1='16' y1='0' x2='16' y2='32' stroke='lime' stroke-width='2'/><line x1='0' y1='16' x2='32' y2='16' stroke='lime' stroke-width='2'/></svg>") 16 16, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><circle cx='16' cy='16' r='10' fill='purple'/></svg>") 16 16, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,24 8,16 12,30 18,28 12,14 24,14' fill='lime'/></svg>") 0 0, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='16,0 32,16 16,32 0,16' fill='gold'/></svg>") 16 16, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><circle cx='16' cy='16' r='4' fill='hotpink'/></svg>") 16 16, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='10,0 22,0 14,14 24,14 8,32 12,18 4,18' fill='cyan'/></svg>") 8 8, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><rect x='6' y='6' width='20' height='20' fill='orange'/></svg>") 16 16, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,26 10,18 14,30 18,28 12,16 26,16' fill='white'/></svg>") 0 0, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,24 6,18 12,30 16,28 10,16 20,16' fill='black' stroke='white' stroke-width='1'/></svg>") 0 0, auto`,
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><polygon points='0,0 0,24 6,18 12,30 16,28 10,16 20,16' fill='yellow' stroke='black' stroke-width='1'/></svg>") 0 0, auto`
];

let idxByTab = new Map();

// CSS injected for cursor
function cursorCSS(cursorValue) {
  return `
    :root, * { cursor: ${cursorValue} !important; }
  `;
}

// JS injected for FX overlay
function effectsJS(enable) {
  // NOTE: This string is executed inside the web page context.
  return `
(() => {
  const ROOT_ID = "__cursor_magic_fx_root__";
  const STYLE_ID = "__cursor_magic_fx_style__";

  function removeFX() {
    const r = document.getElementById(ROOT_ID);
    if (r) r.remove();
    const s = document.getElementById(STYLE_ID);
    if (s) s.remove();
    window.__cursorMagicFxEnabled = false;
  }

  if (!${enable}) {
    removeFX();
    return;
  }

  if (window.__cursorMagicFxEnabled) return;
  window.__cursorMagicFxEnabled = true;

  // --- Styles ---
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = \`
    #\${ROOT_ID}{
      position: fixed;
      inset: 0;
      z-index: 2147483647;
      pointer-events: none;
      overflow: hidden;
    }

    /* Snow */
    .cm-snow{
      position: absolute;
      top: -10vh;
      width: var(--sz);
      height: var(--sz);
      border-radius: 50%;
      opacity: 0.95;
      background: radial-gradient(circle at 30% 30%, #fff, rgba(255,255,255,0.15));
      filter: drop-shadow(0 0 6px rgba(255,255,255,0.35));
      left: var(--x);
      animation: cm-fall var(--dur) linear infinite;
      transform: translate3d(0,0,0);
    }
    @keyframes cm-fall{
      0%   { transform: translate3d(0, -10vh, 0); }
      100% { transform: translate3d(var(--drift), 110vh, 0); }
    }

    /* Stars */
    .cm-star{
      position: absolute;
      left: var(--x);
      top: var(--y);
      width: var(--sz);
      height: var(--sz);
      opacity: 0.85;
      filter: drop-shadow(0 0 10px rgba(180,255,220,0.55));
      animation: cm-twinkle var(--dur) ease-in-out infinite;
    }
    .cm-star::before{
      content: "✦";
      display: block;
      font-size: calc(var(--sz) * 1.7);
      line-height: 1;
      color: rgba(190,255,220,0.95);
    }
    @keyframes cm-twinkle{
      0%,100% { transform: scale(0.7) rotate(0deg); opacity: 0.25; }
      50%     { transform: scale(1.25) rotate(15deg); opacity: 0.95; }
    }

    /* Mouse glow aura */
    .cm-aura{
      position:absolute;
      width: 20px;
      height: 20px;
      border-radius: 999px;
      background: radial-gradient(circle, rgba(120,255,180,0.75), rgba(120,255,180,0.0) 70%);
      filter: blur(1px);
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    }

    /* Skull follower */
    .cm-skull{
      position: absolute;
      width: 28px;
      height: 28px;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 0 12px rgba(120,255,180,0.55));
      opacity: 0.95;
    }
    .cm-skull::before{
      content: "☠";
      display:block;
      font-size: 26px;
      color: rgba(190,255,220,0.95);
      text-shadow: 0 0 10px rgba(120,255,180,0.65);
    }
    .cm-skull{
      animation: cm-skullPulse 1.2s ease-in-out infinite;
    }
    @keyframes cm-skullPulse{
      0%,100% { transform: translate(-50%, -50%) scale(0.95); }
      50%     { transform: translate(-50%, -50%) scale(1.12); }
    }
  \`;
  document.documentElement.appendChild(style);

  // --- Root overlay ---
  const root = document.createElement("div");
  root.id = ROOT_ID;
  document.documentElement.appendChild(root);

  // --- Create snow ---
  const snowCount = 55;
  for (let i = 0; i < snowCount; i++) {
    const flake = document.createElement("div");
    flake.className = "cm-snow";
    const sz = (Math.random() * 3 + 2).toFixed(2) + "px";
    const x = (Math.random() * 100).toFixed(2) + "vw";
    const dur = (Math.random() * 6 + 6).toFixed(2) + "s";
    const drift = (Math.random() * 120 - 60).toFixed(2) + "px";
    flake.style.setProperty("--sz", sz);
    flake.style.setProperty("--x", x);
    flake.style.setProperty("--dur", dur);
    flake.style.setProperty("--drift", drift);
    flake.style.animationDelay = (-Math.random() * 10).toFixed(2) + "s";
    root.appendChild(flake);
  }

  // --- Create stars ---
  const starCount = 20;
  for (let i = 0; i < starCount; i++) {
    const st = document.createElement("div");
    st.className = "cm-star";
    st.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "vw");
    st.style.setProperty("--y", (Math.random() * 80).toFixed(2) + "vh");
    st.style.setProperty("--sz", (Math.random() * 10 + 6).toFixed(2) + "px");
    st.style.setProperty("--dur", (Math.random() * 2 + 1.2).toFixed(2) + "s");
    st.style.animationDelay = (-Math.random() * 3).toFixed(2) + "s";
    root.appendChild(st);
  }

  // --- Mouse aura + skull follower ---
  const aura = document.createElement("div");
  aura.className = "cm-aura";
  root.appendChild(aura);

  const skull = document.createElement("div");
  skull.className = "cm-skull";
  root.appendChild(skull);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let sx = targetX, sy = targetY;

  function onMove(e){
    targetX = e.clientX;
    targetY = e.clientY;

    aura.style.left = targetX + "px";
    aura.style.top  = targetY + "px";
  }

  window.addEventListener("mousemove", onMove, { passive: true });

  // Smooth follow for skull (motion animation)
  function tick(){
    sx += (targetX - sx) * 0.18;
    sy += (targetY - sy) * 0.18;
    skull.style.left = sx + "px";
    skull.style.top  = sy + "px";
    window.__cursorMagicFxRaf = requestAnimationFrame(tick);
  }
  window.__cursorMagicFxRaf = requestAnimationFrame(tick);

  // Cleanup hook
  window.__cursorMagicFxCleanup = () => {
    window.removeEventListener("mousemove", onMove);
    if (window.__cursorMagicFxRaf) cancelAnimationFrame(window.__cursorMagicFxRaf);
    delete window.__cursorMagicFxCleanup;
  };

})();
`;
}

// Toggle state per tab
let fxEnabledByTab = new Map();

browser.browserAction.onClicked.addListener(async (tab) => {
  try {
    if (!tab || !tab.id) return;
    const tabId = tab.id;

    // toggle FX
    const enabled = !(fxEnabledByTab.get(tabId) === true);
    fxEnabledByTab.set(tabId, enabled);

    // cycle cursor always (even if FX off, cursor still changes)
    const prev = idxByTab.get(tabId) ?? 0;
    const next = (prev + 1) % CURSORS.length;
    idxByTab.set(tabId, next);

    await browser.tabs.insertCSS(tabId, { code: cursorCSS(CURSORS[next]) });
    await browser.tabs.executeScript(tabId, { code: effectsJS(enabled) });

    await browser.browserAction.setTitle({
      tabId,
      title: `Cursor FX: ${enabled ? "ON" : "OFF"} | Style ${next + 1}/${CURSORS.length}`
    });

  } catch (err) {
    console.log("Cursor/FX error:", err);
  }
});

browser.tabs.onRemoved.addListener((tabId) => {
  idxByTab.delete(tabId);
  fxEnabledByTab.delete(tabId);
});
