// world.js film Tech 2.5D "Foto Dihapus Belum Tentu Hilang" (sets-tech di-inline agar workflow render-film yang ada bisa memakainya).
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './world-tools.js';
import { ruangan, kampung } from './world-sets.js';
export { muatTekstur };
// Pustaka set & props Tech 2.5D — dipakai ulang antar episode.
// Set (selalu tampil di offset x jauh): dapurTech(120), tokoTech(180), serverTech(240).
// Props lewat world.p: tempatSampahDigital, hpRaksasa, rakServer, menaraSinyal,
// ikonLokasi, gelembungChat, rakProduk, mejaKasir, komporTech, sepatuProduk.

function ruang(A, X, cat, lantaiC) {
  const { S, add, bx, G, gab, lantai } = A;
  const g = G(X, 0, 0), wl = S('plester', cat, 0.92);
  lantai(X - 3, X + 3, -2.5, 5, S('paving', lantaiC, 0.5), 0.8, 0);
  add(bx(6, 2.9, 0.12, 3), wl, 0, 1.45, -2.56, g);
  add(bx(0.12, 2.9, 7.5, 3), wl, 3.06, 1.45, 1.2, g);
  add(bx(0.12, 2.9, 7.5, 3), wl, -3.06, 1.45, 1.2, g);
  add(bx(6.2, 0.1, 7.6, 2.4), S('plester', '#fffaf0', 0.9), 0, 2.95, 1.2, g);
  gab(g); return g;
}

function setsTech(A) {
  const { S, add, bx, cy, sp, tor, G, gab, pr, papan, pl, krom, hitam, tiap } = A;
  // ---- DAPUR (x=120): dinding mint, kabinet, kompor, kulkas mini, jendela
  { const g = ruang(A, 120, '#cfe8d8', '#e8dcc4');
    const kab = S('kayu', '#7fb069', 0.6);
    add(bx(3.6, 0.9, 0.6, 1.2, 0.02), kab, -0.8, 0.45, -2.15, g);
    add(bx(3.7, 0.06, 0.66, 1.2, 0.01), S('kayu', '#f0d8b0', 0.5), -0.8, 0.93, -2.15, g);
    add(bx(3.6, 0.8, 0.4, 1.2, 0.02), kab, -0.8, 2.25, -2.3, g);
    for (let i = 0; i < 4; i++) add(bx(0.8, 0.7, 0.03, 1, 0.01), S('kayu', '#8fc47e', 0.6), -2.15 + i * 0.9, 0.45, -1.84, g);
    add(bx(0.9, 1.9, 0.7, 1.4, 0.03), S('', '#e8eef2', 0.3), 2.2, 0.95, -2.1, g); // kulkas
    add(bx(0.86, 0.02, 0.02), hitam, 2.2, 1.35, -1.74, g);
    add(bx(1.1, 1.1, 0.05, 1), S('', '#bfe3f2', 0.15), -2.98, 1.8, -0.6, g, [0, Math.PI / 2, 0]); // jendela
    gab(g); }
  // ---- TOKO HP (x=180): dinding krem, etalase kaca, papan nama, rak dinding
  { const g = ruang(A, 180, '#f6e3c2', '#d9c8a8');
    add(pl(2.6, 0.55), papan('TOKO HP\nJUAL BELI', 512, 220, '#123a5c', '#ffd23a', 92), 0, 2.45, -2.48, g);
    for (let r = 0; r < 3; r++) { add(bx(3.4, 0.05, 0.3, 1.2, 0.01), S('kayu', '#c99668', 0.6), -0.6, 0.9 + r * 0.55, -2.35, g);
      for (let i = 0; i < 6; i++) add(bx(0.16, 0.32, 0.04, 1, 0.01), S('', ['#2fb5a8','#ff8ab0','#ffd23a','#6f8fe0','#ef7f5a','#7ee2a8'][(i + r) % 6], 0.4), -2.0 + i * 0.55, 1.09 + r * 0.55, -2.35, g); }
    gab(g); }
  // ---- RUANG SERVER / DIGITAL (x=240): dinding gelap biru, lantai gelap
  { const g = ruang(A, 240, '#22304a', '#2c3a55');
    add(pl(2.8, 0.5), papan('DATA\nTERSIMPAN', 512, 220, '#0e1a2e', '#7ee2ff', 88), 0, 2.5, -2.48, g);
    gab(g); }

  // ---- PROPS dipakai ulang (world.p) ----
  { const g = pr('tempatSampahDigital'); // tong sampah biru + tutup + ikon foto
    add(cy(0.34, 0.27, 0.72, 20), S('', '#3f7fcf', 0.45), 0, 0.36, 0, g);
    add(cy(0.37, 0.37, 0.07, 20), S('', '#2c5f9e', 0.45), 0, 0.76, 0, g);
    add(bx(0.3, 0.24, 0.02, 1, 0.01), S('', '#fff6e2', 0.6), 0, 0.42, 0.3, g);
    add(sp(0.05, 12), S('', '#ffd23a', 0.5), -0.07, 0.47, 0.32, g);
    gab(g); }
  { const g = pr('hpRaksasa'); // HP besar berwajah + telinga (maskot digital)
    add(bx(0.85, 1.7, 0.09, 1.4, 0.09), S('', '#1b1b2b', 0.35), 0, 0.9, 0, g);
    add(bx(0.74, 1.56, 0.02, 1, 0.05), S('', '#16233f', 0.2, { em: '#274a7c', ei: 0.55 }), 0, 0.9, 0.05, g);
    for (const s of [-1, 1]) { add(sp(0.11, 16), S('', '#ffffff', 0.4), s * 0.17, 1.25, 0.07, g);
      add(sp(0.05, 12), hitam, s * 0.17, 1.23, 0.16, g);
      add(sp(0.19, 16), S('kulit', '#e8b088', 0.7), s * 0.52, 1.05, 0, g); } // telinga
    add(sp(0.055, 12), S('', '#ff8ab0', 0.5), 0, 0.88, 0.07, g);
    gab(g); }
  { const g = pr('rakServer'); const lampu = [];
    add(bx(0.9, 2.0, 0.6, 1.4, 0.03), S('', '#141c2c', 0.4), 0, 1.0, 0, g);
    for (let r = 0; r < 6; r++) { add(bx(0.78, 0.24, 0.03, 1, 0.01), S('', '#22334f', 0.4), 0, 0.28 + r * 0.3, 0.31, g);
      for (let i = 0; i < 4; i++) { const m = new THREE.MeshStandardMaterial({ color: '#123', emissive: ['#37e08b','#ffd23a','#37b6e0','#ff5a5a'][(i + r) % 4], emissiveIntensity: 1.4 });
        const d = add(sp(0.022, 8), m, -0.3 + i * 0.13, 0.28 + r * 0.3, 0.34, g); d.castShadow = false; lampu.push(m); } }
    tiap((s) => { const t = s.t || 0; lampu.forEach((m, i) => m.emissiveIntensity = 0.6 + 1.3 * Math.abs(Math.sin(t * 3 + i * 1.7))); });
    gab(g); }
  { const g = pr('menaraSinyal');
    for (const s of [-1, 1]) add(cy(0.03, 0.05, 2.6, 8), krom, s * 0.32, 1.3, 0, g, [0, 0, s * 0.12]);
    for (let i = 0; i < 5; i++) add(bx(0.7 - i * 0.09, 0.04, 0.04), krom, 0, 0.4 + i * 0.5, 0, g);
    add(sp(0.09, 14), S('', '#ff5a5a', 0.4, { em: '#ff2a2a', ei: 1.2 }), 0, 2.72, 0, g);
    for (let i = 0; i < 3; i++) add(tor(0.28 + i * 0.2, 0.018), S('', '#7ee2ff', 0.4, { em: '#37b6e0', ei: 0.9, tr: 0.35 }), 0, 2.55, 0.05, g);
    gab(g); }
  { const g = pr('ikonLokasi'); // pin lokasi merah melayang
    add(sp(0.3, 20), S('', '#e2473f', 0.35), 0, 1.25, 0, g);
    add(cy(0.02, 0.2, 0.55, 16), S('', '#e2473f', 0.35), 0, 0.82, 0, g, [Math.PI, 0, 0]);
    add(sp(0.13, 16), S('', '#ffffff', 0.4), 0, 1.28, 0.2, g);
    gab(g); }
  { const g = pr('gelembungChat');
    add(bx(1.15, 0.62, 0.06, 1.4, 0.16), S('', '#ffffff', 0.5), 0, 1.35, 0, g);
    add(cy(0.02, 0.16, 0.4, 4), S('', '#ffffff', 0.5), -0.32, 0.92, 0, g, [0, 0, 0.5]);
    for (let i = 0; i < 3; i++) add(sp(0.07, 12), S('', '#2fb5a8', 0.5), -0.28 + i * 0.28, 1.35, 0.05, g);
    gab(g); }
  { const g = pr('mejaKasir');
    add(bx(1.7, 0.95, 0.7, 1.2, 0.02), S('kayu', '#a87850', 0.6), 0, 0.48, 0, g);
    add(bx(1.78, 0.06, 0.76, 1.2, 0.01), S('', '#f7f4ea', 0.35), 0, 0.99, 0, g);
    add(bx(0.42, 0.3, 0.05, 1, 0.01), hitam, 0.45, 1.25, -0.1, g, [-0.15, 0, 0]);
    gab(g); }
  { const g = pr('komporTech');
    add(bx(0.85, 0.85, 0.65, 1.2, 0.02), S('', '#e8eef2', 0.35), 0, 0.43, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(cy(0.11, 0.11, 0.03, 18), hitam, a * 0.2, 0.87, b * 0.16, g);
    add(cy(0.17, 0.15, 0.16, 20), krom, -0.2, 0.97, -0.16, g);
    gab(g); }
  { const g = pr('sepatuProduk');
    add(bx(0.62, 0.09, 0.24, 1.2, 0.03), S('', '#ffffff', 0.5), 0, 0.05, 0, g);
    add(bx(0.55, 0.2, 0.22, 1.2, 0.07), S('', '#e2473f', 0.5), -0.02, 0.18, 0, g);
    gab(g); }
}

export function bangun(scene) {
  const A = alat(scene);
  ruangan(A, { x: 0, cat: '#f6d9a0' });
  kampung(A, { x: 60 });
  setsTech(A);
  return A.selesai();
}
