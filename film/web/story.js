// Film Tech 2.5D Bee: "Foto Dihapus Belum Tentu Hilang" — tokoh utama KAMU.
// Set berganti per adegan: kamar tidur, dapur, ruang server, toko HP, ruang tamu, kampung.
import { clamp, lerp, ramp, sin, abs, q, E, pop, kick, dip, cam, K, m, Bk, JL, balon, TX, potret, film } from './director.js';
import { SIANG, SORE, DALAM } from './lighting.js';
import { mixL } from './director.js';

export const TOTAL = 900;
const ST = [["1A",0],["1B",108],["2A",213],["2B",309],["3A",444],["3B",585],["4A",732],["4B",810]];
const TR = { '1B':['Z'], '2A':['W',1,0], '2B':['Z'], '3A':['W',-1,0], '3B':['Z'], '4A':['W',0,-1], '4B':['W',-1,0.2] };

const KAMU = { cloth:'#2fb5a8', pant:'#6a5fb0', skin:'#d8a078', hat:'none', h1:'rambut', hb:'rambutB', rb:'D', bx:'mGaris', mid:'kolor', shoe:'#2b2140', hr:'hp', R:'hold', L:'down' };
const PENJAGA = { cloth:'#123a5c', pant:'#2b2f45', skin:'#c98a5e', hat:'cap', cap:'#ffd23a', shoe:'#2b2140' };
const TEMAN = { cloth:'#ef7f5a', pant:'#4a4460', hat:'hair', hair:'#5a3b2a', skin:'#e2a878', seed:7 };

const KAMAR = { kasur:{p:[-1.7,0,-1.3],r:[0,0.15,0]}, sofa:{p:[1.8,0,-1.9],r:[0,-0.2,0]}, meja:{p:[1.1,0,0.4],r:[0,0.3,0]} };
const DAPUR = { komporTech:{p:[118.6,0,-1.7]}, tempatSampahDigital:{p:[121.3,0,-0.9]} };
const SERVER = { rakServer:{p:[238.6,0,-1.9]}, hpRaksasa:{p:[241.2,0,-1.2],r:[0,-0.25,0]}, gelembungChat:{p:[239.2,0.7,-0.6]} };
const TOKO = { mejaKasir:{p:[180.9,0,-1.5]}, sepatuProduk:{p:[179.2,0.99,-1.5],r:[0,0.5,0]}, ikonLokasi:{p:[178.6,0.6,-1.0]} };

const N = {
  // 1A kamar tidur: hapus foto, kaget
  '1A': (f,l,s) => { const t=1.0; return {
    cam: K(s,[[-0.4,cam([0.7,1.35,2.6],[0.1,1.15,-2],42,2)],[t-0.06,cam([0.55,1.4,2.2],[0.1,1.15,-2],42,3),'halus'],[t+0.12,cam([0.35,1.55,1.2],[0.1,1.3,-2],42,-2),'snap'],[3.6,cam([0.35,1.55,0.9],[0.1,1.3,-2],42,0),'lin']]),
    foc:[0.1,1.2,-0.6], ap:0.0016, shake:kick(s,t,0.01), sh:[0.1,0,-0.6], light:DALAM, world:{p:KAMAR},
    act:[m({...KAMU, expr:s<t?'santai':'oh', nd:q(14*ramp(s,t,t+0.3)), cr:q(12*dip(s,t,7))},[0.1,0,-0.6]),
         ...TX('FOTO DIHAPUS?',[0.1,2.5,-0.9],0.5,'#ffd23a',s-t,0.6)] }; },
  // 1B dapur: foto masuk tempat sampah dulu
  '1B': (f,l,s) => { const n=clamp(pop(s,5.2,0.2,1.5),0,1.1); return {
    cam: K(s,[[3.6,cam([120.9,1.4,2.8],[120.1,1.15,-2],43,-2)],[7.1,cam([120.5,1.45,2.2],[120.1,1.15,-2],42,0),'lin']]),
    foc:[120.2,1.1,-0.7], ap:0.0014, sh:[120.2,0,-0.7], light:DALAM, world:{p:DAPUR},
    act:[m({...KAMU, expr:'bingung', nd:12, L:'point', look:q(0.6*n)},[119.9,0,-0.6]),
         ...balon('MASUK SAMPAH\nDULU!',[120.3,2.45,-0.9],0.48,s-5.25,{n:1+Math.floor((s-5.25)/0.2),f:-0.4,z:104})] }; },
  // 2A ruang server: 30 hari, HP raksasa berwajah
  '2A': (f,l,s) => { const t=8.6; return {
    cam: K(s,[[7.1,cam([240.8,1.45,3.0],[240.1,1.2,-2],43,2)],[t,cam([240.4,1.6,1.6],[240.1,1.35,-2],42,-2),'snap'],[10.3,cam([240.4,1.6,1.3],[240.1,1.35,-2],42,0),'lin']]),
    foc:[240.2,1.2,-0.8], ap:0.0015, shake:kick(s,t,0.01), sh:[240.2,0,-0.8], light:DALAM, world:{p:SERVER},
    act:[m({...KAMU, expr:s<t?'kepo':'oh', sweat:s>t?1:0, nd:12},[239.9,0,-0.6]),
         ...TX('30 HARI!',[240.1,2.6,-0.9],0.58,'#7ee2ff',s-t,0.65)] }; },
  // 2B toko HP: bisa dipulihkan siapa pun
  '2B': (f,l,s) => { const n=clamp(pop(s,12.0,0.2,1.5),0,1.1); return {
    cam: K(s,[[10.3,cam([180.9,1.42,3.0],[180.1,1.18,-2],43,-2)],[14.8,cam([180.5,1.46,2.3],[180.1,1.18,-2],42,0),'lin']]),
    foc:[180.2,1.1,-0.8], ap:0.0014, sh:[180.2,0,-0.8], light:DALAM, world:{p:TOKO},
    act:[m({...KAMU, expr:'oh', nd:10, look:q(0.5*sin(s*2))},[179.7,0,-0.5]),
         m({...PENJAGA, expr:'kepo', L:'down', R:'up', facing:q(-0.6*n), look:q(-n)},[181.2,0,-1.9]),
         ...balon('BISA DIPULIHKAN\nSIAPA PUN!',[180.1,2.55,-0.9],0.46,s-12.05,{n:1+Math.floor((s-12.05)/0.2),f:-0.4,z:104})] }; },
  // 3A ruang tamu (set kamar, sofa+tv): kosongkan sampahnya
  '3A': (f,l,s) => { const t=17.6; return {
    cam: K(s,[[14.8,cam([-0.5,1.4,3.0],[0.2,1.15,-2],43,2)],[t,cam([-0.1,1.58,1.7],[0.2,1.32,-2],42,-2),'snap'],[19.5,cam([-0.1,1.58,1.4],[0.2,1.32,-2],42,0),'lin']]),
    foc:[0.2,1.2,-0.6], ap:0.0015, shake:kick(s,t,0.01), sh:[0.2,0,-0.6], light:DALAM,
    world:{p:{...KAMAR, tv:{p:[-1.9,0,-2.0],r:[0,0.35,0]}, tempatSampahDigital:{p:[1.25,0,-0.5]}}, tv:1.2},
    act:[m({...KAMU, expr:'jumawa', L:'point', nd:12},[0.2,0,-0.6]),
         m({...TEMAN, expr:'oh', L:'open', R:'open', look:-0.6, facing:-0.5},[1.55,0,-1.1]),
         ...TX('KOSONGKAN SAMPAHNYA!',[0.2,2.6,-0.9],0.44,'#7ee2a8',s-t,0.6)] }; },
  // 3B dekat kamar: hapus dua kali
  '3B': (f,l,s) => { const t=21.0; return {
    cam: K(s,[[19.5,cam([0.65,1.4,2.4],[0.1,1.18,-2],42,-2)],[t,cam([0.4,1.58,1.25],[0.1,1.32,-2],42,2),'snap'],[24.4,cam([0.4,1.58,0.95],[0.1,1.32,-2],42,0),'lin']]),
    foc:[0.1,1.25,-0.6], ap:0.0016, shake:kick(s,t,0.012), sh:[0.1,0,-0.6], light:DALAM, world:{p:KAMAR},
    act:[m({...KAMU, expr:'jumawa', L:'point', nd:q(10*(1-ramp(s,20.0,20.6)))},[0.1,0,-0.6]),
         ...TX('HAPUS DUA KALI!',[0.1,2.62,-0.9],0.52,'#ffd23a',s-t,0.6),
         ...TX('GALERI + SAMPAH',[0.1,2.62,-0.9],0.44,'#ff8ab0',s-22.6,0.55)] }; },
  // 4A kampung: jalan pulang, punchline
  '4A': (f,l,s) => { const z=-9+1.15*(s-24.4), j=JL(s); return {
    cam: cam([60.95+0.05*sin(s*3.2),1.25,z+5.0],[60.7,1.15,z-1.5],42,1),
    foc:[60.8,1,z], ap:0.0014, sh:[60.8,0,z], light:SIANG, world:{p:{menaraSinyal:{p:[63.6,0,-13]}}},
    act:[m({...KAMU, hpS:'dim', expr:'santai', ...j, wa:0, py:q(3*sin(s*6.4))},[60.8,0,z]),
         ...TX('MENGHAPUS ITU...',[60.8,2.6,z-0.4],0.46,'#ffffff',s-24.9,0.55)] }; },
  // 4B kampung sore: penutup + subscribe
  '4B': (f,l,s) => { const z=-5.9+1.0*(s-27), j=JL(s), u=E(s,27,29.6); return {
    cam: K(s,[[27,cam([60.95,1.3,z+5.2],[60.7,1.15,z-1.5],42,1)],[29.9,cam([61.7,2.7,z+7.8],[60.4,0.9,z-2],42,2),'halus']]),
    foc:[60.8,1,z], ap:lerp(0.0014,0.0008,u), sh:[60.8,0,z], light:mixL(SIANG,SORE,u),
    world:{p:{menaraSinyal:{p:[63.6,0,-13]}, ikonLokasi:{p:[58.9,0.8,-8]}}},
    act:[m({...KAMU, hpS:'dim', expr:'jumawa', ...j, wa:0, py:q(3*sin(s*6.4))},[60.8,0,z]),
         ...TX('CUMA MEMINDAHKAN!',[60.8,2.65,z-0.4],0.48,'#ffd23a',s-27.3,0.6),
         ...TX('SUBSCRIBE!',[60.8,2.7,z-0.4],0.55,'#7ee2a8',s-28.9,0.6)] }; },
};
const LAIN = {
  THUMB: () => ({ cam:cam([0.55,1.55,1.15],[0.1,1.9,-2],43,-2), foc:[0.1,1.2,-0.6], ap:0.0008, hand:0, sh:[0.1,0,-0.6], light:DALAM, world:{p:{...KAMAR, hpRaksasa:{p:[1.35,0,-0.9],r:[0,-0.3,0]}}},
    act:[m({...KAMU, expr:'oh', na:1, blink:0, nd:12},[0.1,0,-0.6])] }),
  KAMU: potret({...KAMU, expr:'ramah'}), BELAKANG: potret(Bk({...KAMU, hr:undefined})),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, lain:LAIN });
