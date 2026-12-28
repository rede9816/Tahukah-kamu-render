
// Film MaLiclips 2.5D Bee: "Telat Servis Motor, Biaya Bengkak Jadi Rp1,5 Juta?" — tokoh utama KAMU, set/props khusus episode ini.
import { clamp, lerp, ramp, sin, abs, q, E, pop, kick, dip, cam, K, m, Bk, JL, balon, TX, potret, film } from './director.js';
import { SIANG, SORE, DALAM } from './lighting.js';
import { mixL } from './director.js';

export const TOTAL = 912;
const ST = [["1A", 0], ["1B", 190], ["2A", 348], ["2B", 513], ["3A", 582], ["4A", 746], ["4B", 884]];
const TR = { '1B':['Z'], '2A':['W',1,0], '2B':['Z'], '3A':['W',-1,0], '4A':['W',0,-1], '4B':['W',-1,0.2] };

const KAMU = { cloth:'#2fb5a8', pant:'#6a5fb0', skin:'#d8a078', hat:'none', h1:'rambut', hb:'rambutB', rb:'D', bx:'mGaris', mid:'kolor', shoe:'#2b2140', hr:'hp', R:'hold', L:'down' };
const TEMAN = { cloth:'#ffd23a', pant:'#5c4412', hat:'hair', cap:'#2e5c2e', hair:'#2e5c2e', skin:'#e2a878', seed:12 };

const X = [0, 60, 120, 180, 240, 300, 360];
function shotAtSet(i, s, a, b, o) {
  const x = X[i], mid = a + (b - a) * 0.55;
  return {
    cam: K(s, [[a, cam([x - 0.4, 1.5, 3.4], [x + 0.1, 1.22, -2], 42, 2)],
               [a + 0.14, cam([x + 0.3, 1.58, 2.1], [x + 0.1, 1.32, -2], 42, -2), 'snap'],
               [mid, cam([x + 0.55, 1.46, 2.8], [x + 0.1, 1.25, -2], 42, 2), 'halus'],
               [b - 0.05, cam([x + 0.35, 1.56, 2.3], [x + 0.1, 1.3, -2], 42, 0), 'snap']]),
    foc: [x + 0.1, 1.2, -0.6], ap: 0.0015, shake: kick(s, a + 0.14, 0.012), sh: [x + 0.1, 0, -0.6], light: DALAM,
    world: { p: o.props(x) },
    act: [m({ ...KAMU, expr: o.expr, nd: 12, L: o.L || 'down', sweat: o.sweat || 0, cr: q(10 * dip(s, a + 0.14, 7)) }, [x + 0.1, 0, -0.6]),
          ...(o.teman ? [m({ ...TEMAN, expr: 'oh', L: 'open', R: 'open', look: -0.6, facing: -0.5 }, [x + 1.55, 0, -1.1])] : []),
          ...TX(o.tx, [x + 0.1, 2.42, -0.9], o.txs || 0.54, o.txc || '#ffd23a', s - (a + 0.18), Math.max(0.8, b - a - 0.3))] };
}
const B = [0.0, 6.34, 11.63, 17.11, 19.43, 24.89, 29.47, 30.42];
const N = {
  '1A': (f, l, s) => { const r = shotAtSet(0, s, B[0], B[1], { expr: 'oh', tx: 'TELAT SERVIS MOTOR!', txs: 0.62, txc: '#ff6a4a',
      props: (x) => ({ prop0: { p: [x + 1.15, 0, -1.0], r: [0, -0.3, 0] }, prop1: { p: [x - 1.12, 0, -0.7] } }) });
    r.act.push(...TX('BIAYA BENGKAK RP1,5 JUTA!', [0.1, 2.42, -0.9], 0.5, '#ffd23a', s - 0.95, Math.max(0.8, B[1] - 1.1))); return r; },
  '1B': (f, l, s) => shotAtSet(1, s, B[1], B[2], { expr: 'bingung', L: 'point', tx: 'SERVIS 150 RIBU!', txc: '#7ee2ff',
      props: (x) => ({ prop1: { p: [x + 1.12, 0, -1.0], r: [0, -0.25, 0] } }) }),
  '2A': (f, l, s) => shotAtSet(2, s, B[2], B[3], { expr: 'oh', sweat: 1, tx: 'OLI TELAT DIGANTI!', txc: '#ff6a4a',
      props: (x) => ({ prop2: { p: [x + 1.12, 0, -1.0], r: [0, -0.25, 0] }, prop0: { p: [x - 1.12, 0, -0.8] } }) }),
  '2B': (f, l, s) => shotAtSet(3, s, B[3], B[4], { expr: 'kepo', teman: 1, tx: 'DAFTAR GANTI PANJANG!', txc: '#ffd23a',
      props: (x) => ({ prop3: { p: [x - 1.15, 0, -0.9] } }) }),
  '3A': (f, l, s) => shotAtSet(4, s, B[4], B[5], { expr: 'jumawa', L: 'point', tx: 'CATAT KILOMETERNYA!', txc: '#7ee2a8',
      props: (x) => ({ prop3: { p: [x + 1.12, 0, -1.0], r: [0, -0.25, 0] }, prop1: { p: [x - 1.12, 0, -0.8] } }) }),
  '4A': (f, l, s) => shotAtSet(5, s, B[5], B[6], { expr: 'santai', tx: 'SISIHKAN 50 RIBU!', txc: '#ffffff',
      props: (x) => ({ prop4: { p: [x + 1.12, 0, -1.0], r: [0, -0.25, 0] }, prop2: { p: [x - 1.15, 0, -0.9] } }) }),
  '4B': (f, l, s) => { const x = 360, u = E(s, B[6], B[7]);
    return { cam: K(s, [[B[6], cam([x + 0.4, 1.5, 2.2], [x + 0.1, 1.25, -2], 42, 1)],
                        [B[7] - 0.05, cam([x + 0.9, 2.1, 3.4], [x - 0.1, 1.0, -2], 42, 2), 'halus']]),
      foc: [x + 0.1, 1.2, -0.6], ap: lerp(0.0014, 0.0008, u), sh: [x + 0.1, 0, -0.6], light: mixL(DALAM, SORE, u),
      world: { p: { prop5: { p: [x + 1.15, 0, -1.0], r: [0, -0.3, 0] }, prop6: { p: [x - 1.15, 0, -0.9], r: [0, 0.3, 0] } } },
      act: [m({ ...KAMU, expr: 'jumawa', nd: 12 }, [x + 0.1, 0, -0.6]),
            ...TX('SUBSCRIBE!', [x + 0.1, 2.68, -0.9], 0.58, '#7ee2a8', s - (B[6] + 0.05), 0.9)] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([0.55, 1.55, 1.15], [0.1, 1.9, -2], 43, -2), foc: [0.1, 1.2, -0.6], ap: 0.0008, hand: 0, sh: [0.1, 0, -0.6], light: DALAM,
    world: { p: { prop0: { p: [1.35, 0, -0.9], r: [0, -0.3, 0] } } },
    act: [m({ ...KAMU, expr: 'oh', na: 1, blink: 0, nd: 12 }, [0.1, 0, -0.6])] }),
  KAMU: potret({ ...KAMU, expr: 'ramah' }), BELAKANG: potret(Bk({ ...KAMU, hr: undefined })),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, lain: LAIN });
