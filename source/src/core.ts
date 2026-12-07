import qrcode from "qrcode-generator";
import jsQR from "jsqr";
export { jsQR };
const enc = new TextEncoder(), dec = new TextDecoder();
export const BLOODS = ["غير معروفة", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
export type Card = string[]; // [v,name,dob,blood,allergies,meds,conditions,ecName,ecPhone,created,enc]
export const b64uEnc = (bytes: ArrayBuffer | Uint8Array) => { let s = ""; new Uint8Array(bytes as any).forEach((b) => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
export const b64uDec = (str: string) => { let b = str.replace(/-/g, "+").replace(/_/g, "/"); while (b.length % 4) b += "="; const bin = atob(b), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; };
export const today = () => new Date().toISOString().slice(0, 10);
export const toHash = (c: Card) => "r=" + b64uEnc(enc.encode(JSON.stringify(c)));
export function parse(h: string): Card | null {
  try {
    const m = /^r=([A-Za-z0-9_-]+)$/.exec(h.replace(/^#/, "")); if (!m) return null;
    const a = JSON.parse(dec.decode(b64uDec(m[1])));
    if (!Array.isArray(a) || a.length !== 11 || a[0] !== "1" || a.some((x: any) => typeof x !== "string")) return null;
    if (!BLOODS.includes(a[3])) return null;
    return a as Card;
  } catch { return null; }
}
export const telOf = (p: string) => (/^\+?[0-9 ()-]{5,20}$/.test(p.trim()) ? p.replace(/[^0-9+]/g, "") : "");
const ITER = 200000;
async function key(pin: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt as any, iterations: ITER, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
export async function seal(text: string, pin: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(pin, salt), enc.encode(text));
  return [b64uEnc(salt), b64uEnc(iv), b64uEnc(ct)].join(".");
}
export async function unseal(s: string, pin: string): Promise<string | null> {
  try { const [a, b, c] = s.split("."); const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64uDec(b) as any }, await key(pin, b64uDec(a)), b64uDec(c) as any); return dec.decode(pt); } catch { return null; }
}
export const qrDataUrl = (text: string, cell = 3) => { const q = qrcode(0, "L"); q.addData(text); q.make(); return q.createDataURL(cell, 0); };
export function decodeImage(file: File): Promise<string | null> {
  return new Promise((res) => { const img = new Image(); img.onload = () => { const pad = 48, c = document.createElement("canvas"); c.width = img.naturalWidth + pad * 2; c.height = img.naturalHeight + pad * 2; const x = c.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, pad, pad); const d = x.getImageData(0, 0, c.width, c.height), r = jsQR(d.data, d.width, d.height, { inversionAttempts: "attemptBoth" }); URL.revokeObjectURL(img.src); res(r ? r.data : null); }; img.onerror = () => res(null); img.src = URL.createObjectURL(file); });
}
export type H = { name: string; hash: string; at: string };
export const getHist = (): H[] => { try { return JSON.parse(localStorage.getItem("sijil-hist") || "[]"); } catch { return []; } };
export const pushHist = (c: Card) => { const h = getHist().filter((x) => x.name !== c[1]); h.unshift({ name: c[1], hash: toHash(c), at: today() }); try { localStorage.setItem("sijil-hist", JSON.stringify(h.slice(0, 20))); } catch {} };
export const demoCard = (): Card => ["1", "مثال: اسم تجريبي", "2000-01-01", "O+", "مثال: البنسلين", "مثال: دواء تجريبي", "مثال: حالة تجريبية", "مثال: جهة اتصال", "+218000000000", today(), ""];
