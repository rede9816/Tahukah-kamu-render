// world.js film Tech 2.5D "Foto Dihapus Belum Tentu Hilang".
// Set: kamar tidur (ruangan x=0), kampung (x=60), dapur (x=120), toko HP (x=180),
// ruang server/digital (x=240) — dapur/toko/server + props dari sets-tech.js (pustaka pakai ulang).
import { alat, muatTekstur } from './world-tools.js';
import { ruangan, kampung } from './world-sets.js';
import { setsTech } from './sets-tech.js';
export { muatTekstur };
export function bangun(scene) {
  const A = alat(scene);
  ruangan(A, { x: 0, cat: '#f6d9a0' });
  kampung(A, { x: 60 });
  setsTech(A);
  return A.selesai();
}
