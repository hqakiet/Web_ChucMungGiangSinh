export const appStyles = "         /* Custom styles for glassmorphism, smooth animations, and custom range sliders */         html, body {             margin: 0;             padding: 0;             width: 100%;             height: 100%;             overflow: hidden;             overscroll-behavior: none;             background-color: #030917;             color: #f8fafc;             -webkit-tap-highlight-color: transparent;             user-select: none;         }          #christmas-canvas {             display: block;             width: 100%;             height: 100%;             position: fixed;             inset: 0;             z-index: 0;             cursor: crosshair;             touch-action: none;         }          /* Glassmorphism panel aesthetic */         .glass-panel {             background: rgba(8, 18, 36, 0.52);             backdrop-filter: blur(16px);             -webkit-backdrop-filter: blur(16px);             border: 1px solid rgba(255, 255, 255, 0.14);             box-shadow: 0 12px 40px -8px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12);         }          .glass-pill {             background: rgba(15, 28, 52, 0.58);             backdrop-filter: blur(12px);             -webkit-backdrop-filter: blur(12px);             border: 1px solid rgba(255, 255, 255, 0.14);         }          /* Wish fade \u0026 slide transition */         .wish-text-transition {             transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);         }          .wish-hidden {             opacity: 0;             transform: translateY(10px);         }          .wish-visible {             opacity: 1;             transform: translateY(0);         }          /* Smooth UI hide/show for Fullscreen Viewing Mode */         .ui-layer {             transition: opacity 0.45s ease, transform 0.45s ease;         }          .ui-hidden {             opacity: 0 !important;             pointer-events: none !important;             transform: translateY(14px);         }          /* Safe area \u0026 Mobile Bottom Sheet Drawer */         .pb-safe {             padding-bottom: max(0.75rem, env(safe-area-inset-bottom));         }          @media (max-width: 768px) {             #control-dock {                 position: fixed;                 left: 0;                 right: 0;                 bottom: 0;                 width: 100% !important;                 max-height: 82vh;                 overflow-y: auto;                 z-index: 50;                 padding: 1rem 1rem max(1.25rem, env(safe-area-inset-bottom));                 background: rgba(6, 15, 32, 0.94);                 backdrop-filter: blur(22px);                 -webkit-backdrop-filter: blur(22px);                 border-top: 1px solid rgba(255, 255, 255, 0.16);                 border-radius: 1.5rem 1.5rem 0 0;                 box-shadow: 0 -16px 48px rgba(0, 0, 0, 0.72);                 transform: translateY(105%);                 transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);                 pointer-events: auto;             }              #control-dock.drawer-open {                 transform: translateY(0);             }              /* Comfortable touch targets on mobile */             .touch-target {                 min-width: 44px;                 min-height: 44px;             }         }          /* Custom sleek volume slider */         input[type=\"range\"].volume-slider {             -webkit-appearance: none;             appearance: none;             background: rgba(255, 255, 255, 0.18);             height: 4px;             border-radius: 999px;             outline: none;         }          input[type=\"range\"].volume-slider::-webkit-slider-thumb {             -webkit-appearance: none;             appearance: none;             width: 13px;             height: 13px;             border-radius: 50%;             background: #fcd34d;             box-shadow: 0 0 10px rgba(252, 211, 77, 0.8);             cursor: pointer;             transition: transform 0.15s ease;         }          input[type=\"range\"].volume-slider::-webkit-slider-thumb:hover {             transform: scale(1.2);         }          /* Subtle shimmer on title */         .text-glow-gold {             text-shadow: 0 0 18px rgba(251, 191, 36, 0.45);         }          /* Custom scrollbar for mobile modals */         ::-webkit-scrollbar {             width: 5px;             height: 5px;         }         ::-webkit-scrollbar-track {             background: transparent;         }         ::-webkit-scrollbar-thumb {             background: rgba(255, 255, 255, 0.2);             border-radius: 999px;         }     ";

export const letterStyles = `
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Mali:wght@500;600&family=Patrick+Hand&family=Playfair+Display:wght@600;700&display=swap');

[hidden] { display: none !important; }
.secret-letter-button {
  min-height: 44px; height: 44px; padding: 0.55rem 0.75rem; border-radius: 0.75rem;
  display:inline-flex; align-items:center; justify-content:center; gap:.4rem;
  color:#d1fae5; cursor:pointer; transition:.2s ease;
  border-color:rgba(110,231,183,.28);
  flex:0 0 auto;
}
.secret-letter-button:hover { background:rgba(31,54,78,.82); }
.secret-letter-icon { line-height:1; font-size:.95rem; }
.secret-letter-label { font-size:.78rem; font-weight:600; white-space:nowrap; }
.secret-gate {
  position: fixed; inset: 0; z-index: 100; display: grid; place-items: center;
  padding: 1rem; background: rgba(2,6,23,.78); backdrop-filter: blur(14px);
  animation: secretGateFade .28s ease-out;
}
.secret-gate-card {
  position: relative; overflow: hidden;
  width: min(92vw, 420px); text-align: center; color: #e2e8f0;
  background:
    radial-gradient(circle at 50% -10%, rgba(252,211,77,.14), transparent 38%),
    linear-gradient(145deg, rgba(10,24,47,.98), rgba(5,13,29,.98));
  border: 1px solid rgba(252,211,77,.28);
  border-radius: 1.25rem; padding: 1.5rem 1.35rem 1.25rem;
  box-shadow: 0 24px 70px rgba(0,0,0,.58), inset 0 1px 0 rgba(255,255,255,.08);
  animation: secretCardEnter .42s cubic-bezier(.22,1,.36,1);
}
.secret-gate-card::before {
  content:""; position:absolute; inset:-80% 20% auto -20%; height:180%;
  background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.08) 50%,transparent 58%);
  transform:translateX(-55%) rotate(8deg); pointer-events:none;
  animation: secretCardShine 4.8s ease-in-out infinite;
}
.secret-gate-card.shake { animation: secretShake .38s ease-in-out; }
.secret-gate-icon {
  width:58px; height:58px; margin:0 auto .55rem; display:grid; place-items:center;
  border-radius:18px; background:linear-gradient(145deg,rgba(252,211,77,.2),rgba(110,231,183,.12));
  border:1px solid rgba(252,211,77,.26); box-shadow:0 10px 28px rgba(252,211,77,.08);
  font-size:1.65rem; animation: secretIconFloat 2.6s ease-in-out infinite;
}
.secret-gate-card h2 { margin: .65rem 0 .35rem; color: #fde68a; font-family: "Playfair Display",serif; }
.secret-gate-card p { margin: 0; color: #cbd5e1; line-height: 1.55; font-size: .86rem; }
.secret-gate-card input {
  width: 100%; box-sizing: border-box; margin: 1.1rem 0 .75rem; height: 50px;
  border-radius: .85rem; border: 1px solid rgba(255,255,255,.16);
  background: rgba(2,6,23,.72); color: white; text-align: center;
  letter-spacing: .16em; outline: none; transition:.22s ease;
}
.secret-gate-card input::placeholder { letter-spacing:.02em; }
.secret-gate-card input:focus {
  border-color:rgba(252,211,77,.82); background:rgba(2,6,23,.88);
  box-shadow:0 0 0 4px rgba(252,211,77,.09),0 12px 26px rgba(0,0,0,.18);
  transform:translateY(-1px);
}
.secret-gate-card button {
  min-height: 44px; width: 100%; border: 0; border-radius: .75rem;
  background: linear-gradient(90deg,#fcd34d,#f59e0b); color:#172033; font-weight:700; cursor:pointer;
  box-shadow:0 10px 24px rgba(245,158,11,.16); transition:.18s ease;
}
.secret-gate-card button[type="submit"]:hover { filter:brightness(1.06); transform:translateY(-1px); }
.secret-gate-card button[type="submit"]:active { transform:scale(.985); }
.secret-gate-card .gate-close {
  width: auto; margin-top: .65rem; background: transparent; color:#94a3b8; border:1px solid rgba(255,255,255,.1);
  box-shadow:none; padding:0 1rem;
}
.secret-gate-error { min-height: 1.2rem; margin-top: .5rem !important; color:#fda4af !important; }
#secret-countdown {
  margin:.8rem 0 .15rem !important; padding:.75rem .55rem; border-radius:.85rem;
  color:#fde68a !important; background:rgba(252,211,77,.08);
  border:1px solid rgba(252,211,77,.16); font-size:1.02rem !important; font-weight:700;
  letter-spacing:.02em;
}
@keyframes secretGateFade { from { opacity:0 } to { opacity:1 } }
@keyframes secretCardEnter { from { opacity:0; transform:translateY(18px) scale(.96) } to { opacity:1; transform:none } }
@keyframes secretCardShine { 0%,55% { transform:translateX(-55%) rotate(8deg) } 78%,100% { transform:translateX(58%) rotate(8deg) } }
@keyframes secretIconFloat { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-4px) } }
@keyframes secretShake { 0%,100% { transform:translateX(0) } 20%,60% { transform:translateX(-7px) } 40%,80% { transform:translateX(7px) } }

.letter-view {
  position: fixed; inset: 0; z-index: 90; overflow-y: auto; user-select: text;
  background: #f5f1e8;
  background-image: radial-gradient(circle at 18% 15%, rgba(255,252,244,.9), transparent 48%),
    radial-gradient(circle at 85% 82%, rgba(166,124,82,.12), transparent 50%);
  color: #2b333c; font-family: "Be Vietnam Pro",sans-serif;
}
.letter-view [hidden] { display:none !important; }
.letter-envelope-stage {
  min-height: 100vh; display:flex; flex-direction:column; align-items:center; justify-content:center;
  padding: 2rem 1rem; transition:.7s ease;
}
.letter-envelope-stage.opening { opacity:0; transform:scale(.95); }
.letter-kicker { color:#4a6b5d; background:#fffdf8; border:1px solid rgba(166,124,82,.25); border-radius:999px; padding:.35rem .7rem; font-size:.75rem; }
.letter-view h1 { margin:.7rem 0 .25rem; font-family:"Mali",cursive; font-size:clamp(1.5rem,5vw,2.2rem); }
.letter-envelope-wrap { width:min(88vw,420px); margin:1.2rem auto; perspective:1200px; cursor:pointer; }
.letter-envelope {
  position:relative; width:100%; aspect-ratio:1.5/1; border-radius:1rem; overflow:visible;
  background:linear-gradient(155deg,#e7d7c0,#d9c3a5); border:1px solid #c6ae8e;
  box-shadow:0 22px 45px rgba(86,65,42,.18),0 6px 16px rgba(86,65,42,.1);
}
.letter-envelope-flap {
  position:absolute; inset:0 0 auto; height:57%; z-index:30; transform-origin:top center;
  clip-path:polygon(0 0,100% 0,50% 95%); background:#e7d7be;
  border:1px solid #c6ae8e; transition:transform .85s cubic-bezier(.4,0,.2,1); transform-style:preserve-3d;
}
.letter-envelope-wrap.opening .letter-envelope-flap { transform:rotateX(175deg); z-index:5; }
.letter-envelope-peek {
  position:absolute; inset:12px 16px; z-index:10; padding:1rem 1.25rem;
  border-radius:.75rem; background:#fffdf8; border:1px solid rgba(166,124,82,.25);
  opacity:0; transform:translateY(0); transition:.8s cubic-bezier(.22,1,.36,1) .22s;
}
.letter-envelope-wrap.opening .letter-envelope-peek { opacity:1; transform:translateY(-46px); }
.letter-envelope-peek strong { font-family:"Mali",cursive; color:#4a6b5d; }
.letter-envelope-seal {
  position:absolute; left:50%; top:53%; z-index:40; transform:translate(-50%,-50%);
  width:82px; height:82px; border-radius:50%; border:2px solid rgba(117,155,139,.5);
  background:radial-gradient(circle at 32% 30%,#618777,#4a6b5d 58%,#365045);
  color:#fffdf8; display:flex; flex-direction:column; align-items:center; justify-content:center;
  font-size:.75rem; cursor:pointer; box-shadow:0 8px 18px rgba(45,68,58,.32);
  animation:sealPulse 2.8s infinite;
}
@keyframes sealPulse { 50% { box-shadow:0 0 0 12px rgba(74,107,93,0),0 10px 20px rgba(45,68,58,.34); } }
.letter-back {
  position:fixed; z-index:96; left:1rem; top:1rem; min-height:44px;
  border:1px solid rgba(166,124,82,.25); border-radius:.75rem; background:rgba(255,253,248,.92);
  color:#4a6b5d; padding:.6rem .8rem; cursor:pointer; box-shadow:0 6px 18px rgba(72,57,41,.12);
}
.letter-paper {
  width:min(92vw,720px); margin:3.25rem auto 8rem; padding:2rem 1.25rem;
  background:#fffdf8; border-radius:1rem; border:1px solid rgba(166,124,82,.18);
  background-image:linear-gradient(to bottom,transparent 35px,rgba(74,107,93,.13) 36px);
  background-size:100% 36px; background-position:0 14px;
  box-shadow:0 20px 50px rgba(72,57,41,.12),0 4px 14px rgba(72,57,41,.06);
}
.letter-paper header { border-bottom:1px solid rgba(166,124,82,.25); padding-bottom:.75rem; margin-bottom:1.25rem; }
.letter-paper header h2 { margin:0; font-family:"Mali",cursive; color:#4a6b5d; }
.letter-paper header p { margin:.25rem 0 0; color:#5f6973; font-size:.78rem; }
.letter-typed { min-height:260px; font-family:"Patrick Hand",cursive; font-size:clamp(1.18rem,4vw,1.38rem); line-height:36px; }
.letter-typed p { margin:0 0 1.25rem; }
.letter-controls { display:flex; flex-wrap:wrap; gap:.5rem; justify-content:center; margin-top:1.25rem; }
.letter-controls button {
  min-height:44px; border:1px solid rgba(166,124,82,.25); border-radius:.75rem;
  background:#f8f4ea; color:#2b333c; padding:.55rem .75rem; cursor:pointer; font-size:.78rem;
}
.letter-controls button:disabled { opacity:.55; cursor:default; }
.letter-player {
  position:fixed; z-index:95; bottom:.75rem; left:50%; transform:translateX(-50%);
  width:min(94vw,520px); border-radius:1rem; background:rgba(43,51,60,.96);
  border:1px solid rgba(166,124,82,.35); color:#fffdf8; padding:.55rem .65rem;
  box-shadow:0 12px 35px rgba(0,0,0,.28);
}
.letter-player-row { display:flex; align-items:center; gap:.6rem; }
.letter-player-row button { width:44px; height:44px; flex:0 0 44px; border:0; border-radius:.7rem; background:#d9c3a5; color:#2b333c; cursor:pointer; }
.letter-player-name { min-width:0; flex:1; }
.letter-player-name strong,.letter-player-name span { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.letter-player-name strong { font-size:.78rem; } .letter-player-name span { font-size:.68rem; color:#d1fae5; }
.letter-track-select {
  width:100%; min-height:40px; margin-top:.5rem; border:1px solid rgba(255,255,255,.15);
  border-radius:.75rem; background:rgba(15,23,42,.85); color:#f1f5f9; padding:.4rem .65rem;
  font-size:.78rem; cursor:pointer; outline:none; transition:border-color .2s,box-shadow .2s;
}
.letter-track-select:focus-visible { border-color:rgba(251,191,36,.65); box-shadow:0 0 0 3px rgba(251,191,36,.12); }
.letter-track-select option { background:#0f172a; color:#f1f5f9; }
@media (max-width:640px) {
  header { gap:.35rem; }
  header > div:last-child { gap:.35rem; }
  .secret-letter-button { width:44px; height:44px; min-width:44px; padding:.55rem; }
  .secret-letter-label { display:none; }
  .secret-letter-icon { font-size:1rem; }
  .secret-gate { padding:.75rem; }
  .secret-gate-card { width:min(94vw,420px); max-height:calc(100vh - 1.5rem); overflow-y:auto; padding:1.15rem 1rem 1rem; border-radius:1rem; }
  .secret-gate-icon { width:52px; height:52px; margin-bottom:.35rem; border-radius:16px; font-size:1.45rem; }
  .secret-gate-card h2 { font-size:1.25rem; margin:.45rem 0 .25rem; }
  .secret-gate-card input { height:48px; margin:.85rem 0 .65rem; font-size:16px; }
  .secret-gate-card button { min-height:46px; }
  #secret-countdown { font-size:.92rem !important; }
  .letter-paper { margin:4.25rem auto 8.5rem; width:calc(100vw - 1.25rem); padding:1.25rem 1rem; }
  .letter-typed { font-size:1.12rem; line-height:34px; }
  .letter-controls { gap:.4rem; }
  .letter-controls button { flex:1 1 140px; }
  .letter-player { bottom:max(.5rem,env(safe-area-inset-bottom)); }
  .letter-player-row { gap:.45rem; }
  .letter-back { left:.65rem; top:.65rem; }
}
`;
