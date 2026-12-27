// Film Tech 2.5D Bee: "Foto Dihapus Belum Tentu Hilang" — tokoh utama KAMU.
// Set berganti per adegan: kamar tidur, dapur, ruang server, toko HP, ruang tamu, kampung.
import { clamp, lerp, ramp, sin, abs, q, E, pop, kick, dip, cam, K, m, Bk, JL, balon, TX, potret, film } from './director.js';
import { SIANG, SORE, DALAM } from './lighting.js';
import { mixL } from './director.js';

export const TOTAL = 750;
const ST = [["1A",0],["1B",90],["2A",223],["2B",370],["3A",501],["4A",641],["4B",720]];
const TR = { '1B':['Z'], '2A':['W',1,0], '2B':['Z'], '3A':['W',-1,0], '4A':['W',0,-1], '4B':['W',-1,0.2] };

const KAMU = { cloth:'#2fb5a8', pant:'#6a5fb0', skin:'#d8a078', hat:'none', h1:'rambut', hb:'rambutB', rb:'D', bx:'mGaris', mid:'kolor', shoe:'#2b2140', hr:'hp', R:'hold', L:'down' };
const PENJAGA = { cloth:'#123a5c', pant:'#2b2f45', skin:'#c98a5e', hat:'cap', cap:'#ffd23a', shoe:'#2b2140' };
const TEMAN = { cloth:'#ef7f5a', pant:'#4a4460', hat:'hair', hair:'#5a3b2a', skin:'#e2a878', seed:7 };

const KAMAR = { kasur:{p:[-1.7,0,-1.3],r:[0,0.15,0]}, sofa:{p:[1.8,0,-1.9],r:[0,-0.2,0]}, meja:{p:[1.1,0,0.4],r:[0,0.3,0]} };
const DAPUR = { komporTech:{p:[118.6,0,-1.7]}, tempatSampahDigital:{p:[121.3,0,-0.9]} };
const SERVER = { rakServer:{p:[238.6,0,-1.9]}, hpRaksasa:{p:[241.2,0,-1.2],r:[0,-0.25,0]}, gelembungChat:{p:[239.2,0.7,-0.6]} };
const TOKO = { mejaKasir:{p:[180.9,0,-1.5]}, sepatuProduk:{p:[179.2,0.99,-1.5],r:[0,0.5,0]}, ikonLokasi:{p:[178.6,0.6,-1.0]} };

const N = {
  // 1A kamar tidur: hapus foto, kaget
  '1A': (f,l,s) => { const t=0.12; return {
    cam: K(s,[[-0.4,cam([0.45,1.5,1.9],[0.1,1.25,-2],42,2)],[t,cam([0.3,1.58,1.05],[0.1,1.32,-2],42,-2),'snap'],[1.4,cam([0.55,1.45,1.7],[0.1,1.25,-2],42,2),'halus'],[3.0,cam([0.35,1.55,1.0],[0.1,1.3,-2],42,0),'snap']]),
    foc:[0.1,1.2,-0.6], ap:0.0016, shake:kick(s,t,0.014), sh:[0.1,0,-0.6], light:DALAM,
    world:{p:{...KAMAR, hpRaksasa:{p:[1.45,0,-1.0],r:[0,-0.3,0]}, tempatSampahDigital:{p:[-1.25,0,-0.45]}}},
    act:[m({...KAMU, expr:'oh', nd:14, cr:q(12*dip(s,t,7))},[0.1,0,-0.6]),
         ...TX('BERHENTI!',[0.1,2.62,-0.9],0.62,'#ff6a4a',s,0.75),
         ...TX('MASIH BISA BALIK?!',[0.1,2.62,-0.9],0.56,'#ffd23a',s-0.85,1.9)] }; },
  // 1B dapur: foto masuk tempat sampah dulu
  '1B': (f,l,s) => { const n=clamp(pop(s,3.1,0.2,1.5),0,1.1); return {
    cam: K(s,[[3.0,cam([120.9,1.4,2.6],[120.1,1.15,-2],43,-2)],[5.1,cam([120.4,1.55,1.6],[120.1,1.28,-2],42,2),'snap'],[7.43,cam([120.6,1.45,2.1],[120.1,1.15,-2],42,0),'lin']]),
    foc:[120.2,1.1,-0.7], ap:0.0014, sh:[120.2,0,-0.7], light:DALAM, world:{p:DAPUR},
    act:[m({...KAMU, expr:'bingung', nd:12, L:'point', look:q(0.6*n)},[119.9,0,-0.6]),
         ...balon('BELUM HILANG!\nCUMA PINDAH!',[120.3,2.45,-0.9],0.48,s-3.15,{n:1+Math.floor((s-3.15)/0.2),f:-0.4,z:104})] }; },
  // 2A ruang server: 30 hari, HP raksasa berwajah
  '2A': (f,l,s) => { const t=9.95; return {
    cam: K(s,[[7.43,cam([240.8,1.45,2.7],[240.1,1.2,-2],43,2)],[9.9,cam([240.5,1.5,2.0],[240.1,1.28,-2],42,0),'lin'],[t,cam([240.35,1.62,1.25],[240.1,1.35,-2],42,-2),'snap'],[12.33,cam([240.35,1.62,1.05],[240.1,1.35,-2],42,0),'lin']]),
    foc:[240.2,1.2,-0.8], ap:0.0015, shake:kick(s,t,0.01), sh:[240.2,0,-0.8], light:DALAM, world:{p:SERVER},
    act:[m({...KAMU, expr:s<t?'kepo':'oh', sweat:s>t?1:0, nd:12},[239.9,0,-0.6]),
         ...TX('30 HARI!',[240.1,2.6,-0.9],0.58,'#7ee2ff',s-8.2,1.5), ...TX('SIAPA PUN BISA!',[240.1,2.6,-0.9],0.5,'#ff6a4a',s-t,1.8)] }; },
  // 2B toko HP: bisa dipulihkan siapa pun
  '2B': (f,l,s) => { const n=clamp(pop(s,14.7,0.2,1.5),0,1.1); return {
    cam: K(s,[[12.33,cam([180.9,1.42,2.7],[180.1,1.18,-2],43,-2)],[14.65,cam([180.4,1.56,1.6],[180.1,1.3,-2],42,2),'snap'],[16.7,cam([180.4,1.56,1.35],[180.1,1.3,-2],42,0),'lin']]),
    foc:[180.2,1.1,-0.8], ap:0.0014, sh:[180.2,0,-0.8], light:DALAM, world:{p:TOKO},
    act:[m({...KAMU, expr:'oh', nd:10, look:q(0.5*sin(s*2))},[179.7,0,-0.5]),
         m({...PENJAGA, expr:'kepo', L:'down', R:'up', facing:q(-0.6*n), look:q(-n)},[181.2,0,-1.9]),
         ...balon('KOSONGKAN\nSEKARANG!',[180.1,2.55,-0.9],0.48,s-14.75,{n:1+Math.floor((s-14.75)/0.2),f:-0.4,z:104})] }; },
  // 3A ruang tamu (set kamar, sofa+tv): kosongkan sampahnya
  '3A': (f,l,s) => { const t=18.0; return {
    cam: K(s,[[16.7,cam([-0.5,1.4,2.7],[0.2,1.15,-2],43,2)],[t,cam([-0.1,1.58,1.5],[0.2,1.32,-2],42,-2),'snap'],[19.2,cam([0.45,1.5,1.9],[0.2,1.25,-2],42,2),'halus'],[21.37,cam([0.3,1.58,1.2],[0.2,1.32,-2],42,0),'snap']]),
    foc:[0.2,1.2,-0.6], ap:0.0015, shake:kick(s,t,0.01), sh:[0.2,0,-0.6], light:DALAM,
    world:{p:{...KAMAR, tv:{p:[-1.9,0,-2.0],r:[0,0.35,0]}, tempatSampahDigital:{p:[1.25,0,-0.5]}}, tv:1.2},
    act:[m({...KAMU, expr:'jumawa', L:'point', nd:12},[0.2,0,-0.6]),
         m({...TEMAN, expr:'oh', L:'open', R:'open', look:-0.6, facing:-0.5},[1.55,0,-1.1]),
         ...TX('HAPUS DUA KALI!',[0.2,2.62,-0.9],0.54,'#ffd23a',s-t,1.1), ...TX('GALERI + SAMPAH',[0.2,2.62,-0.9],0.46,'#ff8ab0',s-19.25,1.8)] }; },
  // 4A kampung: jalan pulang, punchline
  '4A': (f,l,s) => { const z=-9+1.5*(s-21.37), j=JL(s); return {
    cam: cam([60.95+0.05*sin(s*3.2),1.25,z+5.0],[60.7,1.15,z-1.5],42,1),
    foc:[60.8,1,z], ap:0.0014, sh:[60.8,0,z], light:SIANG, world:{p:{menaraSinyal:{p:[63.6,0,-13]}}},
    act:[m({...KAMU, hpS:'dim', expr:'santai', ...j, wa:0, py:q(3*sin(s*6.4))},[60.8,0,z]),
         ...TX('MENGHAPUS ITU...',[60.8,2.6,z-0.4],0.46,'#ffffff',s-22.2,0.8), ...TX('CUMA MEMINDAHKAN!',[60.8,2.65,z-0.4],0.5,'#ffd23a',s-23.1,0.9)] }; },
  // 4B kampung sore: penutup + subscribe
  '4B': (f,l,s) => { const z=-5.05+1.5*(s-24.0), j=JL(s), u=E(s,24.0,24.9); return {
    cam: K(s,[[24.0,cam([60.95,1.3,z+4.6],[60.7,1.15,z-1.5],42,1)],[24.95,cam([61.5,2.4,z+6.8],[60.4,0.9,z-2],42,2),'halus']]),
    foc:[60.8,1,z], ap:lerp(0.0014,0.0008,u), sh:[60.8,0,z], light:mixL(SIANG,SORE,u),
    world:{p:{menaraSinyal:{p:[63.6,0,-13]}, ikonLokasi:{p:[58.9,0.8,-8]}}},
    act:[m({...KAMU, hpS:'dim', expr:'jumawa', ...j, wa:0, py:q(3*sin(s*6.4))},[60.8,0,z]),
         ...TX('SUBSCRIBE!',[60.8,2.7,z-0.4],0.58,'#7ee2a8',s-24.05,0.85)] }; },
};
const LAIN = {
  THUMB: () => ({ cam:cam([0.55,1.55,1.15],[0.1,1.9,-2],43,-2), foc:[0.1,1.2,-0.6], ap:0.0008, hand:0, sh:[0.1,0,-0.6], light:DALAM, world:{p:{...KAMAR, hpRaksasa:{p:[1.35,0,-0.9],r:[0,-0.3,0]}}},
    act:[m({...KAMU, expr:'oh', na:1, blink:0, nd:12},[0.1,0,-0.6])] }),
  KAMU: potret({...KAMU, expr:'ramah'}), BELAKANG: potret(Bk({...KAMU, hr:undefined})),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, lain:LAIN });
