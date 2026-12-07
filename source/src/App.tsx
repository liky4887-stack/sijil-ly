import { WM } from "./wm";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useAnimate, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, FilePlus2, Moon, Settings, ShieldAlert, Sun, Lock, Copy, Printer, ImageUp, type LucideIcon, Download, Share2, Upload } from "./icons";
import { STYLE, FONT_CSS, E_OUT, E_INOUT, viewV, cardV, Card, CardTitle, Chip, Seg, Magnetic, CountUp, ViewHead } from "./kit";
import * as C from "./core";
import { exportBackup, importBackup, downloadQr, waUrl } from "./extras";
import { GLASS } from "./glass";
import { HeartPulse, Phone, QrCode, KeyRound, Unlock } from "./icons";
type View = "home" | "new" | "settings";
const NAV: { id: View; label: string; icon: LucideIcon; hash: string }[] = [
  { id: "home", label: "بطاقاتي", icon: HeartPulse, hash: "#app" },
  { id: "new", label: "بطاقة جديدة", icon: FilePlus2, hash: "#new" },
  { id: "settings", label: "الإعدادات", icon: Settings, hash: "#settings" },
];

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.500 10.500v-2a3 3 0 013-3h2M21.500 5.500h2a3 3 0 013 3v2M26.500 21.500v2a3 3 0 01-3 3h-2M10.500 26.500h-2a3 3 0 01-3-3v-2" /><rect x="9" y="9" width="14" height="14" rx="4.500" /><path d="M10.500 16.500h3.500l1.800-4.500 2.500 8.500 1.800-4h2" strokeWidth={1.8} />
    </svg>
  );
}
const Wordmark = WM;
const scrollTop = () => window.scrollTo(0, 0);
const copy = (t: string) => navigator.clipboard?.writeText(t).catch(() => {});
/* ---------------- shell ---------------- */
function Sidebar({ view, go, stats }: { view: View; go: (v: View) => void; stats: any }) {
  const reduce = useReducedMotion();
  const [scope, run] = useAnimate<HTMLSpanElement>();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const last = useRef<number | null>(null);
  useEffect(() => {
    const el = refs.current[view], rail = scope.current; if (!el || !rail) return;
    const y = el.offsetTop + (el.offsetHeight - 40) / 2;
    if (last.current === null || reduce) run(rail, { y, opacity: 1 }, { duration: 0 }); else run(rail, { y }, { duration: 0.5, ease: E_INOUT });
    last.current = y;
  }, [view, reduce, run, scope]);
  return (
    <motion.aside aria-label="التنقل" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: E_OUT }} className="fy-scroll sticky top-5 hidden h-[calc(100vh-40px)] w-[236px] flex-none flex-col overflow-y-auto rounded-[26px] bg-muted pb-[18px] pt-[22px] lg:flex xl:w-[260px]">
      <div className="flex items-center gap-3 px-[26px]"><Logo className="h-11 w-11 text-[var(--fy-mark)]" /><Wordmark size={34} /></div>
      <div className="relative mt-8">
        <span ref={scope} aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-[1] h-10 w-[5px] rounded-l-md bg-[var(--fy-700)] opacity-0" />
        <p className="px-7 pb-3 text-xs font-medium text-[var(--fy-faint)]">القائمة</p>
        <ul>
          {NAV.map((n) => { const on = n.id === view, Icon = n.icon; return (
            <li key={n.id}><button ref={(e) => { refs.current[n.id] = e; }} type="button" aria-current={on ? "page" : undefined} onClick={() => go(n.id)} className={`fy-focus-in relative flex w-full items-center gap-3.5 px-7 py-2.5 text-start text-base transition-colors duration-200 ${on ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              <Icon className={`h-[22px] w-[22px] flex-none ${on ? "text-[var(--fy-mark)]" : ""}`} strokeWidth={1.7} />{n.label}
            </button></li>); })}
        </ul>
      </div>
      <div className="fy-swirl mx-[18px] mt-auto rounded-[20px] px-4 pb-4 pt-[18px]">
        <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#eef6f1] text-[#071a10]"><Lock className="h-[14px] w-[14px]" strokeWidth={2} /></span>
        <p className="mt-3 text-[19px] leading-[1.5]">البطاقة كلها داخل الرابط</p>
        <p className="mt-1.5 text-xs leading-[1.8] text-[#b9d4c3]">بدون خادم وبدون حساب. بطاقات هذا الجهاز: {stats.total || 0}</p>
      </div>
    </motion.aside>
  );
}
function TabBar({ view, go }: { view: View; go: (v: View) => void }) {
  return (
    <nav aria-label="التنقل" className="fy-dock fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 mx-auto max-w-[460px] rounded-[28px] border border-[var(--border)] p-1.5 shadow-[0_18px_40px_-10px_rgba(20,50,90,.45)] lg:hidden">
      <ul className="grid grid-cols-3 gap-1">
        {NAV.map((n) => { const on = n.id === view, Icon = n.icon; return (
          <li key={n.id}><button type="button" aria-current={on ? "page" : undefined} onClick={() => go(n.id)} className={`fy-focus-in relative flex h-14 w-full flex-col items-center justify-center gap-1 rounded-full text-[12px] font-semibold leading-none transition-colors ${on ? "text-[#fff]" : "text-muted-foreground"}`}>
            {on ? <motion.span layoutId="tab-pill" className="fy-primary absolute inset-0 rounded-full" transition={{ type: "spring", bounce: 0, duration: 0.45 }} /> : null}
            <Icon className="relative h-[20px] w-[20px]" strokeWidth={1.8} /><span className="relative">{n.label}</span>
          </button></li>); })}
      </ul>
    </nav>
  );
}

function StatCard({ title, value, note, hero, icon: Icon }: { title: string; value: number; note: string; hero?: boolean; icon: LucideIcon }) {
  return (
    <motion.article variants={cardV} whileHover={{ y: -2, transition: { duration: 0.2, ease: E_OUT } }} className={`relative min-w-0 rounded-[20px] p-[18px] sm:p-5 ${hero ? "fy-hero" : "bg-card shadow-[var(--fy-shadow)]"}`}>
      <div className="flex items-start justify-between gap-2"><h2 className="text-[15px] font-medium leading-[1.6]">{title}</h2>
        <span className={`grid h-9 w-9 flex-none place-items-center rounded-full ${hero ? "bg-[#f1f8f3] text-[var(--fy-950)]" : "fy-ghost"}`}><Icon className="h-[17px] w-[17px]" strokeWidth={1.9} /></span></div>
      <p className="mt-3 text-[42px] font-bold leading-none tracking-[-0.03em]"><CountUp value={value} /></p>
      <p className={`mt-3 text-[13px] leading-[1.7] ${hero ? "text-[#c3dccb]" : "text-[var(--fy-text)]"}`}>{note}</p>
    </motion.article>
  );
}
const inp = "fy-focus h-12 w-full min-w-0 rounded-2xl bg-muted px-4 text-start";
function Field({ label, children }: { label: string; children: ReactNode }) { return <label className="block text-sm font-medium text-muted-foreground">{label}<div className="mt-1.5 text-foreground">{children}</div></label>; }

/* ---- home ---- */
function HomeView() {
  const [paste, setPaste] = useState(""), [err, setErr] = useState("");
  const h = C.getHist();
  const open = (t: string) => { const i = t.indexOf("#r="), s = i >= 0 ? t.slice(i + 1) : t.replace(/^#/, ""); if (!C.parse(s)) { setErr("هذا ليس رابط بطاقة صالحاً."); return; } setErr(""); location.hash = s; };
  return (
    <motion.div key="home" variants={viewV} initial="hidden" animate="show" exit="exit">
      <ViewHead id="h-home" title="بطاقتك الصحية في رمز واحد" sub="فصيلة الدم والحساسية والأدوية وجهة اتصال للطوارئ، في رمز QR يُقرأ بأي كاميرا بدون إنترنت وبدون حساب. البيانات في الرابط نفسه، لا على خادم.">
        <Magnetic onClick={() => (location.hash = "#new")} className="fy-primary"><FilePlus2 className="h-5 w-5" />بطاقة جديدة</Magnetic>
      </ViewHead>
      <div className="grid gap-3 sm:gap-4">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
          <StatCard hero title="بطاقات على هذا الجهاز" value={h.length} note="تُحفظ في متصفحك فقط" icon={HeartPulse} />
          <StatCard title="بطاقات مشفّرة الملاحظات" value={h.filter((x) => { const c = C.parse(x.hash); return c && c[10]; }).length} note="لها ملاحظات برقم سري" icon={KeyRound} />
        </div>
        <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
          <Card><CardTitle>افتح بطاقة موجودة</CardTitle>
            <form className="mt-4 grid gap-3" onSubmit={(e) => { e.preventDefault(); open(paste.trim()); }}>
              <input id="paste" dir="ltr" value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="https://…#r=…" className="fy-focus h-12 w-full min-w-0 rounded-full bg-muted px-5 text-start" />
              <div className="flex flex-wrap gap-3"><Magnetic onClick={() => open(paste.trim())} className="fy-primary">فتح</Magnetic>
                <label className="fy-chip fy-focus inline-flex h-12 cursor-pointer items-center gap-1.5 rounded-full px-5 text-sm font-medium"><ImageUp className="h-4 w-4" />مسح QR من صورة<input id="scanfile" type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; const t = await C.decodeImage(f); if (!t) setErr("لم يُعثر على رمز QR في الصورة."); else open(t); }} /></label></div>
            </form>
            {err ? <p id="home-err" role="alert" className="mt-3 rounded-2xl bg-[var(--fy-rose-bg)] px-4 py-2.5 text-sm text-[var(--fy-rose)]">{err}</p> : null}
          </Card>
          <Card><CardTitle>بطاقاتك على هذا الجهاز</CardTitle>
            {h.length ? <ul className="mt-3 grid gap-2">{h.map((x) => <li key={x.hash}><a href={"#" + x.hash} className="fy-focus flex items-center justify-between gap-3 rounded-2xl bg-muted px-4 py-3 hover:bg-[var(--fy-soft)]"><b className="min-w-0 truncate">{x.name}</b><small className="text-[var(--fy-faint)]">{x.at}</small></a></li>)}</ul> : <p className="mt-3 leading-[1.9] text-muted-foreground">لا توجد بطاقات بعد. أنشئ بطاقتك الأولى وستظهر هنا.</p>}
          </Card>
        </div>
        <Card><CardTitle>كيف تعمل؟</CardTitle>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">{["تكتب بياناتك الطارئة: الاسم، فصيلة الدم، الحساسية، الأدوية، الحالات المزمنة، وجهة اتصال.", "تحصل على رابط ورمز QR. اطبعه، أو احفظه كصورة على شاشة القفل أو في المحفظة.", "عند الطوارئ، يمسح أي شخص الرمز بكاميرا هاتفه فتظهر البطاقة بوضوح مع زر اتصال. ملاحظاتك الحساسة اختيارية ومشفّرة برقم سري."].map((t, i) => <li key={i} className="flex gap-3 leading-[1.9]"><span className="fy-primary grid h-8 w-8 flex-none place-items-center rounded-full text-sm font-bold">{i + 1}</span><span className="text-muted-foreground">{t}</span></li>)}</ol>
        </Card>
        <Card><CardTitle>ما الذي لا يفعله؟</CardTitle>
          <ul className="mt-3 list-disc space-y-2 ps-5 leading-[1.9] text-muted-foreground"><li>البيانات مدخلة من صاحبها وغير موثّقة طبياً ولا من جهة صحية. لا تُستخدم بديلاً عن السجل الطبي.</li><li>أي شخص يملك الرمز أو الرابط يقرأ بيانات البطاقة الأساسية. لا تضع فيها ما لا تريد أن يراه من يجد الرمز.</li><li>الملاحظات المشفّرة محمية برقم سري تختاره. إن نسيته فلا يمكن استعادتها.</li><li>لا يوجد مستخدمون حتى الآن، وهو نموذج أولي يعمل فعلاً. لا يرتبط بأي نظام صحي.</li></ul>
        </Card>
      </div>
    </motion.div>
  );
}

/* ---- new ---- */
function NewView() {
  const [f, setF] = useState({ name: "", dob: "", blood: "غير معروفة", all: "", med: "", cond: "", ecn: "", ecp: "", note: "", pin: "" }), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });
  const create = async () => {
    if (!f.name.trim()) return setErr("اكتب الاسم.");
    if (f.ecp.trim() && !C.telOf(f.ecp)) return setErr("رقم الاتصال غير صالح.");
    if (f.note.trim() && f.pin.length < 4) return setErr("اختر رقماً سرياً من 4 خانات على الأقل للملاحظات المشفّرة.");
    setBusy(true);
    const encd = f.note.trim() ? await C.seal(f.note.trim(), f.pin) : "";
    const c: C.Card = ["1", f.name.trim().slice(0, 80), f.dob, f.blood, f.all.trim().slice(0, 200), f.med.trim().slice(0, 300), f.cond.trim().slice(0, 300), f.ecn.trim().slice(0, 80), f.ecp.trim().slice(0, 20), C.today(), encd];
    C.pushHist(c); setBusy(false); location.hash = "#" + C.toHash(c);
  };
  return (
    <motion.div key="new" variants={viewV} initial="hidden" animate="show" exit="exit">
      <ViewHead id="h-new" title="بطاقة جديدة" sub="اكتب فقط ما تريد أن يراه من يمسح الرمز. كل الحقول عدا الاسم اختيارية." />
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
        <Card><CardTitle>الأساسيات</CardTitle><div className="mt-4 grid gap-4">
          <Field label="الاسم"><input id="f-name" className={inp} value={f.name} onChange={set("name")} maxLength={80} /></Field>
          <div className="grid grid-cols-2 gap-3"><Field label="تاريخ الميلاد"><input id="f-dob" type="date" className={inp} value={f.dob} onChange={set("dob")} /></Field>
            <Field label="فصيلة الدم"><select id="f-blood" className={inp} value={f.blood} onChange={set("blood")}>{C.BLOODS.map((b) => <option key={b}>{b}</option>)}</select></Field></div>
          <Field label="الحساسية"><input id="f-all" className={inp} value={f.all} onChange={set("all")} maxLength={200} /></Field>
          <Field label="الأدوية الحالية"><input id="f-med" className={inp} value={f.med} onChange={set("med")} maxLength={300} /></Field>
          <Field label="حالات مزمنة"><input id="f-cond" className={inp} value={f.cond} onChange={set("cond")} maxLength={300} /></Field>
        </div></Card>
        <div className="grid content-start gap-3 sm:gap-4">
          <Card><CardTitle>جهة اتصال للطوارئ</CardTitle><div className="mt-4 grid gap-4">
            <Field label="الاسم والصلة"><input id="f-ecn" className={inp} value={f.ecn} onChange={set("ecn")} maxLength={80} /></Field>
            <Field label="رقم الهاتف"><input id="f-ecp" dir="ltr" inputMode="tel" className={inp} value={f.ecp} onChange={set("ecp")} maxLength={20} /></Field>
          </div></Card>
          <Card><CardTitle>ملاحظات مشفّرة (اختيارية)</CardTitle>
            <p className="mt-2 text-sm leading-[1.8] text-muted-foreground">تُشفّر على جهازك بتشفير AES-GCM. لا يقرؤها إلا من يعرف الرقم السري. تذكّر الرقم، فلا يمكن استعادته.</p>
            <div className="mt-4 grid gap-4"><Field label="الملاحظات"><textarea id="f-note" className="fy-focus min-h-24 w-full rounded-2xl bg-muted p-4 text-start" value={f.note} onChange={set("note")} maxLength={500} /></Field>
              <Field label="الرقم السري"><input id="f-pin" dir="ltr" type="password" className={inp} value={f.pin} onChange={set("pin")} /></Field></div>
          </Card>
          {err ? <p id="new-err" role="alert" className="rounded-2xl bg-[var(--fy-rose-bg)] px-4 py-2.5 text-sm text-[var(--fy-rose)]">{err}</p> : null}
          <Magnetic onClick={create} className="fy-primary"><span id="create">{busy ? "جارٍ الإنشاء…" : "إنشاء البطاقة ورمز QR"}</span></Magnetic>
        </div>
      </div>
    </motion.div>
  );
}

/* ---- card ---- */
function CardView({ c, demo }: { c: C.Card; demo: boolean }) {
  const [pin, setPin] = useState(""), [note, setNote] = useState<string | null>(null), [bad, setBad] = useState(false), [copied, setCopied] = useState(false);
  const link = location.href.split("#")[0] + "#" + C.toHash(c);
  let qr = ""; try { qr = C.qrDataUrl(link, 3); } catch {}
  const tel = C.telOf(c[8]);
  const age = c[2] ? Math.floor((Date.now() - new Date(c[2]).getTime()) / 31557600000) : null;
  const rows: [string, string][] = [["الحساسية", c[4]], ["الأدوية الحالية", c[5]], ["حالات مزمنة", c[6]]];
  return (
    <motion.div key="card" variants={viewV} initial="hidden" animate="show" exit="exit">
      <div id="status" role="status" className="mb-3 rounded-2xl bg-[var(--fy-amber-bg)] px-4 py-3 leading-[1.8] text-[var(--fy-amber)]"><ShieldAlert className="me-2 inline h-5 w-5" />{demo ? "بطاقة تجريبية: كل بياناتها مثال." : "بيانات مدخلة من صاحب البطاقة وغير موثّقة طبياً."}</div>
      <div className="grid gap-3 sm:gap-4 md:grid-cols-[1fr_300px]">
        <Card><div id="paper">
          <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="text-sm text-muted-foreground">بطاقة طوارئ صحية</p><h1 id="c-name" className="mt-1 break-words text-[28px] font-bold leading-[1.4]">{c[1]}</h1>{age !== null && age >= 0 && age < 130 ? <p className="text-muted-foreground">العمر: {age} سنة</p> : null}</div>
            <div className="grid h-20 w-20 flex-none place-items-center rounded-3xl bg-[var(--fy-rose-bg)] text-center text-[var(--fy-rose)]"><div><small className="block text-[11px]">فصيلة الدم</small><b id="c-blood" dir="ltr" className="text-[26px]">{c[3] === "غير معروفة" ? "؟" : c[3]}</b></div></div></div>
          <dl className="mt-5 grid gap-3">{rows.map(([k, v]) => <div key={k} className="rounded-2xl bg-muted px-4 py-3"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="mt-0.5 break-words font-medium">{v || "لم تُذكر"}</dd></div>)}</dl>
          <div className="mt-3 rounded-2xl bg-muted px-4 py-3"><p className="text-sm text-muted-foreground">جهة اتصال للطوارئ</p><p className="mt-0.5 break-words font-medium">{c[7] || "لم تُذكر"}</p>
            {tel ? <a id="call" href={"tel:" + tel} className="fy-primary mt-3 flex h-12 items-center justify-center gap-2 rounded-full font-medium"><Phone className="h-5 w-5" /><span dir="ltr">{c[8]}</span></a> : c[8] ? <p dir="ltr" className="mt-1 text-start">{c[8]}</p> : null}</div>
        </div>
          {c[10] ? <div className="mt-3 rounded-2xl border border-dashed border-[var(--border)] p-4"><p className="flex items-center gap-2 font-medium"><KeyRound className="h-5 w-5" />ملاحظات مشفّرة</p>
            {note === null ? <form className="mt-3 flex gap-2" onSubmit={async (e) => { e.preventDefault(); const t = await C.unseal(c[10], pin); if (t === null) setBad(true); else { setBad(false); setNote(t); } }}>
              <input id="pin" dir="ltr" type="password" placeholder="الرقم السري" value={pin} onChange={(e) => setPin(e.target.value)} className="fy-focus h-12 min-w-0 flex-1 rounded-full bg-muted px-5 text-start" />
              <button id="unlock" type="submit" className="fy-primary h-12 flex-none rounded-full px-5 font-medium"><Unlock className="inline h-4 w-4" /> فتح</button></form>
              : <p id="private" className="mt-3 whitespace-pre-wrap break-words rounded-2xl bg-muted px-4 py-3">{note}</p>}
            {bad ? <p id="pin-err" role="alert" className="mt-2 text-sm text-[var(--fy-rose)]">الرقم السري غير صحيح.</p> : null}</div> : null}
        </Card>
        <Card><CardTitle>رمز QR</CardTitle>
          <div id="qr" className="mx-auto mt-4 grid place-items-center rounded-2xl bg-white p-3">{qr ? <img alt="رمز QR للبطاقة" src={qr} width={236} height={236} style={{ width: 236, height: 236 }} /> : <p className="p-6 text-sm text-black">الرابط أطول من أن يحمله رمز QR.</p>}</div>
          <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">اطبعه أو خذ لقطة شاشة واجعله خلفية شاشة القفل.</p>
          <div className="mt-4 grid gap-2"><button id="copy" type="button" className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium" onClick={() => { copy(link); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>{copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}{copied ? "نُسخ" : "نسخ الرابط"}</button>
            <button type="button" className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium" onClick={() => window.print()}><Printer className="h-5 w-5" />طباعة</button>
            <button type="button" className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium" onClick={() => { if (!downloadQr(link, "sijil-qr.png")) alert("الرابط أطول من أن يحمله رمز QR."); }}><Download className="h-5 w-5" />حفظ رمز QR كصورة</button>
            <a href={waUrl("بطاقة طوارئ صحية: " + c[1] + "\n" + link)} target="_blank" rel="noopener noreferrer" className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium"><Share2 className="h-5 w-5" />إرسال عبر واتساب</a>
            {!demo ? <button type="button" className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium" onClick={() => { C.pushHist(c); }}><Check className="h-5 w-5" />حفظ على هذا الجهاز</button> : null}</div>
        </Card>
      </div>
    </motion.div>
  );
}

function SettingsView({ dark, setDark, accent, setAccent }: { dark: boolean; setDark: (b: boolean) => void; accent: string; setAccent: (a: string) => void }) {
  const [bk, setBk] = useState("");
  return (
    <motion.div key="settings" variants={viewV} initial="hidden" animate="show" exit="exit">
      <ViewHead id="h-set" title="الإعدادات" sub="المظهر وحدود المشروع." />
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
        <Card><CardTitle>المظهر</CardTitle><div className="mt-4"><Seg id="theme" label="السمة" value={dark ? "dark" : "light"} onChange={(v) => setDark(v === "dark")} options={[{ id: "light", label: "فاتح" }, { id: "dark", label: "داكن" }]} /></div>
          <p className="mb-2 mt-5 text-sm font-medium text-muted-foreground">اللون</p>
          <div className="flex gap-3">{ACCENTS.map((a) => <button key={a[0]} type="button" aria-label={a[1]} aria-pressed={accent === a[0]} onClick={() => setAccent(a[0])} className="fy-focus grid h-11 w-11 place-items-center rounded-full" style={{ background: a[0], boxShadow: accent === a[0] ? "0 0 0 3px var(--card),0 0 0 5px " + a[0] : "none" }}>{accent === a[0] ? <Check className="h-5 w-5 text-white" /> : null}</button>)}</div></Card>
        <Card><CardTitle>نسخة احتياطية</CardTitle><p className="mt-2 leading-[1.9] text-muted-foreground">بطاقاتك محفوظة في متصفحك فقط. إن مسحت بيانات المتصفح أو غيّرت الهاتف تفقدها. احفظ نسخة في ملف واستعدها على أي جهاز.</p>
          <div className="mt-4 grid gap-3"><button id="bk-export" type="button" onClick={() => { const n = exportBackup("sijil-", "sijil-backup.json"); setBk(n ? "حُفظت النسخة (" + n + " عناصر)." : "لا توجد بيانات لحفظها بعد."); }} className="fy-ghost fy-focus flex h-12 items-center justify-center gap-2 rounded-full font-medium"><Download className="h-4 w-4" />حفظ نسخة احتياطية</button>
            <label className="fy-ghost fy-focus flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full font-medium"><Upload className="h-4 w-4" />استعادة من ملف<input id="bk-import" type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (!f) return; try { const n = await importBackup(f, "sijil-"); setBk("استُعيدت " + n + " عناصر. أعد فتح الصفحة."); } catch { setBk("الملف ليس نسخة احتياطية صالحة لهذا التطبيق."); } }} /></label>
            {bk ? <p id="bk-msg" role="status" className="text-sm text-muted-foreground">{bk}</p> : null}</div></Card>
        <Card><CardTitle>حدود صريحة</CardTitle><ul className="mt-3 list-disc space-y-2 ps-5 leading-[1.9] text-muted-foreground"><li>لا يوجد مستخدمون حتى الآن، وهو نموذج أولي يعمل فعلاً.</li><li>البيانات غير موثّقة طبياً، وصاحبها هو من كتبها.</li><li>من يملك الرابط يقرأ البطاقة الأساسية. فقط الملاحظات المشفّرة محمية برقم سري.</li><li>لا يُرسل شيء إلى أي خادم. كل البيانات في الرابط وفي متصفحك.</li></ul></Card>
      </div>
    </motion.div>
  );
}
const ACCENTS = [["#c9482b", "مرجاني"], ["#257de0", "أزرق"], ["#0f7f6b", "أخضر"], ["#6d3f9e", "بنفسجي"]];

const LAND_STEPS = [["اكتب بياناتك الطارئة", "الاسم وفصيلة الدم والحساسية والأدوية والحالات المزمنة وجهة اتصال. كل الحقول عدا الاسم اختيارية."], ["احصل على رمز QR", "تحفظ الرمز كصورة على شاشة القفل أو في المحفظة، أو تطبعه وتحمله معك. تتوقف الخصوصية على ما تكتبه فيه."], ["يمسحه من يجدك", "يفتح أي شخص الرمز بكاميرا هاتفه فتظهر البطاقة بوضوح مع زر اتصال. ملاحظاتك الحساسة اختيارية ومشفّرة برقم سري."]];
const LAND_LIMITS = ["البيانات مدخلة من صاحبها وغير موثّقة طبياً ولا من جهة صحية. لا تُستخدم بديلاً عن السجل الطبي.", "من يملك الرمز أو الرابط يقرأ البطاقة الأساسية. لا تضع فيها ما لا تريد أن يراه من يجد الرمز.", "الملاحظات المشفّرة محمية برقم سري تختاره، وإن نسيته فلا يمكن استعادتها.", "البيانات على جهازك فقط، فاحفظ نسخة احتياطية. نموذج أولي يعمل فعلاً، وليس له مستخدمون حتى الآن."];
function HeroVisual() {
  const [qr] = useState(() => { try { return C.qrDataUrl(location.href.split("#")[0], 4); } catch { return ""; } });
  const line = (w: string) => <span className="block h-2.5 rounded-full bg-[var(--fy-soft)]" style={{ width: w }} />;
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[380px]">
      <div className="absolute -inset-4 -z-10 rounded-[36px] bg-[var(--fy-soft)] opacity-70 blur-2xl" />
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: E_OUT }} className="rounded-[26px] bg-card p-6 shadow-[var(--fy-shadow)]">
        <div className="flex items-start justify-between"><div><p className="text-[12px] text-muted-foreground">بطاقة طوارئ صحية</p><div className="mt-2 grid gap-2">{line("130px")}{line("90px")}</div></div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--fy-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--fy-text)]"><Check className="h-3.5 w-3.5" />تعمل بدون إنترنت</span></div>
        <div className="mt-5 grid gap-2.5">{["فصيلة الدم", "الحساسية", "جهة الاتصال"].map((x) => <div key={x} className="flex items-center justify-between gap-6 text-[12px] text-muted-foreground"><span>{x}</span>{line("44%")}</div>)}</div>
        <div className="mt-6 grid place-items-center">{qr ? <img alt="" src={qr} className="h-[120px] w-[120px] rounded-lg bg-white p-1.5" style={{ imageRendering: "pixelated" }} /> : null}</div>
      </motion.div>
    </div>
  );
}
function Landing() {
  return (
    <motion.div key="landing" variants={viewV} initial="hidden" animate="show" exit="exit" className="mx-auto w-full max-w-[1080px]">
      <section className="grid items-center gap-10 py-6 sm:py-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--fy-soft)] px-3.5 py-1 text-[13px] font-semibold text-[var(--fy-text)]"><span className="h-1.5 w-1.5 rounded-full bg-current" />بدون حساب وبدون خادم</p>
          <h1 className="text-[40px] font-bold leading-[1.3] sm:text-[58px]">بطاقتك الصحية<br />في رمز واحد.</h1>
          <p className="mt-5 max-w-[50ch] text-[17px] leading-[2] text-muted-foreground">فصيلة الدم والحساسية والأدوية وجهة اتصال للطوارئ، في رمز QR يُقرأ بأي كاميرا بدون إنترنت. البيانات في الرابط نفسه لا على خادم.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Magnetic onClick={() => (location.hash = "#new")} className="fy-primary">بطاقة جديدة</Magnetic><a href="#app" className="fy-ghost fy-focus inline-flex h-12 items-center rounded-full px-7 font-medium">افتح التطبيق</a></div>
        </div>
        <HeroVisual />
      </section>
      <section className="grid gap-6 border-t border-[var(--border)] py-12 md:grid-cols-[.8fr_1.2fr]"><h2 className="text-[26px] font-bold leading-[1.5]">في الطوارئ، لا أحد يعرف ما تعرفه.</h2><p className="max-w-[60ch] text-[17px] leading-[2] text-muted-foreground">فصيلة دمك، حساسيتك من دواء ما، وأدويتك الدائمة معلومات تنقذ وقتاً حين لا تستطيع الكلام. تضيع في الذاكرة أو في ورقة قديمة، ولا يملك من حولك طريقة سريعة للوصول إليها.</p></section>
      <section className="border-t border-[var(--border)] py-12"><h2 className="text-[26px] font-bold">كيف يعمل، في ثلاث خطوات</h2>
        <ol className="relative mt-8 grid gap-8 before:absolute before:inset-y-2 before:start-[17px] before:w-[2px] before:bg-[var(--border)] md:grid-cols-3 md:before:hidden">{LAND_STEPS.map((x, i) => <li key={i} className="relative flex gap-5 md:block"><span className="fy-primary relative z-10 grid h-9 w-9 flex-none place-items-center rounded-full font-bold">{i + 1}</span><div className="md:mt-4"><h3 className="text-[19px] font-semibold">{x[0]}</h3><p className="mt-1.5 leading-[1.95] text-muted-foreground">{x[1]}</p></div></li>)}</ol></section>
      <section className="grid gap-6 border-t border-[var(--border)] py-12 md:grid-cols-[.8fr_1.2fr]"><div><h2 className="text-[26px] font-bold">حدود صريحة</h2><p className="mt-2 text-muted-foreground">نقولها قبل أن تسأل.</p></div><ul className="grid gap-3">{LAND_LIMITS.map((x) => <li key={x} className="flex gap-3 leading-[1.9]"><span className="mt-[13px] h-1.5 w-1.5 flex-none rounded-full bg-[var(--fy-mark)]" /><span className="text-muted-foreground">{x}</span></li>)}</ul></section>
      <section className="fy-hero relative mb-8 rounded-[28px] px-6 py-10 sm:px-10"><h2 className="text-[26px] font-bold">اصنع بطاقتك الآن</h2><p className="mt-2 max-w-[50ch] leading-[1.9] opacity-80">لا حساب ولا تثبيت.</p><a href="#new" className="relative z-10 mt-5 inline-flex h-12 items-center rounded-full bg-white px-7 font-semibold text-[#14202a] transition-transform active:scale-[.97]">بطاقة جديدة</a></section>
    </motion.div>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash.slice(1)), [dark, setDark] = useState(() => localStorage.getItem("sijil-xx-dark") === "1"), [accent, setAccent] = useState(() => localStorage.getItem("sijil-xx-accent") || "#c9482b");
  const [, tick] = useState(0);
  useEffect(() => { const h = () => { setHash(location.hash.slice(1)); scrollTop(); tick((x) => x + 1); }; addEventListener("hashchange", h); return () => removeEventListener("hashchange", h); }, []);
  useEffect(() => { localStorage.setItem("sijil-xx-dark", dark ? "1" : "0"); localStorage.setItem("sijil-xx-accent", accent); document.documentElement.style.background = dark ? "#0b1622" : "#cfe5f8"; }, [dark, accent]);
  const parsed = useMemo(() => (hash.startsWith("r=") ? C.parse(hash) : null), [hash]);
  const view: View = hash === "new" ? "new" : hash === "settings" ? "settings" : "home";
  const go = (v: View) => { location.hash = NAV.find((n) => n.id === v)!.hash || "#"; };
  const stats = { total: C.getHist().length };
  const demo = false;
  const landing = hash === "";
  return (
    <MotionConfig reducedMotion="user">
      <style>{STYLE}{FONT_CSS}{GLASS}{"@media print{.fy-root>div>aside,.fy-root nav,.fy-root header,.fy-root footer{display:none!important}.fy-root{background:#fff!important}}"}</style>
      <div dir="rtl" lang="ar" className={`fy-root min-h-screen ${dark ? "fy-dark" : ""}`} style={{ ["--fy-a" as any]: accent }}>
        <div className="mx-auto flex max-w-[1080px] gap-5 p-4 pb-[120px] lg:p-8 lg:pb-8">
          
          <div className="min-w-0 flex-1">
            <header className="fy-top px-1 pt-1">
              <a href={landing ? "#" : "#app"} className="flex items-center gap-2.5"><Logo className="h-10 w-10 text-[var(--fy-mark)]" /><Wordmark size={32} /></a>
              {landing ? null : <nav aria-label="التنقل الرئيسي" className="fy-tabs bg-card">{NAV.map((n) => { const on = n.id === view, Icon = n.icon; return (<button key={n.id} type="button" aria-current={on ? "page" : undefined} onClick={() => go(n.id)} className={`fy-focus relative flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? "bg-[var(--solid)] text-foreground shadow-[0_6px_18px_-8px_rgba(0,0,0,.4)]" : "text-muted-foreground hover:text-foreground"}`}><Icon className="h-4 w-4" strokeWidth={1.9} />{n.label}</button>); })}</nav>}
              <span className="hidden items-center gap-2 rounded-full bg-card px-4 py-2 text-sm text-muted-foreground xl:flex"><span className="h-2 w-2 rounded-full bg-[var(--fy-700)]" />يعمل بدون إنترنت بعد أول تحميل</span>
              <button type="button" onClick={() => setDark(!dark)} aria-label={dark ? "الوضع الفاتح" : "الوضع الداكن"} className="fy-focus ms-auto grid h-11 w-11 place-items-center rounded-full bg-card lg:ms-0">{dark ? <Sun className="h-5 w-5" strokeWidth={1.7} /> : <Moon className="h-5 w-5" strokeWidth={1.7} />}</button>
            </header>
            <main>
              {hash.startsWith("r=") && !parsed ? <Card><p role="alert" className="text-[var(--fy-rose)]">رابط البطاقة غير صالح أو مقطوع.</p><a href="#app" className="fy-primary mt-3 flex h-12 items-center justify-center rounded-full font-medium">الرئيسية</a></Card> : null}
              <AnimatePresence mode="wait">
                {landing ? <Landing key="l" /> : parsed ? <CardView key={C.toHash(parsed).slice(-20)} c={parsed} demo={demo} /> : view === "new" ? <NewView key="n" /> : view === "settings" ? <SettingsView key="s" dark={dark} setDark={setDark} accent={accent} setAccent={setAccent} /> : <HomeView key="h" />}
              </AnimatePresence>
            </main>
            <footer className="mt-8 border-t border-[var(--border)] px-1 pt-4 text-[13px] leading-[1.9] text-[var(--fy-faint)]">
              <p>سجل نموذج أولي مفتوح المصدر وليس جهازاً أو خدمة طبية. لا يتم حفظ أي بيانات خارج جهازك.</p>
              <p>التصميم مبني على «Liquid Glass Insights Dashboard» من automateflows (21st.dev)، بإعادة تخصيص كاملة. الخطوط: Readex Pro وعارف رقعة (OFL). المكتبات: qrcode-generator (MIT)، jsQR (Apache-2.0).</p>
            </footer>
          </div>
        </div>
        {landing ? null : <TabBar view={view} go={go} />}
      </div>
    </MotionConfig>
  );
}
