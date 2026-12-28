
// world.js episode "Telat Servis Motor, Biaya Bengkak Jadi Rp1,5 Juta?" — set & props khusus episode ini (aturan Bee: beda tiap script).
import { alat, muatTekstur } from './world-tools.js';
export { muatTekstur };
function ruang(A, X, cat, lantaiC, sign, bg, fg, furn, seed) {
  const { S, add, bx, G, gab, lantai, pl, papan } = A;
  const g = G(X, 0, 0), wl = S('plester', cat, 0.92);
  lantai(X - 3, X + 3, -2.5, 5, S('paving', lantaiC, 0.5), 0.8, 0);
  add(bx(6, 2.9, 0.12, 3), wl, 0, 1.45, -2.56, g);
  add(bx(0.12, 2.9, 7.5, 3), wl, 3.06, 1.45, 1.2, g);
  add(bx(0.12, 2.9, 7.5, 3), wl, -3.06, 1.45, 1.2, g);
  add(bx(6.2, 0.1, 7.6, 2.4), S('plester', '#fffaf0', 0.9), 0, 2.95, 1.2, g);
  add(pl(2.6, 0.55), papan(sign, 512, 220, bg, fg, 84), 0, 2.45, -2.48, g);
  const fc = S('kayu', furn, 0.6), fc2 = S('', furn, 0.5);
  // furnitur khas set ini: susunan berubah per seed
  const v = seed % 5;
  if (v === 0) { // rak dinding + meja panjang
    for (let r = 0; r < 3; r++) { add(bx(3.2, 0.05, 0.3, 1.2, 0.01), fc, -0.7, 0.95 + r * 0.5, -2.35, g);
      for (let i = 0; i < 6; i++) add(bx(0.17, 0.3, 0.04, 1, 0.01), S('', ['#2fb5a8','#ff8ab0','#ffd23a','#6f8fe0','#ef7f5a','#7ee2a8'][(i + r + seed) % 6], 0.4), -2.05 + i * 0.54, 1.13 + r * 0.5, -2.35, g); }
    add(bx(2.2, 0.08, 0.7, 1.2, 0.01), fc, 1.5, 0.78, -1.7, g);
    for (const a of [-1, 1]) add(bx(0.07, 0.78, 0.6, 1), fc, 1.5 + a * 1.0, 0.39, -1.7, g);
  } else if (v === 1) { // sofa + meja rendah + lampu
    add(bx(2.0, 0.3, 0.85, 1.4, 0.06), fc2, -1.6, 0.32, -1.9, g);
    add(bx(2.0, 0.62, 0.2, 1.4, 0.07), fc2, -1.6, 0.66, -2.28, g);
    for (const a of [-1, 1]) add(bx(0.22, 0.5, 0.85, 1.4, 0.07), fc2, -1.6 + a * 1.05, 0.42, -1.9, g);
    add(bx(1.2, 0.06, 0.6, 1.2, 0.01), fc, -1.6, 0.42, -0.95, g);
    add(bx(0.05, 1.6, 0.05), A.hitam, 2.3, 0.8, -2.1, g);
    add(A.cy(0.16, 0.24, 0.34, 18), S('', '#ffd8a8', 0.6, { em: '#ffb86a', ei: 0.7 }), 2.3, 1.75, -2.1, g);
  } else if (v === 2) { // counter L + etalase
    add(bx(3.4, 0.95, 0.7, 1.2, 0.02), fc, -0.6, 0.48, -1.95, g);
    add(bx(3.5, 0.06, 0.78, 1.2, 0.01), S('', '#f7f4ea', 0.35), -0.6, 0.99, -1.95, g);
    add(bx(0.7, 0.95, 2.2, 1.2, 0.02), fc, 2.35, 0.48, -1.0, g);
    add(bx(2.4, 1.1, 0.05, 1), S('', '#bfe3f2', 0.15), -0.6, 1.85, -2.42, g);
    for (let i = 0; i < 5; i++) add(bx(0.3, 0.42, 0.1, 1, 0.02), S('', ['#ffd23a','#7ee2a8','#ff8ab0','#6f8fe0','#ef7f5a'][(i + seed) % 5], 0.4), -1.8 + i * 0.6, 1.24, -1.95, g);
  } else if (v === 3) { // meja kerja + monitor + kursi
    add(bx(2.6, 0.07, 0.85, 1.2, 0.01), fc, -0.9, 0.76, -2.0, g);
    for (const a of [-1, 1]) add(bx(0.07, 0.76, 0.75, 1), fc, -0.9 + a * 1.2, 0.38, -2.0, g);
    for (let i = 0; i < 3; i++) { add(bx(0.62, 0.4, 0.04, 1, 0.01), A.hitam, -1.7 + i * 0.8, 1.12, -2.2, g);
      add(bx(0.56, 0.34, 0.02, 1, 0.01), S('', '#16233f', 0.2, { em: ['#37b6e0','#37e08b','#ff8ad8'][i], ei: 0.5 }), -1.7 + i * 0.8, 1.12, -2.17, g); }
    add(bx(0.5, 0.08, 0.5, 1.4, 0.03), fc2, -0.9, 0.48, -1.25, g);
    add(bx(0.5, 0.6, 0.09, 1.4, 0.03), fc2, -0.9, 0.85, -1.48, g);
  } else { // bangku panjang + pot tanaman + jendela besar
    add(bx(2.6, 0.07, 0.42, 1.2, 0.01), fc, -1.2, 0.46, -2.15, g);
    for (const a of [-1, 1]) add(bx(0.07, 0.46, 0.36, 1), fc, -1.2 + a * 1.15, 0.23, -2.15, g);
    add(bx(1.5, 1.3, 0.05, 1), S('', '#cfe9ff', 0.15), 1.7, 1.75, -2.46, g);
    add(bx(1.62, 0.07, 0.09), fc, 1.7, 2.43, -2.46, g); add(bx(1.62, 0.07, 0.09), fc, 1.7, 1.07, -2.46, g);
    for (const px of [-2.5, 2.6]) { add(A.cy(0.2, 0.15, 0.36, 16), S('', '#c86a4a', 0.7), px, 0.18, -1.6, g);
      add(A.sp(0.34, 16), S('', '#4f8f4a', 0.8), px, 0.68, -1.6, g); }
  }
  gab(g); return g;
}
function prop(A, kind, name, label, color) {
  const { S, add, bx, cy, sp, tor, gab, pr, pl, papan, hitam, krom } = A;
  const g = pr(name), C = S('', color, 0.45);
  if (kind === 'hp') {
    add(bx(0.85, 1.7, 0.09, 1.4, 0.09), S('', '#1b1b2b', 0.35), 0, 0.9, 0, g);
    add(bx(0.74, 1.56, 0.02, 1, 0.05), S('', '#16233f', 0.2, { em: color, ei: 0.45 }), 0, 0.9, 0.05, g);
    for (const s of [-1, 1]) { add(sp(0.11, 16), S('', '#ffffff', 0.4), s * 0.17, 1.25, 0.07, g);
      add(sp(0.05, 12), hitam, s * 0.17, 1.23, 0.16, g); add(sp(0.19, 16), S('kulit', '#e8b088', 0.7), s * 0.52, 1.05, 0, g); }
    add(pl(0.7, 0.24), papan(label, 512, 180, '#ffffff', '#1d1a20', 92), 0, 0.45, 0.07, g);
  } else if (kind === 'baterai') {
    add(bx(0.62, 1.25, 0.4, 1.4, 0.06), C, 0, 0.68, 0, g);
    add(bx(0.3, 0.14, 0.24, 1.2, 0.03), krom, 0, 1.38, 0, g);
    add(bx(0.5, 0.2, 0.02, 1, 0.01), S('', '#ffd23a', 0.4, { em: '#ffb02a', ei: 0.8 }), 0, 0.95, 0.21, g);
    add(pl(0.58, 0.22), papan(label, 512, 180, '#1d1a20', '#ffd23a', 96), 0, 0.42, 0.21, g);
  } else if (kind === 'api') {
    for (let i = 0; i < 5; i++) add(cy(0.02, 0.2 - i * 0.025, 0.9 - i * 0.09, 14), S('', ['#ff5a2a','#ff7a2a','#ffa02a','#ffc02a','#ffe36a'][i], 0.5, { em: '#ff7a2a', ei: 0.55, tr: 0.88 }), (i - 2) * 0.14, 0.5 + i * 0.05, 0, g, [0, 0, (i - 2) * 0.14]);
    add(cy(0.42, 0.5, 0.16, 20), hitam, 0, 0.08, 0, g);
    add(pl(0.72, 0.24), papan(label, 512, 180, '#7a1e0e', '#ffd23a', 104), 0, 1.32, 0.1, g);
  } else if (kind === 'kabel') {
    for (let i = 0; i < 3; i++) add(tor(0.34 - i * 0.05, 0.045), C, 0, 0.42 + i * 0.1, 0, g, [Math.PI / 2.4, 0, i * 0.4]);
    add(bx(0.2, 0.3, 0.14, 1.2, 0.03), S('', '#f7f4ea', 0.4), 0.42, 0.95, 0, g, [0, 0, -0.4]);
    for (const s of [-1, 1]) add(cy(0.018, 0.018, 0.16, 8), krom, 0.42 + s * 0.05, 1.16, 0, g);
    add(pl(0.72, 0.24), papan(label, 512, 180, '#1d1a20', color, 96), 0, 1.5, 0.1, g);
  } else if (kind === 'kunci') {
    add(tor(0.3, 0.07), C, -0.18, 1.05, 0, g);
    add(bx(0.72, 0.11, 0.09, 1.2, 0.03), C, 0.28, 1.05, 0, g);
    add(bx(0.11, 0.3, 0.09, 1.2, 0.02), C, 0.52, 0.88, 0, g);
    add(bx(0.11, 0.22, 0.09, 1.2, 0.02), C, 0.3, 0.92, 0, g);
    add(pl(0.76, 0.26), papan(label, 512, 180, '#1d1a20', color, 92), 0, 0.42, 0.1, g);
  } else if (kind === 'perisai') {
    add(bx(0.85, 1.15, 0.1, 1.4, 0.16), C, 0, 0.82, 0, g);
    add(bx(0.66, 0.94, 0.04, 1.4, 0.12), S('', '#ffffff', 0.4), 0, 0.82, 0.05, g);
    add(bx(0.14, 0.5, 0.05, 1, 0.02), C, -0.13, 0.78, 0.09, g, [0, 0, 0.6]);
    add(bx(0.14, 0.72, 0.05, 1, 0.02), C, 0.17, 0.88, 0.09, g, [0, 0, -0.6]);
    add(pl(0.8, 0.26), papan(label, 512, 180, '#123a2a', '#ffffff', 92), 0, 1.66, 0.1, g);
  } else if (kind === 'mata') {
    add(sp(0.46, 24), S('', '#ffffff', 0.35), 0, 1.05, 0, g).scale.set(1.25, 0.82, 0.7);
    add(sp(0.24, 20), C, 0, 1.05, 0.26, g).scale.set(1, 1, 0.55);
    add(sp(0.11, 16), hitam, 0, 1.05, 0.4, g).scale.set(1, 1, 0.5);
    for (let i = -2; i <= 2; i++) add(cy(0.016, 0.016, 0.3, 8), hitam, i * 0.2, 1.5, 0.1, g, [0, 0, -i * 0.28]);
    add(pl(0.8, 0.26), papan(label, 512, 180, '#7a1e1e', '#ffffff', 92), 0, 0.42, 0.1, g);
  } else if (kind === 'pin') {
    add(sp(0.34, 22), C, 0, 1.3, 0, g);
    add(cy(0.02, 0.23, 0.62, 18), C, 0, 0.8, 0, g, [Math.PI, 0, 0]);
    add(sp(0.15, 16), S('', '#ffffff', 0.4), 0, 1.34, 0.24, g);
    add(tor(0.42, 0.03), C, 0, 0.06, 0, g, [Math.PI / 2, 0, 0]);
    add(pl(0.86, 0.26), papan(label, 512, 180, '#ffffff', '#c22a2a', 80), 0, 1.92, 0.1, g);
  } else if (kind === 'gelembung') {
    add(bx(1.2, 0.66, 0.07, 1.4, 0.18), S('', '#ffffff', 0.5), 0, 1.35, 0, g);
    add(cy(0.02, 0.18, 0.42, 24), S('', '#ffffff', 0.5), -0.34, 0.92, 0, g, [0, 0, 0.5]);
    add(pl(1.08, 0.34), papan(label, 640, 200, '#ffffff', '#1d7a5c', 104), 0, 1.35, 0.05, g);
    for (let i = 0; i < 3; i++) add(sp(0.06, 12), C, -0.24 + i * 0.24, 0.98, 0.05, g);
  } else if (kind === 'brankas') {
    add(bx(1.0, 1.15, 0.7, 1.4, 0.05), C, 0, 0.62, 0, g);
    add(bx(0.84, 0.98, 0.05, 1.4, 0.04), S('', '#2c2c34', 0.45), 0, 0.62, 0.36, g);
    add(tor(0.2, 0.04), krom, 0.12, 0.66, 0.42, g);
    add(cy(0.09, 0.09, 0.07, 18), krom, 0.12, 0.66, 0.42, g, [Math.PI / 2, 0, 0]);
    add(pl(0.82, 0.26), papan(label, 512, 180, '#1d1a20', '#ffd23a', 96), 0, 1.48, 0.1, g);
  } else if (kind === 'amplop') {
    add(bx(1.15, 0.78, 0.06, 1.4, 0.03), S('', '#fff6e2', 0.6), 0, 1.0, 0, g);
    add(bx(1.15, 0.4, 0.03, 1, 0.02), C, 0, 1.24, 0.04, g, [0.5, 0, 0]);
    add(sp(0.13, 16), C, 0, 0.98, 0.07, g).scale.set(1, 1, 0.45);
    add(pl(1.0, 0.3), papan(label, 640, 190, '#7a1e1e', '#ffffff', 88), 0, 0.42, 0.1, g);
  } else if (kind === 'menara') {
    for (const s of [-1, 1]) add(cy(0.03, 0.055, 2.5, 8), krom, s * 0.34, 1.25, 0, g, [0, 0, s * 0.13]);
    for (let i = 0; i < 5; i++) add(bx(0.74 - i * 0.1, 0.04, 0.04), krom, 0, 0.4 + i * 0.48, 0, g);
    add(sp(0.09, 14), S('', '#ff5a5a', 0.4, { em: '#ff2a2a', ei: 1.2 }), 0, 2.6, 0, g);
    for (let i = 0; i < 3; i++) add(tor(0.26 + i * 0.19, 0.018), S('', color, 0.4, { em: color, ei: 0.9, tr: 0.4 }), 0, 2.42, 0.06, g);
    add(pl(0.72, 0.24), papan(label, 512, 180, '#0e2430', color, 100), 0, 0.24, 0.12, g);
  } else if (kind === 'tong') {
    add(cy(0.36, 0.29, 0.78, 22), C, 0, 0.4, 0, g);
    add(cy(0.4, 0.4, 0.08, 22), S('', '#2c5f4a', 0.45), 0, 0.83, 0, g);
    add(bx(0.34, 0.28, 0.02, 1, 0.01), S('', '#fff6e2', 0.6), 0, 0.46, 0.32, g);
    add(pl(0.84, 0.26), papan(label, 512, 180, '#123a2a', '#ffffff', 84), 0, 1.24, 0.1, g);
  } else if (kind === 'jam') {
    add(cy(0.48, 0.48, 0.09, 30), S('', '#ffffff', 0.4), 0, 1.12, 0, g, [Math.PI / 2, 0, 0]);
    add(tor(0.48, 0.045), C, 0, 1.12, 0.05, g);
    add(bx(0.05, 0.36, 0.03, 1, 0.01), hitam, 0.02, 1.26, 0.07, g, [0, 0, -0.5]);
    add(bx(0.05, 0.28, 0.03, 1, 0.01), hitam, -0.1, 1.05, 0.07, g, [0, 0, 1.1]);
    add(pl(0.72, 0.24), papan(label, 512, 180, '#1d1a20', color, 96), 0, 0.4, 0.1, g);
  } else if (kind === 'kalender') {
    add(bx(0.95, 1.1, 0.06, 1.4, 0.03), S('', '#ffffff', 0.6), 0, 1.02, 0, g);
    add(bx(0.95, 0.3, 0.03, 1, 0.02), C, 0, 1.42, 0.04, g);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++)
      add(sp(0.045, 10), S('', (r * 5 + i) % 4 ? '#c8ccd4' : '#e2473f', 0.5), -0.32 + i * 0.16, 1.08 - r * 0.24, 0.05, g);
    add(pl(0.9, 0.28), papan(label, 640, 190, '#7a1e1e', '#ffffff', 88), 0, 0.34, 0.1, g);
  } else if (kind === 'koin') {
    add(cy(0.52, 0.52, 0.12, 36), S('', '#ffd23a', 0.3, { em: '#e8a81c', ei: 0.45 }), 0, 1.08, 0, g, [Math.PI / 2, 0, 0]);
    add(tor(0.52, 0.05), S('', '#e8a81c', 0.35), 0, 1.08, 0.05, g);
    add(tor(0.38, 0.028), S('', '#fff0b8', 0.35), 0, 1.08, 0.07, g);
    add(pl(0.62, 0.34), papan('Rp', 384, 220, '#ffd23a', '#7a4a08', 150), 0, 1.08, 0.08, g);
    add(pl(0.94, 0.28), papan(label, 640, 190, '#123a2a', '#ffd23a', 96), 0, 0.34, 0.1, g);
  } else { // kotak bertumpuk
    add(bx(0.85, 0.62, 0.62, 1.2, 0.03), C, 0, 0.32, 0, g, [0, 0.15, 0]);
    add(bx(0.66, 0.5, 0.5, 1.2, 0.03), S('', '#c98f55', 0.8), 0.08, 0.88, 0, g, [0, -0.2, 0]);
    add(bx(0.48, 0.38, 0.4, 1.2, 0.02), C, -0.04, 1.32, 0, g, [0, 0.3, 0]);
    add(pl(0.92, 0.28), papan(label, 640, 190, '#1d1a20', '#ffd23a', 88), 0, 1.78, 0.1, g);
  }
  gab(g);
}
export function bangun(scene) {
  const A = alat(scene);
  ruang(A, 0, '#dcefe2', '#b8c8a8', 'BENGKEL\nMOTOR', '#123a2a', '#7ee2a8', '#4a9e6a', 63); // bengkel motor pagi
  ruang(A, 60, '#f6ecd8', '#d8c098', 'GANTI\nOLI', '#5c4412', '#ffd23a', '#c99668', 64); // ruang ganti oli
  ruang(A, 120, '#f2e0b8', '#c8a878', 'MESIN\nPANAS', '#6a4a1e', '#ffd23a', '#a87a4a', 65); // jalan motor panas
  ruang(A, 180, '#fff3d6', '#dcc8a8', 'TAGIHAN\nBENGKEL', '#7a5c12', '#ffffff', '#c8a04a', 66); // meja tagihan bengkel
  ruang(A, 240, '#e2f2e8', '#a8c8b8', 'CATAT\nKILOMETER', '#1e5c4a', '#ffffff', '#3a9e7a', 67); // teras catat kilometer
  ruang(A, 300, '#e8f2dc', '#b8c8a8', 'SISIHKAN\n50 RIBU', '#2e5c2e', '#ffffff', '#6a9e5c', 68); // meja sisih uang motor
  ruang(A, 360, '#d8ecd8', '#a8c898', 'MOTOR\nSEHAT', '#1e5c3a', '#d8ffe8', '#4a9e6a', 69); // jalan pulang lega
  prop(A, 'kotak', 'prop0', 'SERVIS MOTOR', '#3a9e7a');
  prop(A, 'kalender', 'prop1', 'TELAT 3 BULAN', '#e2473f');
  prop(A, 'amplop', 'prop2', 'TAGIHAN 1,5 JT', '#ffd23a');
  prop(A, 'gelembung', 'prop3', 'OLI DULU!', '#ffffff');
  prop(A, 'hp', 'prop4', 'CATAT KM', '#2e7a5c');
  prop(A, 'brankas', 'prop5', 'SISIH 50RB', '#2e7a5c');
  prop(A, 'koin', 'prop6', 'MaLiclips', '#ffd23a'); // identitas MaLiclips, tampil di outro
  return A.selesai();
}
