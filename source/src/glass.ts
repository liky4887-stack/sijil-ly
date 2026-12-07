export const GLASS = `
.fy-root{--background:#d4e8f2;--muted:rgba(255,255,255,.55);--card:rgba(255,255,255,.46);--card-foreground:#0e1f2a;--foreground:#0e1f2a;--muted-foreground:rgba(14,31,42,.68);--border:rgba(255,255,255,.7);
 --fy-faint:rgba(14,31,42,.62);--fy-line:rgba(14,31,42,.28);--fy-soft:rgba(255,255,255,.7);--fy-text:#8e2f18;--fy-mark:#c9482b;--fy-amber:#8a5200;--fy-amber-bg:rgba(255,236,200,.8);--fy-rose:#a82f2f;--fy-rose-bg:rgba(255,222,218,.8);
 --edge-hi:rgba(255,255,255,.95);--rim:rgba(255,255,255,.95);--solid:#eef5fc;
 --fy-shadow:0 40px 90px -40px rgba(30,70,110,.40),0 12px 32px -16px rgba(30,70,110,.22);
 background:radial-gradient(60% 50% at 12% 8%,rgba(150,215,230,.55),transparent 70%),radial-gradient(55% 45% at 90% 20%,rgba(255,170,145,.16),transparent 70%),radial-gradient(70% 55% at 60% 100%,rgba(110,160,225,.5),transparent 70%),#d4e8f2;background-attachment:fixed}
.fy-root.fy-dark{--background:#06141b;--muted:rgba(255,255,255,.07);--card:rgba(16,30,28,.45);--card-foreground:#f1f5f3;--foreground:#f1f5f3;--muted-foreground:rgba(241,245,243,.68);--border:rgba(255,255,255,.12);--fy-faint:rgba(241,245,243,.6);--fy-line:rgba(255,255,255,.3);--fy-soft:rgba(255,255,255,.12);--fy-text:#ffb39e;--fy-mark:#ff8d6e;--fy-amber:#f0b45a;--fy-amber-bg:rgba(240,180,90,.14);--fy-rose:#ffb0b0;--fy-rose-bg:rgba(243,145,145,.14);--edge-hi:rgba(255,255,255,.3);--rim:rgba(255,255,255,.5);--solid:#13232a;
 --fy-shadow:0 40px 90px -40px rgba(0,0,0,.75),0 12px 32px -16px rgba(0,0,0,.45);
 background:radial-gradient(70% 55% at 50% -5%,#0f3b4d,transparent 72%),radial-gradient(45% 35% at 92% 18%,rgba(255,111,76,.07),transparent 70%),radial-gradient(60% 45% at 8% 100%,rgba(18,54,94,.55),transparent 70%),#06141b;background-attachment:fixed}
.fy-root .bg-card,.fy-root .bg-muted{position:relative;-webkit-backdrop-filter:blur(24px) saturate(170%);backdrop-filter:blur(24px) saturate(170%)}
.fy-root .bg-card{background:var(--card);border:1px solid var(--border);box-shadow:var(--fy-shadow),inset 0 1px 1px var(--edge-hi),inset 0 0 24px rgba(255,255,255,.05)!important}
.fy-root .bg-muted{background:var(--muted);box-shadow:inset 0 1px 1px var(--edge-hi)}
.fy-root .bg-card::after{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(135deg,var(--rim),rgba(255,255,255,.08) 32%,rgba(255,255,255,0) 58%,rgba(255,255,255,.34));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.fy-root article.bg-card,.fy-root section.bg-card{border-radius:28px}
.fy-root .rounded-\\[20px\\]{border-radius:28px}
.fy-primary{color:#2a0e06;font-weight:700;background:linear-gradient(180deg,#ff9a7c,#ff6f4c);box-shadow:inset 0 1px 1px rgba(255,255,255,.55),0 10px 26px -10px rgba(255,111,76,.7)}
.fy-primary:hover{background:linear-gradient(180deg,#ffb299,#ff7f5e)}
.fy-ghost{background:var(--muted);box-shadow:inset 0 1px 1px var(--edge-hi),inset 0 0 0 1px var(--fy-line)}
.fy-hero{color:#2a0e06;background:linear-gradient(135deg,#ff9a7c,#ff6f4c)!important}
.fy-hero p{color:rgba(42,14,6,.82)!important}
.fy-hero::after{background:radial-gradient(90% 80% at 100% 100%,rgba(255,255,255,.35),transparent 60%)}
.fy-focus:focus-visible{box-shadow:0 0 0 2px #0f9e82}
.fy-focus-in:focus-visible{box-shadow:inset 0 0 0 2px #0f9e82}
.fy-top{display:flex;align-items:center;gap:14px;margin-bottom:22px}
.fy-tabs{display:none;padding:4px;border-radius:999px;gap:2px;margin-inline:auto}
@media(min-width:1024px){.fy-tabs{display:inline-flex}}
.fy-dock{background:var(--solid)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.fy-root .fy-wm{color:var(--foreground)}
.fy-root h1,.fy-root h2{font-weight:700}
@media print{.fy-top,.fy-dock,footer{display:none!important}.fy-root{background:#fff!important}}
`;
