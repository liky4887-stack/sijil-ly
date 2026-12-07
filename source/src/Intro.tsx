import { IntroShell, BASE } from "./introkit";
const D = "M594.0 0.0C626.0 0.0 643.0 -17.0 643.0 -49.0V-189.0C558.0 -189.0 541.0 -198.0 541.0 -236.0V-756.0H521.0L420.0 -616.0L455.0 -58.0C402.0 -25.0 296.0 -2.0 216.0 -2.0C116.0 -2.0 46.0 -38.0 46.0 -143.0C46.0 -186.0 58.0 -235.0 66.0 -271.0H46.0C27.0 -213.0 8.0 -129.0 8.0 -45.0C8.0 87.0 55.0 184.0 191.0 184.0C285.0 184.0 378.0 138.0 418.0 115.0L484.0 -63.0C508.0 -20.0 544.0 0.0 594.0 0.0ZM1248.0 0.0C1280.0 0.0 1297.0 -17.0 1297.0 -49.0V-189.0C1177.0 -189.0 1123.0 -193.0 1101.0 -224.0H1193.0L1236.0 -344.0L1231.0 -357.0H1187.0C1023.0 -357.0 912.0 -477.0 812.0 -477.0C762.0 -477.0 713.0 -447.0 686.0 -422.0L640.0 -304.0L649.0 -296.0C677.0 -300.0 707.0 -303.0 727.0 -303.0C797.0 -303.0 883.0 -268.0 992.0 -244.0C934.0 -211.0 852.0 -189.0 699.0 -189.0H644.0C612.0 -189.0 595.0 -172.0 595.0 -140.0V0.0C721.0 0.0 770.0 -39.0 855.0 -124.0C907.0 -176.0 955.0 -224.0 1045.0 -224.0H1060.0V-171.0C1060.0 -60.0 1096.0 0.0 1248.0 0.0ZM1065.0 185.0C1066.0 184.0 1066.0 169.0 1065.0 168.0L968.0 71.0L870.0 169.0V184.0L968.0 282.0ZM1914.0 -442.0H1894.0L1832.0 -283.0C1876.0 -249.0 1905.0 -227.0 1937.0 -181.0L1727.0 -229.0L1748.0 -320.0L1719.0 -327.0L1685.0 -207.0C1655.0 -190.0 1619.0 -185.0 1585.0 -185.0C1540.0 -185.0 1486.0 -196.0 1448.0 -214.0L1494.0 -299.0L1468.0 -313.0L1402.0 -203.0C1362.0 -192.0 1348.0 -189.0 1298.0 -189.0C1265.0 -189.0 1249.0 -173.0 1249.0 -140.0V0.0C1283.0 0.0 1316.0 -5.0 1348.0 -26.0L1369.0 -65.0C1404.0 -28.0 1454.0 0.0 1518.0 0.0C1572.0 0.0 1635.0 -20.0 1653.0 -79.0L1903.0 -15.0L1951.0 -178.0C1991.0 -312.0 1980.0 -351.0 1914.0 -442.0Z";
const CSS = BASE + `.Ix.S .skip{background:rgba(160,225,235,.12);color:#e9f5f7;border:1px solid rgba(160,225,235,.25);backdrop-filter:blur(8px)}
.S .glow{position:absolute;width:140vmax;height:140vmax;background:radial-gradient(circle,#0f3b4d 0%,rgba(6,20,27,0) 55%);animation:sglow 2s ease-out both}
@keyframes sglow{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
.S .stack{position:relative;display:grid;justify-items:center;gap:26px}
.S .card{position:relative;width:min(70vw,250px);aspect-ratio:1;border-radius:34px;background:rgba(160,225,235,.07);border:1px solid rgba(160,225,235,.25);backdrop-filter:blur(14px);box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden;animation:scard .7s cubic-bezier(.16,1,.3,1) both}
@keyframes scard{from{opacity:0;transform:translateY(30px) scale(.9)}to{opacity:1;transform:none}}
.S .fp{position:absolute;width:22%;aspect-ratio:1;border:4px solid #7fd6dd;border-radius:10px;opacity:0;animation:sfp .4s forwards}
.S .fp::after{content:"";position:absolute;inset:22%;background:#7fd6dd;border-radius:3px}
.S .fp.a{inset-block-start:12%;inset-inline-start:12%;animation-delay:.35s}.S .fp.b{inset-block-start:12%;inset-inline-end:12%;animation-delay:.45s}.S .fp.c{inset-block-end:12%;inset-inline-start:12%;animation-delay:.55s}
@keyframes sfp{to{opacity:1}}
.S .ecg{position:absolute;inset-inline:8%;inset-block-start:38%;width:84%;height:32%;overflow:visible}
.S .ecg path{fill:none;stroke:#ff9a7c;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:secg 1s .55s cubic-bezier(.4,0,.2,1) forwards;filter:drop-shadow(0 0 8px rgba(255,122,89,.7))}
@keyframes secg{to{stroke-dashoffset:0}}
.S .scan{position:absolute;inset-inline:0;height:3px;background:linear-gradient(90deg,transparent,#7fd6dd,transparent);top:0;opacity:0;animation:sscan .9s 1.1s ease-in-out forwards}
@keyframes sscan{0%{opacity:0;top:0}15%{opacity:1}85%{opacity:1}100%{opacity:0;top:100%}}
.S .ring{position:absolute;inset:0;border-radius:34px;border:2px solid #ff9a7c;opacity:0;animation:sring .8s 1.6s ease-out forwards}
@keyframes sring{from{opacity:.8;transform:scale(1)}to{opacity:0;transform:scale(1.35)}}
.S .wmk{width:min(34vw,130px);color:#e9f5f7;opacity:0;transform:translateY(14px);animation:swm .6s 1.2s cubic-bezier(.16,1,.3,1) forwards}
@keyframes swm{to{opacity:1;transform:none}}`;
export default function Intro() {
  return <IntroShell cls="Ix S" css={CSS} bg="#06141b">
    <div className="glow" />
    <div className="stack">
      <div className="card"><i className="fp a" /><i className="fp b" /><i className="fp c" />
        <svg className="ecg" viewBox="0 0 200 60" aria-hidden="true"><path pathLength="1" d="M0 34 H58 L72 34 L82 8 L96 54 L108 22 L116 34 H200" /></svg>
        <i className="scan" /><i className="ring" /></div>
      <svg className="wmk" viewBox="-12 -776 2006 1078" fill="currentColor" role="img" aria-label="سجل"><path d={D} /></svg>
    </div>
  </IntroShell>;
}
