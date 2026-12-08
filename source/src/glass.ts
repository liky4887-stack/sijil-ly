export const GLASS = `
.fy-root{--background:#ffffff;--muted:rgba(255,255,255,.55);--card:rgba(255,255,255,.46);--card-foreground:#241d0a;--foreground:#241d0a;--muted-foreground:rgba(36,29,10,.68);--border:rgba(255,255,255,.7);
 --fy-faint:rgba(36,29,10,.62);--fy-line:rgba(36,29,10,.28);--fy-soft:rgba(255,255,255,.7);--fy-text:#604e16;--fy-mark:#8e7322;--fy-amber:#735d1a;--fy-amber-bg:rgba(255,255,255,.8);--fy-rose:#6f5a19;--fy-rose-bg:rgba(255,255,255,.8);
 --edge-hi:rgba(255,255,255,.95);--rim:rgba(255,255,255,.95);--solid:#ffffff;
 --fy-shadow:0 40px 90px -40px rgba(82,67,19,.40),0 12px 32px -16px rgba(82,67,19,.22);
 background:radial-gradient(60% 50% at 12% 8%,rgba(251,243,212,.55),transparent 70%),radial-gradient(55% 45% at 90% 20%,rgba(248,236,190,.16),transparent 70%),radial-gradient(70% 55% at 60% 100%,rgba(231,210,135,.5),transparent 70%),#ffffff;background-attachment:fixed}
.fy-root.fy-dark{--background:#241d0a;--muted:rgba(255,255,255,.07);--card:rgba(36,29,10,.45);--card-foreground:#ffffff;--foreground:#ffffff;--muted-foreground:rgba(255,255,255,.68);--border:rgba(255,255,255,.12);--fy-faint:rgba(255,255,255,.6);--fy-line:rgba(255,255,255,.3);--fy-soft:rgba(255,255,255,.12);--fy-text:#faefc6;--fy-mark:#f3e2a4;--fy-amber:#f8ecbd;--fy-amber-bg:rgba(248,236,189,.14);--fy-rose:#f9efc5;--fy-rose-bg:rgba(243,226,163,.14);--edge-hi:rgba(255,255,255,.3);--rim:rgba(255,255,255,.5);--solid:#28200b;
 --fy-shadow:0 40px 90px -40px rgba(36,29,10,.75),0 12px 32px -16px rgba(36,29,10,.45);
 background:radial-gradient(70% 55% at 50% -5%,#423610,transparent 72%),radial-gradient(45% 35% at 92% 18%,rgba(230,207,131,.07),transparent 70%),radial-gradient(60% 45% at 8% 100%,rgba(64,52,16,.55),transparent 70%),#241d0a;background-attachment:fixed}
.fy-root .bg-card,.fy-root .bg-muted{position:relative;-webkit-backdrop-filter:blur(24px) saturate(170%);backdrop-filter:blur(24px) saturate(170%)}
.fy-root .bg-card{background:var(--card);border:1px solid var(--border);box-shadow:var(--fy-shadow),inset 0 1px 1px var(--edge-hi),inset 0 0 24px rgba(255,255,255,.05)!important}
.fy-root .bg-muted{background:var(--muted);box-shadow:inset 0 1px 1px var(--edge-hi)}
.fy-root .bg-card::after{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(135deg,var(--rim),rgba(255,255,255,.08) 32%,rgba(255,255,255,0) 58%,rgba(255,255,255,.34));-webkit-mask:linear-gradient(#241d0a 0 0) content-box,linear-gradient(#241d0a 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.fy-root article.bg-card,.fy-root section.bg-card{border-radius:28px}
.fy-root .rounded-\\[20px\\]{border-radius:28px}
.fy-primary{color:#241d0a;font-weight:700;background:linear-gradient(180deg,#f5e6af,#e6cf83);box-shadow:inset 0 1px 1px rgba(255,255,255,.55),0 10px 26px -10px rgba(230,207,131,.7)}
.fy-primary:hover{background:linear-gradient(180deg,#f9efc5,#efdc97)}
.fy-ghost{background:var(--muted);box-shadow:inset 0 1px 1px var(--edge-hi),inset 0 0 0 1px var(--fy-line)}
.fy-hero{color:#241d0a;background:linear-gradient(135deg,#f5e6af,#e6cf83)!important}
.fy-hero p{color:rgba(36,29,10,.82)!important}
.fy-hero::after{background:radial-gradient(90% 80% at 100% 100%,rgba(255,255,255,.35),transparent 60%)}
.fy-focus:focus-visible{box-shadow:0 0 0 2px #d3b75e}
.fy-focus-in:focus-visible{box-shadow:inset 0 0 0 2px #d3b75e}
.fy-top{display:flex;align-items:center;gap:14px;margin-bottom:22px}
.fy-tabs{display:none;padding:4px;border-radius:999px;gap:2px;margin-inline:auto}
@media(min-width:1024px){.fy-tabs{display:inline-flex}}
.fy-dock{background:var(--solid)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.fy-root .fy-wm{color:var(--foreground)}
.fy-root h1,.fy-root h2{font-weight:700}
.fy-root input:not([type=checkbox]),.fy-root select,.fy-root textarea{box-shadow:inset 0 0 0 1.5px rgba(138,111,31,.55)!important}
@media print{.fy-top,.fy-dock,footer{display:none!important}.fy-root{background:#fff!important}}
`;
