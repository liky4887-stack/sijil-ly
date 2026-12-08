import qrcode from "qrcode-generator";
const save = (name: string, href: string) => { const a = document.createElement("a"); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
export function exportBackup(prefix: string, name: string): number {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i)!; if (k.startsWith(prefix)) data[k] = localStorage.getItem(k) || ""; }
  const blob = new Blob([JSON.stringify({ app: prefix, v: 1, data })], { type: "application/json" });
  const u = URL.createObjectURL(blob); save(name, u); setTimeout(() => URL.revokeObjectURL(u), 4000);
  return Object.keys(data).length;
}
export async function importBackup(file: File, prefix: string): Promise<number> {
  if (file.size > 2_000_000) throw new Error("size");
  const j = JSON.parse(await file.text());
  if (!j || j.app !== prefix || typeof j.data !== "object") throw new Error("format");
  let n = 0;
  for (const [k, v] of Object.entries(j.data as Record<string, unknown>)) { if (typeof v === "string" && k.startsWith(prefix) && v.length < 400_000) { localStorage.setItem(k, v); n++; } }
  return n;
}
/** QR as a PNG with a quiet zone, for printing or saving to the phone gallery. */
export function downloadQr(text: string, name: string): boolean {
  let q; try { q = qrcode(0, "L"); q.addData(text); q.make(); } catch { return false; }
  const n = q.getModuleCount(), cell = Math.max(6, Math.floor(1100 / (n + 8))), pad = cell * 4, size = n * cell + pad * 2;
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, size, size); g.fillStyle = "#000";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(pad + k * cell, pad + r * cell, cell, cell);
  save(name, c.toDataURL("image/png")); return true;
}
export const waUrl = (text: string) => "https://wa.me/?text=" + encodeURIComponent(text);
/** Lock-screen wallpaper PNG (1170x2532): name, blood type and the QR only. Details stay behind the QR. */
export async function downloadLockScreen(link: string, name: string, blood: string, file: string): Promise<boolean> {
  let q; try { q = qrcode(0, "L"); q.addData(link); q.make(); } catch { return false; }
  try { await document.fonts.load("700 64px 'Readex Pro'"); } catch {}
  const W = 1170, H = 2532, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#FFFFFF"); bg.addColorStop(1, "#F1DE9A"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.direction = "rtl"; g.textAlign = "center"; g.fillStyle = "#241d0a";
  g.font = "700 74px 'Readex Pro', sans-serif"; g.fillText("بطاقة طوارئ صحية", W / 2, 1000);
  g.font = "600 92px 'Readex Pro', sans-serif"; g.fillText(name.slice(0, 28), W / 2, 1130);
  if (blood && blood !== "غير معروفة") { g.fillStyle = "#8a6f1f"; g.font = "700 84px 'Readex Pro', sans-serif"; g.fillText("فصيلة الدم  " + blood, W / 2, 1250); }
  const n = q.getModuleCount(), cell = Math.floor(640 / (n + 6)), pad = cell * 3, size = n * cell + pad * 2, x0 = (W - size) / 2, y0 = 1330;
  g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x0, y0, size, size, 28); g.fill(); g.fillStyle = "#000";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x0 + pad + k * cell, y0 + pad + r * cell, cell, cell);
  g.fillStyle = "#4d3f12"; g.font = "400 48px 'Readex Pro', sans-serif"; g.fillText("امسح الرمز بأي كاميرا", W / 2, y0 + size + 90);
  save(file, c.toDataURL("image/png")); return true;
}

/** Wallet-size card PNG (85.6 x 54 mm at 300 dpi = 1011 x 638): name, blood type, QR. Details stay behind the QR. */
export async function downloadWalletCard(link: string, name: string, blood: string, file: string): Promise<boolean> {
  let q; try { q = qrcode(0, "L"); q.addData(link); q.make(); } catch { return false; }
  try { await document.fonts.load("700 40px 'Readex Pro'"); } catch {}
  const W = 1011, H = 638, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!;
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#c9aa4a"; g.lineWidth = 6; g.beginPath(); g.roundRect(14, 14, W - 28, H - 28, 36); g.stroke();
  g.direction = "rtl"; g.textAlign = "right"; g.fillStyle = "#241d0a";
  g.font = "700 40px 'Readex Pro', sans-serif"; g.fillText("بطاقة طوارئ صحية", W - 60, 110);
  g.font = "600 52px 'Readex Pro', sans-serif"; g.fillText(name.slice(0, 18), W - 60, 250);
  if (blood && blood !== "غير معروفة") { g.fillStyle = "#6b5414"; g.font = "700 46px 'Readex Pro', sans-serif"; g.fillText("فصيلة الدم  " + blood, W - 60, 330); }
  g.fillStyle = "#4d3f12"; g.font = "400 28px 'Readex Pro', sans-serif"; g.fillText("امسح الرمز بأي كاميرا", W - 60, 560);
  const n = q.getModuleCount(), cell = Math.max(2, Math.floor(400 / (n + 4))), pad = cell * 2, size = n * cell + pad * 2, x0 = 60, y0 = Math.round((H - size) / 2) + 20;
  g.fillStyle = "#fff"; g.fillRect(x0, y0, size, size); g.fillStyle = "#000";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x0 + pad + k * cell, y0 + pad + r * cell, cell, cell);
  save(file, c.toDataURL("image/png")); return true;
}
