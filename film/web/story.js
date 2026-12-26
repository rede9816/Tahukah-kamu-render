// Film 2.5D pertama Bee: "Kuota Habis Diam-Diam" — tokoh utama KAMU (main-character Bee).
import { M, clamp, lerp, ramp, sin, abs, J, mixL, kv, q, E, pop, ring, kick, dip, cam, K, m, Bk, JL, balon, TX, bunga, ikut, lajur, potret, film } from './director.js';
import { SIANG, MENDUNG, SORE, HUJAN } from './lighting.js';

export const TOTAL = 900;
const ST = [["1A",0],["1B",108],["2A",178],["2B",252],["3A",388],["3B",528],["4A",668],["4B",808]];
const TR = { '1B':['W',1,0], '2A':['Z'], '2B':['W',-1,0], '3A':['Z'], '3B':['W',1,0], '4A':['W',0,-1], '4B':['W',-1,0.2] };

const KAMU = { cloth:'#2fb5a8', pant:'#6a5fb0', skin:'#d8a078', hat:'none', h1:'rambut', hb:'rambutB', rb:'D', bx:'mGaris', mid:'kolor', shoe:'#2b2140', hr:'hp', R:'hold', L:'down' };
const PAKDE = { cloth:'#e0912f', pant:'#4a4460', skin:'#c98a5e', hat:'cap', cap:'#2f8f86', apron:'#f4efe2', shoe:'#2b2140' };
const SARUNG = { cloth:'#f7f4ea', pant:'#c98a5e', skin:'#c98a5e', hat:'bald', bx:'singlet', mid:'sarung', stache:'#e8e4da', shoe:'#7a4a2c' };
const OJOL = { cloth:'#14ad38', pant:'#2b2f45', skin:'#d99a6c', hat:'none', h1:'helm', hb:'hbO', bx:'ojolBx', shoe:'#2b2140' };
const W1 = { cloth:'#ef7f5a', pant:'#4a4460', hat:'hair', hair:'#5a3b2a', skin:'#e2a878', seed:7 };
const W2 = { cloth:'#6f8fe0', pant:'#3b3f5e', hat:'hair', hair:'#2a2230', skin:'#d99a6c', specs:1, seed:4 };

const WARUNG = { gerobak:{p:[3.3,0.12,-11.05],r:[0,-0.45,0]}, bangkuB:{p:[4.3,0.12,-7.6],r:[0,-1.35,0]} };
const PARKIR = { motorA:{p:[-3.9,0,-8.6],r:[0,0.3,0]}, mobilB:{p:[-5.0,0,-14]}, mobilG:{p:[-8.45,0,-6],r:[0,Math.PI,0]}, angkot:{p:[-8.4,0,-17],r:[0,Math.PI,0]} };
const JLN = { ...WARUNG, ...PARKIR, motorC:{p:[-2.2,0.12,-9.4],r:[0,2.2,0]}, kardusG:{p:[4.6,0.12,-9.2],r:[0,0.6,0]} };

const N = {
  // 1A hook: kuota habis oleh aplikasi jarang dibuka
  '1A': (f,l,s) => { const t=1.0; return {
    cam: K(s,[[-0.4,cam([0.75,1.3,-1.2],[0.62,1.2,-9],40,2)],[t-0.06,cam([0.7,1.34,-1.8],[0.62,1.22,-9],40,3),'halus'],[t+0.12,cam([0.6,1.62,-3.0],[0.6,1.5,-9],40,-2),'snap'],[3.6,cam([0.6,1.62,-3.3],[0.6,1.5,-9],40,0),'lin']]),
    foc:[0.6,1.4,-6], ap:0.0016, shake:kick(s,t,0.01), sh:[0.6,0,-8], world:{p:{...JLN,...bunga(1.55,0.45,-2.75,0.3,0.6)}},
    act:[m({...KAMU, expr:s<t?'santai':'oh', nd:q(14*ramp(s,t,t+0.3)), cr:q(12*dip(s,t,7))},[0.6,0.12,-6]), ...TX('KUOTA HABIS?!',[0.6,2.55,-6.3],0.5,'#ffd23a',s-t,0.6)] }; },
  // 1B jalan, HP terkunci di kantong (layar redup), orang menoleh
  '1B': (f,l,s) => { const z=-13.5+1.2*(s-3.6), j=JL(s); return {
    cam: cam([1.0+0.05*sin(s*3.2),1.15+0.012*abs(sin(s*6.4)),z+5.2],[0.72,1.12,z-1.5],42,1.2*sin(s*3.2)),
    foc:[0.85,1,z], ap:0.0014, sh:[0.8,0,-14], world:{p:{...PARKIR,...bunga(2.2,0.5,z+3.4,0.3,0.75)}},
    act:[m({...KAMU, hpS:'dim', expr:'santai', ...j, wa:0, py:q(3*sin(s*6.4))},[0.85,0.12,z]),
         m({...W1, expr:'kepo', L:'down', R:'down', look:0.6, facing:0.5},[2.5,0.12,-13.4]),
         m({...W2, expr:'bingung', L:'hip', R:'down', look:-0.6, facing:-0.5},[-1.2,0.12,-14.8])] }; },
  // 2A kok bisa? warung, semua menatap
  '2A': (f,l,s) => { const n=clamp(pop(s,6.1,0.2,1.5),0,1.1); return {
    cam: K(s,[[5.9,cam([0.85,1.3,-4.7],[2.3,1.24,-10.4],43,-2)],[8.4,cam([1.15,1.32,-5.3],[2.4,1.26,-10.4],42,0),'lin']]),
    foc:[2.6,1,-9.8], ap:0.0013, sh:[2.6,0,-9.5], world:{p:{...JLN,...bunga(0.55,0.3,-7.4,0,0.6,'rumputD')}},
    act:[m({...KAMU, expr:'bingung', nd:10, look:q(0.5*sin(s*2))},[1.1,0.12,-8.6]),
         m({...PAKDE, expr:'kepo', L:'down', R:'up', facing:q(-0.6*n), look:q(-n)},[3.3,0.3,-12.0]),
         m({...SARUNG, expr:'kepo', L:'down', R:'hold', hr:'kopi', facing:q(-0.6*n), look:q(-n)},[2.0,0.12,-9.8]),
         m({...OJOL, expr:'songong', L:'hip', R:'down', facing:q(-0.5*n), look:q(-n)},[3.1,0.12,-9.4]),
         ...balon('KOK BISA?',[1.5,2.5,-8.8],0.5,s-6.15,{n:1+Math.floor((s-6.15)/0.2),f:-0.4,z:104})] }; },
  // 2B sinkron foto, update, autoplay video: tulisan bermunculan saat jalan
  '2B': (f,l,s) => { const z=-15.5+1.25*(s-8.4), j=JL(s); return {
    cam: cam([0.95+0.05*sin(s*3.2),1.18,z+5.4],[0.72,1.15,z-1.5],42,1.2*sin(s*3.2)),
    foc:[0.85,1,z], ap:0.0014, sh:[0.8,0,-14], world:{p:{...PARKIR,...bunga(-1.8,0.5,z+3.2,0.3,0.7)}},
    act:[m({...KAMU, expr:'kepo', nd:12, ...j, wa:0, py:q(3*sin(s*6.4))},[0.85,0.12,z]),
         ...TX('SINKRON FOTO',[0.85,2.6,z-0.4],0.42,'#7ee2ff',s-7.2,0.5),
         ...TX('UPDATE SENDIRI',[0.85,2.6,z-0.4],0.42,'#ffd23a',s-8.7,0.5),
         ...TX('VIDEO OTOMATIS!',[0.85,2.65,z-0.4],0.46,'#ff8ab0',s-10.2,0.6)] }; },
  // 3A ratusan MB: dekat, kaget, tulisan besar
  '3A': (f,l,s) => { const t=14.6; return {
    cam: K(s,[[12.9,cam([0.7,1.35,-2.2],[0.62,1.25,-9],40,2)],[t,cam([0.62,1.55,-3.4],[0.6,1.45,-9],40,-2),'snap'],[17.6,cam([0.62,1.55,-3.7],[0.6,1.45,-9],40,0),'lin']]),
    foc:[0.6,1.4,-6], ap:0.0016, shake:kick(s,t,0.012), sh:[0.6,0,-8], world:{p:JLN},
    act:[m({...KAMU, expr:s<t?'kepo':'oh', sweat:s>t?1:0, nd:12, cr:q(14*dip(s,t,7))},[0.6,0.12,-6]),
         m({...W1, expr:'oh', L:'open', R:'open', look:-0.7, facing:-0.6},[1.9,0.12,-7.4]),
         m({...OJOL, expr:'kepo', L:'hip', R:'down', look:0.7, facing:0.6},[-0.7,0.12,-7.6]),
         ...TX('RATUSAN MB!',[0.6,2.65,-6.3],0.55,'#ff5a5a',s-t,0.65)] }; },
  // 3B cek pemakaian data: warung, balon aplikasi lama
  '3B': (f,l,s) => { const n=clamp(pop(s,19.6,0.2,1.5),0,1.1); return {
    cam: K(s,[[17.6,cam([0.9,1.32,-4.9],[2.2,1.24,-10.2],43,2)],[22.3,cam([1.2,1.34,-5.5],[2.3,1.26,-10.2],42,0),'lin']]),
    foc:[2.2,1,-9.8], ap:0.0013, sh:[2.4,0,-9.5], world:{p:{...JLN,...bunga(0.4,0.3,-7.2,0,0.6,'rumputD')}},
    act:[m({...KAMU, expr:s<19.6?'kepo':'jumawa', nd:14, L:'point'},[1.2,0.12,-8.8]),
         m({...PAKDE, expr:'oh', L:'down', R:'up', facing:q(-0.6*n), look:q(-n)},[3.3,0.3,-12.0]),
         m({...SARUNG, expr:'oh', L:'down', R:'hold', hr:'kopi', facing:q(-0.6*n), look:q(-n)},[2.1,0.12,-9.9]),
         ...balon('APLIKASI LAMA\nPEMBAKAR KUOTA!',[1.7,2.6,-9.0],0.5,s-19.7,{n:1+Math.floor((s-19.7)/0.2),f:-0.4,z:104})] }; },
  // 4A batasi + subscribe: tunjuk atas, tulisan subscribe
  '4A': (f,l,s) => { const t=25.3; return {
    cam: K(s,[[22.3,cam([0.72,1.32,-2.4],[0.62,1.28,-9],41,-2)],[t,cam([0.62,1.6,-3.6],[0.6,1.5,-9],40,2),'snap'],[26.9,cam([0.62,1.6,-3.9],[0.6,1.5,-9],40,0),'lin']]),
    foc:[0.6,1.4,-6], ap:0.0015, sh:[0.6,0,-8], world:{p:{...JLN,...bunga(1.6,0.45,-2.9,0.3,0.65)}},
    act:[m({...KAMU, expr:'jumawa', L:'point', nd:q(10*(1-ramp(s,22.8,23.4)))},[0.6,0.12,-6]),
         m({...W2, expr:'ramah', L:'down', R:'up', look:-0.6, facing:-0.5},[1.95,0.12,-7.5]),
         ...TX('BATASI DATA LATAR!',[0.6,2.7,-6.3],0.44,'#7ee2a8',s-23.0,0.55),
         ...TX('SUBSCRIBE!',[0.6,2.75,-6.3],0.55,'#ffd23a',s-t,0.6)] }; },
  // 4B penutup sore: jalan pulang, punchline
  '4B': (f,l,s) => { const z=-12.5+1.15*(s-26.9), j=JL(s), u=E(s,26.9,29.5); return {
    cam: K(s,[[26.9,cam([0.95,1.25,z+5.0],[0.72,1.15,z-1.5],42,1)],[29.9,cam([1.6,2.6,z+7.5],[0.5,0.9,z-2],42,2),'halus']]),
    foc:[0.85,1,z], ap:lerp(0.0014,0.0008,u), light:mixL(SIANG,SORE,u), sh:[0.8,0,-12],
    world:{p:{...PARKIR,...bunga(2.1,0.5,z+3.0,0.3,0.7)}, ant:[...lajur(-5.0,-19,5,0,3)]},
    act:[m({...KAMU, hpS:'dim', expr:'jumawa', ...j, wa:0, py:q(3*sin(s*6.4))},[0.85,0.12,z]),
         ...TX('APLIKASI DIAM,',[0.85,2.65,z-0.4],0.46,'#ffffff',s-27.4,0.55),
         ...TX('KUOTA TETAP JALAN!',[0.85,2.7,z-0.4],0.46,'#ffd23a',s-28.8,0.6)] }; },
};
const LAIN = {
  THUMB: () => ({ cam:cam([0.7,1.5,-1.95],[0.6,2.2,-9],43,-2), foc:[0.6,1.2,-6], ap:0.0008, hand:0, sh:[0.6,0,-8], world:{p:JLN},
    act:[m({...KAMU, expr:'oh', na:1, blink:0, nd:12},[0.6,0.12,-6]), m({...SARUNG, expr:'kepo', facing:-0.7, look:-1, na:1, blink:0, L:'down', R:'hold', hr:'kopi'},[1.5,0.12,-7.2]), m({...OJOL, expr:'kepo', facing:0.7, look:1, na:1, blink:0},[-0.35,0.12,-7.2])] }),
  KAMU: potret({...KAMU, expr:'ramah'}), BELAKANG: potret(Bk({...KAMU, hr:undefined})),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, lain:LAIN });
