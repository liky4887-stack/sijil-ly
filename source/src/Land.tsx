import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { WM } from "./wm";
import * as C from "./core";
import { Pull, Rev, EASE } from "./landkit";
const STEPS = [["اكتب بياناتك الطارئة", "الاسم وفصيلة الدم والحساسية والأدوية والحالات المزمنة وجهة اتصال. كل الحقول عدا الاسم اختيارية."], ["احصل على رمز QR", "احفظ الرمز كصورة على شاشة القفل أو في المحفظة، أو اطبعه واحمله معك."], ["يمسحه من يجدك", "يفتح أي شخص الرمز بكاميرا هاتفه فتظهر البطاقة بوضوح مع زر اتصال. الملاحظات الحساسة اختيارية ومشفّرة برقم سري."]];
const LIMITS = ["البيانات مدخلة من صاحبها وغير موثّقة طبياً ولا من جهة صحية. لا تُستخدم بديلاً عن السجل الطبي.", "من يملك الرمز أو الرابط يقرأ البطاقة الأساسية. لا تضع فيها ما لا تريد أن يراه من يجد الرمز.", "الملاحظات المشفّرة محمية برقم سري تختاره، وإن نسيته فلا يمكن استعادتها.", "البيانات على جهازك فقط، فاحفظ نسخة احتياطية. نموذج أولي يعمل فعلاً، وليس له مستخدمون حتى الآن."];
const TITLES: [string, string, number, number, number, number][] = [
  ["بطاقتك الصحية", "في رمز واحد.", 0, 0.0001, 0.14, 0.2],
  ["تكتب ما يحتاجه", "المسعف في ثوانٍ.", 0.2, 0.26, 0.4, 0.46],
  ["فيصير رمز QR", "يُقرأ بأي كاميرا.", 0.46, 0.52, 0.64, 0.7],
  ["يمسحه من يجدك،", "فتظهر البطاقة.", 0.7, 0.76, 0.9, 0.96],
];
const CSS = `
.S{--bg:#ffffff;--fg:#241d0a;--mut:#564614;--coral:#5f4e16;--teal:#392e0e;--glass:rgba(255,255,255,.9);--gb:rgba(138,111,31,.35);background:var(--bg);color:var(--fg);font-family:"Plex","Segoe UI",Tahoma,sans-serif;min-height:100vh;overflow-x:clip}
.S *{box-sizing:border-box}
.S .hd{position:fixed;inset-inline:0;top:0;z-index:50;display:flex;align-items:center;gap:14px;padding:12px clamp(14px,3vw,32px)}
.S .gl{background:var(--glass);border:1px solid var(--gb);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);box-shadow:inset 0 1px 0 rgba(36,29,10,.28),0 20px 50px -20px rgba(0,0,0,.6)}
.S .pill{display:inline-flex;align-items:center;gap:10px;border-radius:99px;padding:4px 22px 4px 4px;font:600 16px "Plex",sans-serif;text-decoration:none;color:#ffffff;background:linear-gradient(180deg,#4b3e12,#665317);box-shadow:inset 0 1px 0 rgba(36,29,10,.5),0 10px 30px -8px rgba(95,78,22,.5);transition:gap .25s}
.S .pill i{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#ffffff;color:#241d0a;font-style:normal}
.S .pill:hover{gap:16px}.S .pill.pad{padding:4px 4px 4px 22px}
.S a:focus-visible{outline:3px solid var(--coral);outline-offset:3px}
.S .sk{display:block;height:10px;border-radius:10px;background:rgba(44,36,12,.16)}
.S .aur{position:absolute;inset:-10%;filter:blur(60px);z-index:0}
.S .aur i{position:absolute;border-radius:50%}
.S .chip{display:inline-flex;gap:6px;align-items:center;border-radius:99px;padding:4px 12px;font-size:12.5px;background:rgba(36,29,10,.08);border:1px solid var(--gb)}
.S .tt{position:absolute;inset-inline:0;top:max(76px,13svh);text-align:center;padding:0 16px;pointer-events:none}
.S .tt h2,.S .tt h1{margin:0;font-weight:700;line-height:1.35;font-size:clamp(34px,6.4vw,66px);letter-spacing:0}
.S .tt p{margin:14px auto 0;max-width:36ch;color:var(--mut);font-size:clamp(15px,2.2vw,19px);line-height:1.9}
.S{--px:0px}@media(min-width:700px){.S{--px:14vw}}.S .still .tt{position:relative;top:0;padding-top:20px}
@media(max-width:700px){.S .hide-sm{display:none}}
`;
function T({ p, i, first }: { p: MotionValue<number>; i: number; first?: boolean }) {
  const [l1, l2, a, b, c, d] = TITLES[i];
  const o = useTransform(p, first ? [a, b, c, d] : [a, b, c, d], first ? [1, 1, 1, 0] : [0, 1, 1, 0]);
  const bl = useTransform(p, [a, b, c, d], first ? [0, 0, 0, 10] : [10, 0, 0, 10]);
  const y = useTransform(p, [a, b, c, d], first ? [0, 0, 0, -16] : [16, 0, 0, -16]);
  const filter = useMotionTemplate`blur(${bl}px)`;
  const H: any = first ? "h1" : "h2";
  return <motion.div className="tt" style={{ opacity: o, filter, y }}>{first ? <h1>{l1}<br />{l2}</h1> : <h2>{l1}<br />{l2}</h2>}{first ? <p>رقم دمك وحساسيتك وأدويتك وجهة اتصال للطوارئ، في رمز QR يُقرأ بدون إنترنت. البيانات في الرابط نفسه لا على خادم.</p> : null}</motion.div>;
}
function Card({ qr, fill, qrP, scan }: { qr: string; fill: MotionValue<number>; qrP: MotionValue<number>; scan: MotionValue<number> }) {
  const rows = [["فصيلة الدم", 0.42], ["الحساسية", 0.62], ["الأدوية", 0.52], ["جهة الاتصال", 0.7]] as const;
  const qo = useTransform(qrP, [0, 1], [0, 1]), qb = useTransform(qrP, [0, 1], [14, 0]), qs = useTransform(qrP, [0, 1], [1.35, 1]);
  const qf = useMotionTemplate`blur(${qb}px)`;
  const sy = useTransform(scan, [0, 1], ["0%", "100%"]);
  return <div className="gl" style={{ width: "min(84vw,360px)", borderRadius: 30, padding: 22, position: "relative" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b style={{ fontSize: 15 }}>بطاقة طوارئ صحية</b><span className="chip" style={{ color: "var(--teal)" }}>✓ بدون إنترنت</span></div>
    <div style={{ display: "grid", gap: 14, margin: "20px 0" }}>{rows.map((r, k) => <div key={r[0]} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18 }}><span style={{ fontSize: 12.5, color: "var(--mut)", flex: "none" }}>{r[0]}</span><div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}><FillBar p={fill} w={r[1]} k={k} /></div></div>)}</div>
    <div aria-hidden="true" style={{ width: 168, height: 168, margin: "0 auto", borderRadius: 16, border: "1.5px dashed rgba(173,144,55,.55)", display: "grid", placeItems: "center", fontSize: 12, color: "var(--mut)" }}>رمز QR يظهر هنا</div><motion.div style={{ opacity: qo, scale: qs, filter: qf, display: "grid", placeItems: "center", position: "relative", marginTop: -168 }}>
      <div style={{ background: "#241d0a", padding: 9, borderRadius: 14, position: "relative", overflow: "hidden" }}>{qr ? <img alt="" src={qr} width={150} height={150} style={{ display: "block", imageRendering: "pixelated" }} /> : null}<motion.i style={{ position: "absolute", insetInline: 0, height: 3, top: sy, background: "linear-gradient(90deg,transparent,#5f4e16,transparent)", boxShadow: "0 0 14px #5f4e16" }} /></div>
    </motion.div>
  </div>;
}
function FillBar({ p, w, k }: { p: MotionValue<number>; w: number; k: number }) {
  const s = useTransform(p, [k * 0.2, k * 0.2 + 0.4], [0, 1], { clamp: true });
  return <span aria-hidden="true" style={{ display: "block", width: `${w * 100}%`, height: 10, borderRadius: 10, background: "rgba(173,144,55,.2)", overflow: "hidden" }}><motion.i className="sk" style={{ width: "100%", scaleX: s, transformOrigin: "right", background: "rgba(173,144,55,.55)" }} /></span>;
}
function Phone({ p, qr }: { p: MotionValue<number>; qr: string }) {
  const y = useTransform(p, [0, 1], ["70%", "0%"]), o = useTransform(p, [0, 0.4, 1], [0, 1, 1]);
  return <motion.div aria-hidden="true" className="gl" style={{ position: "absolute", left: "50%", bottom: "-6%", width: "min(60vw,250px)", marginLeft: "calc(min(60vw,250px) / -2)", translateX: "var(--px)", height: "min(42svh,380px)", borderRadius: "34px 34px 0 0", y, opacity: o, padding: 14, background: "rgba(255,255,255,.86)", border: "2px solid rgba(36,29,10,.3)", overflow: "hidden" }}>
    <div style={{ height: 6, width: 64, borderRadius: 6, background: "rgba(36,29,10,.3)", margin: "0 auto 14px" }} />
    <div style={{ borderRadius: 18, background: "rgba(36,29,10,.08)", padding: 14 }}><b style={{ fontSize: 13 }}>بطاقة طوارئ صحية</b><div style={{ display: "grid", gap: 9, marginTop: 12 }}><i className="sk" style={{ width: "70%" }} /><i className="sk" style={{ width: "50%" }} /><i className="sk" style={{ width: "62%" }} /></div></div>
    <div style={{ marginTop: 12, borderRadius: 99, background: "linear-gradient(180deg,#4b3e12,#665317)", color: "#ffffff", textAlign: "center", padding: "10px 0", fontWeight: 700, fontSize: 14 }}>اتصال بجهة الطوارئ</div>
  </motion.div>;
}
function Story({ qr }: { qr: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useTransform(p, [0.2, 0.44], [0, 1], { clamp: true });
  const qrP = useTransform(p, [0.48, 0.62], [0, 1], { clamp: true });
  const scan = useTransform(p, [0.7, 0.84], [0, 1], { clamp: true });
  const phone = useTransform(p, [0.66, 0.78], [0, 1], { clamp: true });
  const [m] = useState(() => innerWidth < 700);
  const cardS = useTransform(p, [0, 0.2, 0.7, 0.8], [0.74, 1, 1, m ? 0.62 : 0.9]);
  const cardY = useTransform(p, [0, 0.2, 0.7, 0.8], [m ? "46svh" : "64svh", m ? "37svh" : "42svh", m ? "37svh" : "42svh", m ? "27svh" : "38svh"]);
  const cardX = useTransform(p, [0.66, 0.78], ["0px", m ? "0px" : "-20vw"]);
  const inset = useTransform(p, [0.9, 1], [0, 1], { clamp: true });
  const pad = useTransform(inset, [0, 1], [0, 20]), rad = useTransform(inset, [0, 1], [0, 34]);
  const auro = useTransform(p, [0, 1], ["0%", "-18%"]);
  return (
    <div ref={ref} style={{ height: "520svh", position: "relative" }}>
      <motion.div style={{ position: "sticky", top: 0, height: "100svh", padding: pad }}>
        <motion.div style={{ position: "relative", height: "100%", overflow: "hidden", borderRadius: rad, background: "radial-gradient(90% 55% at 50% 0%,#fbf3d3 0%,#ffffff 70%)", isolation: "isolate" }}>
          <motion.div className="aur" style={{ y: auro }} aria-hidden="true"><i style={{ width: "46vmax", height: "46vmax", background: "#f1e2a6", top: "6%", insetInlineStart: "-8%", opacity: 0.28 }} /><i style={{ width: "34vmax", height: "34vmax", background: "#f8edc0", bottom: "-10%", insetInlineEnd: "-6%", opacity: 0.25 }} /><i style={{ width: "24vmax", height: "24vmax", background: "#5f4e16", top: "58%", insetInlineEnd: "30%", opacity: 0.04 }} /></motion.div>
          {TITLES.map((_, i) => <T key={i} p={p} i={i} first={i === 0} />)}
          <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "flex-start", zIndex: 2 }}>
            <motion.div style={{ scale: cardS, y: cardY, x: cardX, transformOrigin: "center top" }}><Card qr={qr} fill={fill} qrP={qrP} scan={scan} /></motion.div>
          </div>
          <Phone p={phone} qr={qr} />
        </motion.div>
      </motion.div>
    </div>
  );
}
function StillStory({ qr }: { qr: string }) {
  const z = { get: () => 1, on: () => () => {} } as any;
  return <div className="still" style={{ padding: "90px 16px 40px", display: "grid", gap: 50 }}>
    {TITLES.map((t, i) => <div key={i} style={{ textAlign: "center" }}><div className="tt" style={{ position: "relative", top: 0 }}>{i === 0 ? <h1>{t[0]}<br />{t[1]}</h1> : <h2>{t[0]}<br />{t[1]}</h2>}</div>{i === 2 ? <div style={{ display: "grid", placeItems: "center", marginTop: 20 }}><div style={{ background: "#241d0a", padding: 9, borderRadius: 14 }}>{qr ? <img alt="" src={qr} width={150} height={150} style={{ imageRendering: "pixelated" }} /> : null}</div></div> : null}</div>)}
    <div style={{ display: "none" }}>{String(z)}</div>
  </div>;
}
export default function Land() {
  const rm = useReducedMotion();
  const [qr, setQr] = useState("");
  useEffect(() => { try { setQr(C.qrDataUrl(location.href.split("#")[0], 4)); } catch {} }, []);
  return (
    <div className="S" dir="rtl" lang="ar">
      <style>{CSS}</style>
      <header className="hd">
        <a href="#" aria-label="سجل" className="gl" style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 10px", borderRadius: 99, color: "var(--fg)", textDecoration: "none" }}><img src="icon.svg" alt="" width="28" height="28" /><WM size={26} /></a>
        <span style={{ flex: 1 }} />
        <nav aria-label="أقسام الصفحة" className="gl" style={{ display: "flex", gap: 18, alignItems: "center", padding: "9px 16px", borderRadius: 99, fontSize: 14 }}>
          {[["#feat", "ما فيه"], ["#limits", "الحدود"]].map((x) => <a key={x[0]} href={x[0]} className="hide-sm" style={{ color: "var(--mut)", textDecoration: "none" }}>{x[1]}</a>)}
          <a href="#app" style={{ color: "#241d0a", textDecoration: "none", fontWeight: 600, whiteSpace: "nowrap" }}>افتح التطبيق</a>
        </nav>
      </header>
      {rm ? <StillStory qr={qr} /> : <Story qr={qr} />}
      <section style={{ padding: "40px 20px 70px", maxWidth: 1080, margin: "0 auto", textAlign: "center" }}>
        <Rev><a href="#new" className="pill pad"><i aria-hidden="true">←</i>بطاقة جديدة</a></Rev>
      </section>
      <section id="how" style={{ padding: "30px 20px 80px", maxWidth: 1080, margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(28px,5vw,48px)", margin: "0 0 28px" }}><Pull text="ثلاث خطوات" /></h2>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>{STEPS.map((s, i) => <Rev key={i} delay={i * 0.1}><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%", minHeight: 220 }}><span style={{ fontSize: 64, fontWeight: 600, lineHeight: 1, color: "rgba(44,36,12,.22)" }}>{["١", "٢", "٣"][i]}</span><h3 style={{ margin: "14px 0 8px", fontSize: 21 }}>{s[0]}</h3><p style={{ margin: 0, color: "var(--mut)", lineHeight: 1.95 }}>{s[1]}</p></div></Rev>)}</div>
      </section>
      <section id="feat" style={{ padding: "20px 20px 90px", maxWidth: 1080, margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(28px,5vw,48px)", margin: "0 0 28px" }}><Pull text="ما فيه فعلاً اليوم" /></h2>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))" }}>
          <Rev><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 14px" }}>بطاقة بكل ما يلزم المسعف</h3><div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{["فصيلة الدم", "الحساسية", "الأدوية", "الحالات المزمنة", "جهة اتصال"].map((x) => <span key={x} className="chip">{x}</span>)}</div></div></Rev>
          <Rev delay={0.08}><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 14px" }}>ملاحظات مشفّرة برقم سري</h3><div style={{ display: "flex", gap: 8, alignItems: "center" }}>{[0, 1, 2, 3].map((k) => <span key={k} style={{ width: 38, height: 46, borderRadius: 12, border: "1px solid var(--gb)", display: "grid", placeItems: "center", background: "rgba(36,29,10,.05)" }}>•</span>)}</div><p style={{ margin: "14px 0 0", color: "var(--mut)", lineHeight: 1.9, fontSize: 14 }}>اختيارية، وإن نسيت الرقم فلا استرجاع.</p></div></Rev>
          <Rev delay={0.16}><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 10px" }}>رمز QR وواتساب وطباعة</h3><p style={{ margin: 0, color: "var(--mut)", lineHeight: 1.95 }}>احفظ الرمز كصورة، أرسل الرابط بواتساب، أو اطبع البطاقة.</p></div></Rev>
          <Rev><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 10px" }}>يعمل بلا إنترنت</h3><p style={{ margin: 0, color: "var(--mut)", lineHeight: 1.95 }}>القراءة والكتابة كلها داخل المتصفح. لا حساب ولا خادم.</p></div></Rev>
          <Rev delay={0.08}><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 10px" }}>مسح من صورة</h3><p style={{ margin: 0, color: "var(--mut)", lineHeight: 1.95 }}>اختر لقطة شاشة لرمز بطاقة وسيفتحها التطبيق.</p></div></Rev>
          <Rev delay={0.16}><div className="gl" style={{ borderRadius: 26, padding: 24, height: "100%" }}><h3 style={{ margin: "0 0 10px" }}>نسخة احتياطية</h3><p style={{ margin: 0, color: "var(--mut)", lineHeight: 1.95 }}>بطاقاتك على جهازك فقط. احفظها في ملف واستعدها لاحقاً.</p></div></Rev>
        </div>
      </section>
      <section id="limits" style={{ padding: "30px 20px 90px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(28px,5vw,48px)", margin: "0 0 6px" }}><Pull text="حدود صريحة" /></h2>
        <p style={{ color: "var(--mut)", margin: "0 0 24px" }}>نقولها قبل أن تسأل.</p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>{LIMITS.map((x, i) => <Rev key={i} delay={i * 0.05}><li className="gl" style={{ borderRadius: 20, padding: "16px 20px", lineHeight: 1.95, fontSize: 17 }}>{x}</li></Rev>)}</ul>
      </section>
      <section style={{ padding: "40px 20px 100px", textAlign: "center" }}>
        <Rev><h2 style={{ fontSize: "clamp(34px,8vw,72px)", margin: "0 0 22px", lineHeight: 1.35 }}>اصنع بطاقتك الآن</h2><a href="#new" className="pill pad"><i aria-hidden="true">←</i>بطاقة جديدة</a></Rev>
      </section>
      <footer style={{ borderTop: "1px solid var(--gb)", padding: "24px 20px 40px", fontSize: 13, lineHeight: 1.95, color: "var(--mut)" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
            <p><a href="#about" style={{ color: "inherit" }}>عن المشروع</a> · <a href="#privacy" style={{ color: "inherit" }}>الخصوصية</a> · <a href="#terms" style={{ color: "inherit" }}>الشروط</a></p>
          <p style={{ margin: 0 }}>سجل نموذج أولي مفتوح المصدر. لا حساب ولا خادم، وبياناتك على جهازك.</p>
          <p style={{ margin: "6px 0 0" }}>أسلوب الصفحة مستلهم من فكرة الفيلم المرتبط بالتمرير، بكود أصلي، وبنمط الزجاج السائل من تصميم automateflows (21st.dev). الخطوط: Readex Pro وعارف رقعة (OFL). المكتبات: qrcode-generator (MIT)، motion (MIT).</p>
        </div>
      </footer>
    </div>
  );
}
