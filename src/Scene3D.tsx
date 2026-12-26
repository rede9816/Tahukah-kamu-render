import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const ease = (v: number) => Easing.inOut(Easing.cubic)(clamp01(v));
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;
type V3 = [number, number, number];
const lerpV = (a: V3, b: V3, v: number): V3 => [lerp(a[0], b[0], v), lerp(a[1], b[1], v), lerp(a[2], b[2], v)];

/* shared geometries + material cache: avoid recreating GPU buffers every frame */
const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sph: new THREE.SphereGeometry(1, 16, 12),
  cone: new THREE.ConeGeometry(1, 1, 14),
  caps: new THREE.CapsuleGeometry(0.5, 1, 4, 10),
};
const geoCache = new Map<string, THREE.BufferGeometry>();
const cachedGeo = (key: string, make: () => THREE.BufferGeometry) => {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g;
};
const matCache = new Map<string, THREE.MeshLambertMaterial>();
type MatProps = {c: string; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number; side?: number};
const getMat = ({c, rough = 0.75, metal = 0.05, emissive, ei = 0, opacity = 1, side}: MatProps) => {
  const key = [c, rough, metal, emissive ?? '', ei, opacity, side ?? ''].join('|');
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshLambertMaterial({color: c, emissive: emissive ?? '#000000', emissiveIntensity: ei, transparent: opacity < 1, opacity, flatShading: true, side: (side as THREE.Side) ?? THREE.FrontSide});
    matCache.set(key, m);
  }
  return m;
};

const Box: React.FC<{p: V3; s: V3; c: string; r?: V3; cast?: boolean} & Omit<MatProps, 'c'>> = ({p, s, c, r = [0, 0, 0], cast = true, ...m}) => (
  <mesh position={p} rotation={r} scale={s} geometry={GEO.box} material={getMat({c, ...m})} castShadow={cast} receiveShadow />
);
const Cyl: React.FC<{p: V3; rt: number; rb: number; h: number; c: string; r?: V3; segN?: number} & Omit<MatProps, 'c'>> = ({p, rt, rb, h, c, r = [0, 0, 0], segN = 16, ...m}) => (
  <mesh position={p} rotation={r} geometry={cachedGeo(`cyl${rt},${rb},${h},${segN}`, () => new THREE.CylinderGeometry(rt, rb, h, segN))} material={getMat({c, ...m})} castShadow receiveShadow />
);
const Sph: React.FC<{p: V3; rad: number; c: string; s?: V3; theta?: [number, number]} & Omit<MatProps, 'c'>> = ({p, rad, c, s = [1, 1, 1], theta, ...m}) => (
  <mesh position={p} scale={[rad * s[0], rad * s[1], rad * s[2]]} geometry={theta ? cachedGeo(`sph${theta[0]},${theta[1]}`, () => new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, theta[0], theta[1])) : GEO.sph} material={getMat({c, ...m})} castShadow receiveShadow />
);
const Cone: React.FC<{p: V3; rad: number; h: number; c: string; r?: V3; s?: V3} & Omit<MatProps, 'c'>> = ({p, rad, h, c, r = [0, 0, 0], s = [1, 1, 1], ...m}) => (
  <mesh position={p} rotation={r} scale={[rad * s[0], h * s[1], rad * s[2]]} geometry={GEO.cone} material={getMat({c, ...m})} castShadow />
);
const Caps: React.FC<{p: V3; rad: number; len: number; c: string; r?: V3} & Omit<MatProps, 'c'>> = ({p, rad, len, c, r = [0, 0, 0], ...m}) => (
  <mesh position={p} rotation={r} scale={[rad * 2, (len + rad * 2) / 2, rad * 2]} geometry={GEO.caps} material={getMat({c, ...m})} castShadow receiveShadow />
);
const Tor: React.FC<{p: V3; rad: number; tube: number; c: string; r?: V3; arc?: number} & Omit<MatProps, 'c'>> = ({p, rad, tube, c, r = [0, 0, 0], arc = Math.PI * 2, ...m}) => (
  <mesh position={p} rotation={r} geometry={cachedGeo(`tor${rad},${tube},${arc}`, () => new THREE.TorusGeometry(rad, tube, 8, 22, arc))} material={getMat({c, ...m})} castShadow receiveShadow />
);

/* ---------- camera path: 7 shots, real movement through 3D space ---------- */
const SHOTS: {t0: number; t1: number; from: V3; to: V3; lookFrom: V3; lookTo: V3}[] = [
  {t0: 0, t1: 8, from: [0, 3.4, 11.5], to: [0, 2.5, 8.2], lookFrom: [0, 1.5, 0], lookTo: [0, 1.45, 0]},
  {t0: 8, t1: 16, from: [-6.5, 2.6, 6.5], to: [-4.6, 2.1, 4.6], lookFrom: [-2.1, 1.5, 0], lookTo: [-2.2, 1.5, 0.2]},
  {t0: 16, t1: 24, from: [-3.9, 2.3, 4.4], to: [-1.2, 1.9, 4.9], lookFrom: [-2.2, 1.45, 0.3], lookTo: [-2.15, 1.4, 0.4]},
  {t0: 24, t1: 32, from: [1.2, 1.9, 4.9], to: [3.9, 2.3, 4.4], lookFrom: [2.15, 1.4, 0.4], lookTo: [2.2, 1.45, 0.3]},
  {t0: 32, t1: 40, from: [0, 1.15, 5.6], to: [0, 1.7, 4.3], lookFrom: [0, 1.25, 0.6], lookTo: [0, 1.35, 0.6]},
  {t0: 40, t1: 48, from: [5.8, 4.6, 7.2], to: [-5.8, 4.2, 7.4], lookFrom: [0, 1.2, 0], lookTo: [0, 1.2, 0]},
  {t0: 48, t1: 60, from: [0, 3.0, 10.6], to: [0, 2.35, 7.6], lookFrom: [0, 1.5, 0], lookTo: [0, 1.5, 0]},
];
const CameraRig: React.FC<{t: number}> = ({t}) => {
  const camera = useThree((s) => s.camera);
  const shot = SHOTS.find((s) => t >= s.t0 && t < s.t1) ?? SHOTS[SHOTS.length - 1];
  const v = ease(seg(t, shot.t0, shot.t1));
  const pos = lerpV(shot.from, shot.to, v);
  const look = lerpV(shot.lookFrom, shot.lookTo, v);
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};

/* ---------- kitchen set ---------- */
const Kitchen: React.FC<{t: number}> = ({t}) => (
  <group>
    {/* floor + tile lines */}
    <Box p={[0, -0.06, 1.5]} s={[15, 0.12, 11]} c="#8a5a3b" rough={0.9} cast={false} />
    {Array.from({length: 9}).map((_, i) => (
      <Box key={'fx' + i} p={[-6.4 + i * 1.6, 0.005, 1.5]} s={[0.045, 0.012, 10.6]} c="#6f452a" cast={false} />
    ))}
    {Array.from({length: 7}).map((_, i) => (
      <Box key={'fz' + i} p={[0, 0.005, -3.2 + i * 1.6]} s={[14.6, 0.012, 0.045]} c="#6f452a" cast={false} />
    ))}
    {/* walls */}
    <Box p={[0, 2.6, -3.4]} s={[15, 5.4, 0.25]} c="#f3e2c7" rough={0.95} cast={false} />
    <Box p={[-7.4, 2.6, 1.2]} s={[0.25, 5.4, 9.5]} c="#e8d3ae" rough={0.95} cast={false} />
    <Box p={[7.4, 2.6, 1.2]} s={[0.25, 5.4, 9.5]} c="#e8d3ae" rough={0.95} cast={false} />
    {/* teal tile backsplash band */}
    <Box p={[0, 1.55, -3.24]} s={[14.6, 1.5, 0.06]} c="#2e7f86" rough={0.5} cast={false} />
    {Array.from({length: 18}).map((_, i) => (
      <Box key={'tl' + i} p={[-6.8 + i * 0.8, 1.55, -3.2]} s={[0.035, 1.5, 0.02]} c="#25666c" cast={false} />
    ))}
    {/* window right with warm glow */}
    <Box p={[5.1, 3.35, -3.22]} s={[2.5, 1.7, 0.08]} c="#ffd98a" emissive="#ffb84d" ei={0.85} cast={false} />
    <Box p={[5.1, 3.35, -3.16]} s={[0.09, 1.7, 0.05]} c="#7a4a26" />
    <Box p={[5.1, 3.35, -3.16]} s={[2.5, 0.09, 0.05]} c="#7a4a26" />
    {/* menu board center */}
    <Box p={[0, 3.7, -3.22]} s={[3.1, 1.25, 0.09]} c="#263238" rough={0.6} />
    <Box p={[0, 4.05, -3.16]} s={[2.2, 0.16, 0.03]} c="#ffd54f" emissive="#ffca28" ei={0.5} />
    {[-0.28, -0.52].map((dy, i) => (
      <Box key={'mb' + i} p={[-0.25 + i * 0.2, 3.7 + dy, -3.16]} s={[1.9 - i * 0.5, 0.09, 0.03]} c="#eceff1" />
    ))}
    {/* shelves with jars */}
    {[-4.6, -4.6].map((x, si) => (
      <group key={'sh' + si}>
        <Box p={[x, 2.85 + si * 0.95, -3.0]} s={[3.4, 0.09, 0.55]} c="#7a4a26" />
        {Array.from({length: 6}).map((_, i) => (
          <group key={i}>
            <Cyl p={[x - 1.4 + i * 0.56, 3.13 + si * 0.95, -3.0]} rt={0.15} rb={0.16} h={0.46} c={['#e4572e', '#f2a541', '#7fb069', '#d1495b', '#4f86c6', '#f6e27a'][i]} rough={0.45} />
            <Cyl p={[x - 1.4 + i * 0.56, 3.4 + si * 0.95, -3.0]} rt={0.16} rb={0.16} h={0.07} c="#5d3a1a" />
          </group>
        ))}
      </group>
    ))}
    {/* hanging pans */}
    {[-1.9, -1.25, 1.25, 1.9].map((x, i) => (
      <group key={'pan' + i} position={[x, 3.15, -3.05]} rotation={[0, 0, Math.sin(t * 1.3 + i * 1.7) * 0.05]}>
        <Box p={[0, 0.32, 0]} s={[0.05, 0.5, 0.05]} c="#37474f" metal={0.7} rough={0.35} />
        <Cyl p={[0, -0.12, 0]} rt={0.27} rb={0.24} h={0.07} c="#90a4ae" metal={0.85} rough={0.3} r={[Math.PI / 2, 0, 0]} />
      </group>
    ))}
    {/* fridge left, cabinet right */}
    <Box p={[-6.2, 1.35, -2.5]} s={[1.5, 2.7, 1.1]} c="#b0bec5" metal={0.55} rough={0.35} />
    <Box p={[-6.2, 1.95, -1.93]} s={[1.3, 0.04, 0.04]} c="#78909c" metal={0.7} />
    <Box p={[-5.62, 1.55, -1.9]} s={[0.06, 0.7, 0.06]} c="#546e7a" metal={0.8} />
    <Box p={[6.3, 1.05, -2.6]} s={[1.7, 2.1, 1.0]} c="#8d5a33" rough={0.8} />
    {/* hanging lamps */}
    {[-3.4, 0, 3.4].map((x, i) => (
      <group key={'lamp' + i} position={[x, 5.2, 0.6]} rotation={[0, 0, Math.sin(t * 0.9 + i * 2.1) * 0.035]}>
        <Cyl p={[0, -0.55, 0]} rt={0.025} rb={0.025} h={1.1} c="#263238" />
        <Cone p={[0, -1.28, 0]} rad={0.42} h={0.42} c="#e4572e" rough={0.5} />
        <Sph p={[0, -1.48, 0]} rad={0.13} c="#fff3c4" emissive="#ffca28" ei={2.2} />
      </group>
    ))}
    {/* back counter run */}
    <Box p={[0, 0.52, -2.75]} s={[11.5, 1.04, 1.0]} c="#6d4c2f" rough={0.85} />
    <Box p={[0, 1.08, -2.75]} s={[11.7, 0.09, 1.12]} c="#d7b98a" rough={0.6} />
    {Array.from({length: 7}).map((_, i) => (
      <Box key={'cab' + i} p={[-4.8 + i * 1.6, 0.52, -2.23]} s={[1.35, 0.82, 0.04]} c="#7d5836" rough={0.85} />
    ))}
    {/* pots & bowls on back counter */}
    <Cyl p={[-4.9, 1.32, -2.8]} rt={0.34} rb={0.3} h={0.42} c="#90a4ae" metal={0.85} rough={0.3} />
    <Cyl p={[4.9, 1.28, -2.8]} rt={0.3} rb={0.26} h={0.34} c="#78909c" metal={0.85} rough={0.3} />
    <Sph p={[-3.9, 1.22, -2.7]} rad={0.26} c="#7fb069" s={[1, 0.55, 1]} />
    <Sph p={[3.9, 1.22, -2.7]} rad={0.26} c="#e4572e" s={[1, 0.55, 1]} />
  </group>
);

/* ---------- station: counter + stove + flaming wok + steam ---------- */
const Station: React.FC<{x: number; t: number; accent: string; phase: number}> = ({x, t, accent, phase}) => (
  <group position={[x, 0, 0]}>
    <Box p={[0, 0.5, 0.62]} s={[2.5, 1.0, 1.15]} c="#5d4037" rough={0.85} />
    <Box p={[0, 1.04, 0.62]} s={[2.66, 0.09, 1.3]} c="#ece0cc" rough={0.5} />
    <Box p={[0, 0.55, 1.21]} s={[2.2, 0.7, 0.04]} c={accent} rough={0.7} />
    {/* stove ring */}
    <Cyl p={[0, 1.13, 0.62]} rt={0.52} rb={0.56} h={0.1} c="#263238" metal={0.6} rough={0.4} />
    {/* flames */}
    {Array.from({length: 10}).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      const fl = 0.75 + 0.35 * Math.sin(t * 13 + i * 2.4 + phase) + 0.15 * Math.sin(t * 29 + i);
      return (
        <Cone key={i} p={[Math.cos(a) * 0.34, 1.18 + 0.16 * fl, 0.62 + Math.sin(a) * 0.34]} rad={0.12} h={0.52} c={i % 2 ? '#f4511e' : '#fb8c00'} emissive={i % 2 ? '#e64a19' : '#f57c00'} ei={1.7} opacity={0.92} s={[1, fl, 1]} />
      );
    })}
    <Cone p={[0, 1.34, 0.62]} rad={0.19} h={0.62} c="#ffb300" emissive="#ff8f00" ei={1.8} opacity={0.9} s={[1, 0.85 + 0.25 * Math.sin(t * 17 + phase), 1]} />
    {/* wok: lathe-ish bowl from squashed sphere + rim + handle */}
    <Sph p={[0, 1.66, 0.62]} rad={0.58} c="#37474f" metal={0.85} rough={0.32} s={[1, 0.52, 1]} theta={[Math.PI * 0.42, Math.PI * 0.58]} side={2} />
    <Cyl p={[0, 1.6, 0.62]} rt={0.5} rb={0.5} h={0.03} c="#6d4c2f" rough={0.9} />
    <Tor p={[0, 1.63, 0.62]} rad={0.56} tube={0.035} c="#263238" metal={0.85} rough={0.3} r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0.82, 1.6, 0.62]} rt={0.045} rb={0.045} h={0.55} c="#263238" metal={0.7} r={[0, 0, Math.PI / 2.25]} />
    {/* food jumping in wok */}
    {Array.from({length: 14}).map((_, i) => {
      const a = i * 2.399;
      const rr = 0.12 + (i % 5) * 0.085;
      const jump = Math.abs(Math.sin(t * 3.4 + i * 1.31 + phase)) * 0.16;
      return (
        <Sph key={'food' + i} p={[Math.cos(a + t * 0.7) * rr, 1.66 + jump, 0.62 + Math.sin(a + t * 0.7) * rr]} rad={0.065} c={['#e4572e', '#7fb069', '#f2a541', '#d1495b', '#f6e27a'][i % 5]} rough={0.6} />
      );
    })}
    {/* steam puffs */}
    {Array.from({length: 9}).map((_, i) => {
      const cyc = (t * 0.32 + i / 9 + phase) % 1;
      return (
        <Sph key={'steam' + i} p={[Math.sin(i * 2.7 + t * 1.4) * 0.22 * cyc, 1.85 + cyc * 1.15, 0.62 + Math.cos(i * 1.9) * 0.12]} rad={0.13 + cyc * 0.22} c="#ffffff" opacity={0.26 * (1 - cyc)} rough={1} />
      );
    })}
    {/* side props: plates, bottles, veg crate */}
    <Cyl p={[-0.95, 1.13, 0.95]} rt={0.24} rb={0.18} h={0.05} c="#ffffff" rough={0.35} />
    <Cyl p={[-0.95, 1.19, 0.95]} rt={0.24} rb={0.18} h={0.05} c="#ffffff" rough={0.35} />
    <Cyl p={[0.98, 1.28, 0.3]} rt={0.07} rb={0.09} h={0.4} c="#c62828" rough={0.4} />
    <Cyl p={[0.8, 1.24, 0.22]} rt={0.06} rb={0.08} h={0.32} c="#2e7d32" rough={0.4} />
    <Box p={[-1.55, 0.28, 1.15]} s={[0.75, 0.5, 0.75]} c="#a9743f" rough={0.9} />
    {Array.from({length: 6}).map((_, i) => (
      <Sph key={'veg' + i} p={[-1.72 + (i % 3) * 0.24, 0.58, 1.0 + Math.floor(i / 3) * 0.28]} rad={0.12} c={i % 2 ? '#7fb069' : '#e4572e'} />
    ))}
  </group>
);

/* ---------- robot chef ---------- */
const RobotChef: React.FC<{t: number}> = ({t}) => {
  const bob = Math.sin(t * 2.6) * 0.035;
  const stir = t * 4.4;
  const celebrate = ease(seg(t, 52, 54)) * (1 - ease(seg(t, 58.5, 60)));
  const armR: V3 = [0, lerp(-0.85 + Math.sin(stir) * 0.22, -0.2, celebrate), lerp(-0.42 + Math.cos(stir) * 0.14, 2.45, celebrate)];
  const armL: V3 = [0, lerp(0.65 + Math.cos(stir) * 0.12, 0.2, celebrate), lerp(0.5, -2.45, celebrate)];
  return (
    <group position={[-2.2, bob, -0.12]} scale={[1.08, 1.08, 1.08]}>
      {/* wheeled base */}
      <Cyl p={[0, 0.32, 0]} rt={0.42} rb={0.52} h={0.5} c="#455a64" metal={0.7} rough={0.35} />
      <Tor p={[0, 0.14, 0]} rad={0.4} tube={0.09} c="#263238" r={[Math.PI / 2, 0, 0]} />
      <Sph p={[0, 0.62, 0]} rad={0.3} c="#ffd54f" emissive="#ffb300" ei={0.7} metal={0.4} />
      {/* torso */}
      <Caps p={[0, 1.22, 0]} rad={0.46} len={0.55} c="#cfd8dc" metal={0.75} rough={0.3} />
      <Box p={[0, 1.28, 0.4]} s={[0.55, 0.62, 0.14]} c="#ffffff" rough={0.55} />
      <Box p={[0, 1.45, 0.48]} s={[0.34, 0.2, 0.03]} c="#10222b" emissive="#00e5ff" ei={0.55} />
      {[-0.1, 0, 0.1].map((dx, i) => (
        <Sph key={i} p={[dx, 1.45, 0.51]} rad={0.032} c="#00e5ff" emissive="#00e5ff" ei={2.4} />
      ))}
      <Tor p={[0, 1.02, 0.34]} rad={0.3} tube={0.045} c="#e4572e" r={[0.5, 0, 0]} />
      {/* head */}
      <group position={[0, 2.02, 0]} rotation={[Math.sin(t * 1.7) * 0.06, Math.sin(t * 0.8) * 0.22, Math.sin(t * 2.6) * 0.04]}>
        <Sph p={[0, 0, 0]} rad={0.42} c="#eceff1" metal={0.65} rough={0.28} s={[1, 0.92, 0.95]} />
        <Box p={[0, 0.02, 0.33]} s={[0.6, 0.34, 0.16]} c="#10222b" rough={0.25} metal={0.4} />
        <Sph p={[-0.14, 0.07, 0.43]} rad={0.065} c="#00acc1" emissive="#00bcd4" ei={1.5} s={[1, 1.35, 0.5]} />
        <Sph p={[0.14, 0.07, 0.43]} rad={0.065} c="#00acc1" emissive="#00bcd4" ei={1.5} s={[1, 1.35, 0.5]} />
        <Box p={[0, -0.1, 0.43]} s={[0.2, 0.035, 0.02]} c="#00e5ff" emissive="#00e5ff" ei={2} />
        <Cyl p={[-0.45, 0, 0]} rt={0.1} rb={0.1} h={0.12} c="#ffb300" metal={0.6} r={[0, 0, Math.PI / 2]} />
        <Cyl p={[0.45, 0, 0]} rt={0.1} rb={0.1} h={0.12} c="#ffb300" metal={0.6} r={[0, 0, Math.PI / 2]} />
        {/* chef hat */}
        <Cyl p={[0, 0.42, 0]} rt={0.34} rb={0.36} h={0.24} c="#ffffff" rough={0.7} />
        <Sph p={[0, 0.66, 0]} rad={0.36} c="#ffffff" rough={0.8} s={[1.1, 0.75, 1.1]} />
        <Sph p={[-0.24, 0.6, 0.1]} rad={0.22} c="#ffffff" rough={0.8} />
        <Sph p={[0.24, 0.6, 0.1]} rad={0.22} c="#ffffff" rough={0.8} />
      </group>
      {/* arms: shoulder pivots */}
      <group position={[0.52, 1.52, 0.08]} rotation={armR}>
        <Caps p={[0.3, 0, 0]} rad={0.11} len={0.42} c="#90a4ae" metal={0.8} rough={0.3} r={[0, 0, Math.PI / 2]} />
        <Sph p={[0.62, 0, 0]} rad={0.13} c="#ffb300" metal={0.6} />
        <group position={[0.62, 0, 0]} rotation={[0, 0, lerp(-0.35 + Math.cos(stir) * 0.3, 0.1, celebrate)]}>
          <Caps p={[0.26, 0, 0]} rad={0.09} len={0.36} c="#b0bec5" metal={0.8} rough={0.3} r={[0, 0, Math.PI / 2]} />
          {/* spatula */}
          <Cyl p={[0.62, -0.05, 0]} rt={0.03} rb={0.03} h={0.5} c="#5d3a1a" r={[0, 0, Math.PI / 2.6]} />
          <Box p={[0.82, -0.22, 0]} s={[0.2, 0.26, 0.04]} c="#78909c" metal={0.85} rough={0.3} r={[0, 0, 0.4]} />
        </group>
      </group>
      <group position={[-0.52, 1.52, 0.08]} rotation={armL}>
        <Caps p={[-0.3, 0, 0]} rad={0.11} len={0.42} c="#90a4ae" metal={0.8} rough={0.3} r={[0, 0, Math.PI / 2]} />
        <Sph p={[-0.62, 0, 0]} rad={0.13} c="#ffb300" metal={0.6} />
        <group position={[-0.62, 0, 0]} rotation={[0, 0, lerp(0.35, -0.1, celebrate)]}>
          <Caps p={[-0.26, 0, 0]} rad={0.09} len={0.36} c="#b0bec5" metal={0.8} rough={0.3} r={[0, 0, Math.PI / 2]} />
          <Sph p={[-0.55, 0, 0]} rad={0.12} c="#455a64" metal={0.7} s={[1, 0.8, 1]} />
        </group>
      </group>
    </group>
  );
};

/* ---------- human chef ---------- */
const HumanChef: React.FC<{t: number}> = ({t}) => {
  const bob = Math.abs(Math.sin(t * 3.1)) * 0.045;
  const chop = Math.sin(t * 7.2);
  const celebrate = ease(seg(t, 52, 54)) * (1 - ease(seg(t, 58.5, 60)));
  const toss = Math.max(0, Math.sin(t * 1.55)) ** 6;
  return (
    <group position={[2.2, bob, -0.12]} scale={[1.08, 1.08, 1.08]} rotation={[0, Math.sin(t * 0.65) * 0.1, 0]}>
      {/* legs + shoes */}
      <Caps p={[-0.2, 0.48, 0]} rad={0.15} len={0.55} c="#37474f" rough={0.85} />
      <Caps p={[0.2, 0.48, 0]} rad={0.15} len={0.55} c="#37474f" rough={0.85} />
      <Box p={[-0.2, 0.07, 0.1]} s={[0.24, 0.13, 0.42]} c="#263238" rough={0.6} />
      <Box p={[0.2, 0.07, 0.1]} s={[0.24, 0.13, 0.42]} c="#263238" rough={0.6} />
      {/* torso: chef whites + apron */}
      <Caps p={[0, 1.28, 0]} rad={0.44} len={0.55} c="#ffffff" rough={0.75} />
      <Box p={[0, 1.12, 0.38]} s={[0.62, 0.95, 0.12]} c="#c62828" rough={0.8} />
      <Box p={[0, 1.52, 0.42]} s={[0.5, 0.1, 0.05]} c="#c62828" rough={0.8} />
      {[-0.14, 0.14].map((dx) =>
        [1.62, 1.42].map((y) => <Sph key={dx + '-' + y} p={[dx, y, 0.44]} rad={0.035} c="#263238" />),
      )}
      {/* head */}
      <group position={[0, 2.08, 0]} rotation={[0.12 + Math.sin(t * 2.2) * 0.05, Math.sin(t * 0.9 + 2) * 0.2, 0]}>
        <Sph p={[0, 0, 0]} rad={0.4} c="#c68642" rough={0.65} s={[0.95, 1, 0.95]} />
        <Sph p={[0, -0.04, 0.38]} rad={0.09} c="#b97836" rough={0.65} s={[0.8, 1.1, 0.8]} />
        <Sph p={[-0.14, 0.1, 0.35]} rad={0.045} c="#1a1a1a" rough={0.3} />
        <Sph p={[0.14, 0.1, 0.35]} rad={0.045} c="#1a1a1a" rough={0.3} />
        <Box p={[-0.14, 0.21, 0.36]} s={[0.15, 0.04, 0.03]} c="#3e2723" r={[0, 0, 0.18]} />
        <Box p={[0.14, 0.21, 0.36]} s={[0.15, 0.04, 0.03]} c="#3e2723" r={[0, 0, -0.18]} />
        {/* moustache + smile */}
        <Tor p={[0, -0.17, 0.34]} rad={0.15} tube={0.045} c="#3e2723" r={[0.35, 0, Math.PI]} arc={Math.PI} />
        <Sph p={[-0.26, -0.08, 0.3]} rad={0.08} c="#e08a5a" opacity={0.85} s={[1, 0.7, 0.5]} />
        <Sph p={[0.26, -0.08, 0.3]} rad={0.08} c="#e08a5a" opacity={0.85} s={[1, 0.7, 0.5]} />
        <Sph p={[-0.4, 0, 0]} rad={0.09} c="#c68642" />
        <Sph p={[0.4, 0, 0]} rad={0.09} c="#c68642" />
        {/* chef hat */}
        <Cyl p={[0, 0.42, 0]} rt={0.33} rb={0.35} h={0.26} c="#ffffff" rough={0.75} />
        <Sph p={[0, 0.68, 0]} rad={0.35} c="#ffffff" rough={0.85} s={[1.12, 0.78, 1.12]} />
        <Sph p={[-0.23, 0.62, 0.08]} rad={0.21} c="#ffffff" rough={0.85} />
        <Sph p={[0.23, 0.62, 0.08]} rad={0.21} c="#ffffff" rough={0.85} />
      </group>
      {/* right arm chopping */}
      <group position={[0.5, 1.56, 0.08]} rotation={[0, lerp(-0.8, -0.2, celebrate), lerp(-0.5 + chop * 0.13, 2.5, celebrate)]}>
        <Caps p={[0.26, 0, 0]} rad={0.13} len={0.34} c="#ffffff" rough={0.8} r={[0, 0, Math.PI / 2]} />
        <group position={[0.55, 0, 0]} rotation={[0, 0, lerp(-0.45 + chop * 0.42, 0.1, celebrate)]}>
          <Caps p={[0.22, 0, 0]} rad={0.105} len={0.3} c="#c68642" rough={0.65} r={[0, 0, Math.PI / 2]} />
          <Sph p={[0.48, 0, 0]} rad={0.11} c="#c68642" />
          {/* knife */}
          <Box p={[0.58, 0.02, 0]} s={[0.2, 0.055, 0.055]} c="#5d3a1a" />
          <Box p={[0.86, 0.05, 0]} s={[0.42, 0.13, 0.025]} c="#cfd8dc" metal={0.9} rough={0.2} r={[0, 0, -0.12]} />
        </group>
      </group>
      {/* left arm tossing / holding */}
      <group position={[-0.5, 1.56, 0.08]} rotation={[0, lerp(0.75, 0.2, celebrate), lerp(0.55 + toss * 0.3, -2.5, celebrate)]}>
        <Caps p={[-0.26, 0, 0]} rad={0.13} len={0.34} c="#ffffff" rough={0.8} r={[0, 0, Math.PI / 2]} />
        <group position={[-0.55, 0, 0]} rotation={[0, 0, lerp(0.4 + toss * 0.35, -0.1, celebrate)]}>
          <Caps p={[-0.22, 0, 0]} rad={0.105} len={0.3} c="#c68642" rough={0.65} r={[0, 0, Math.PI / 2]} />
          <Sph p={[-0.48, 0, 0]} rad={0.11} c="#c68642" />
        </group>
      </group>
      {/* chopping board + veg in front */}
      <Box p={[0.15, 1.12, 1.02]} s={[0.95, 0.07, 0.6]} c="#d7a86a" rough={0.8} />
      {Array.from({length: 7}).map((_, i) => (
        <Sph key={i} p={[-0.12 + (i % 4) * 0.18, 1.2, 0.92 + Math.floor(i / 4) * 0.22]} rad={0.07} c={i % 2 ? '#e4572e' : '#7fb069'} s={[1.3, 0.55, 1]} />
      ))}
    </group>
  );
};

/* ---------- center bell + VS star burst at finale ---------- */
const Finale: React.FC<{t: number}> = ({t}) => {
  const v = ease(seg(t, 50, 52.5));
  if (v <= 0) return null;
  const s = v * (1 + Math.sin(t * 6) * 0.03);
  return (
    <group position={[0, 2.55 + Math.sin(t * 2.4) * 0.07, 0.7]} scale={[s, s, s]}>
      <Sph p={[0, 0, 0]} rad={0.34} c="#ffd54f" emissive="#ffb300" ei={0.9} metal={0.55} rough={0.3} />
      <Cyl p={[0, 0.36, 0]} rt={0.07} rb={0.1} h={0.16} c="#8d6e00" metal={0.7} />
      <Sph p={[0, -0.34, 0]} rad={0.09} c="#8d6e00" metal={0.7} />
      {Array.from({length: 8}).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.8;
        return <Cone key={i} p={[Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0]} rad={0.07} h={0.3} c="#ffecb3" emissive="#ffca28" ei={1.6} r={[0, 0, a - Math.PI / 2]} />;
      })}
    </group>
  );
};

const SUBS: {from: number; to: number; text: string}[] = [
  {from: 1.0, to: 6.2, text: 'Di dapur ini, dua koki bertarung memperebutkan gelar juara masak.'},
  {from: 6.4, to: 11.6, text: 'Di kiri, robot koki: cepat, presisi, tidak pernah lelah, tidak pernah mengeluh.'},
  {from: 11.8, to: 17.0, text: 'Sensor matanya membaca panas wajan, adukannya tidak pernah meleset.'},
  {from: 17.2, to: 22.4, text: 'Setiap bumbu ditimbang presisi. Baginya, rasa adalah angka.'},
  {from: 22.6, to: 27.8, text: 'Di kanan, koki manusia. Tangannya hafal rasa puluhan tahun.'},
  {from: 28.0, to: 33.2, text: 'Ia mencium aroma, mendengar desis, lalu tahu kapan harus berhenti.'},
  {from: 33.4, to: 38.6, text: 'Wajan menyala, bumbu melompat. Dua gaya, satu tujuan.'},
  {from: 38.8, to: 44.0, text: 'Mesin unggul kecepatan. Manusia unggul kenangan rasa.'},
  {from: 44.2, to: 49.4, text: 'Bel berbunyi! Skor tipis: sembilan puluh lima lawan sembilan puluh empat.'},
  {from: 49.6, to: 55.2, text: 'Siapa jagoanmu? Robot, atau manusia? Yang kalah, cuci piring!'},
];

export const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const sub = SUBS.find((s) => t >= s.from && t < s.to);
  const titleIn = interpolate(t, [0.3, 1.1, 6.5, 7.4], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const scoreIn = interpolate(t, [48, 49.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{backgroundColor: '#1a120b'}}>
      <ThreeCanvas width={1920} height={1080} shadows="percentage" dpr={1} camera={{fov: 42, near: 0.1, far: 60, position: [0, 3.4, 11.5]}} gl={{antialias: true}}>
        <color attach="background" args={['#2a1c11']} />
        <fog attach="fog" args={['#2a1c11', 16, 30]} />
        <CameraRig t={t} />
        <ambientLight intensity={0.55} />
        <hemisphereLight args={['#fff2dd', '#5d4037', 0.75]} />
        <directionalLight position={[6, 9, 7]} intensity={2.4} color="#ffe3b3" castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={8} shadow-camera-bottom={-4} shadow-bias={-0.0004} />
        <pointLight position={[0, 3.9, 2.5]} intensity={18} distance={13} color="#ffd9a0" />
        <Kitchen t={t} />
        <Station x={-2.2} t={t} accent="#1565c0" phase={0} />
        <Station x={2.2} t={t} accent="#c62828" phase={2.4} />
        <RobotChef t={t} />
        <HumanChef t={t} />
        <Finale t={t} />
      </ThreeCanvas>
      {/* title */}
      <div style={{position: 'absolute', top: 54, width: '100%', textAlign: 'center', opacity: titleIn, fontFamily: 'Arial, sans-serif'}}>
        <div style={{display: 'inline-block', background: 'rgba(16,24,32,0.82)', border: '4px solid #ffd54f', borderRadius: 22, padding: '18px 44px'}}>
          <span style={{color: '#ffffff', fontSize: 58, fontWeight: 900, letterSpacing: 1}}>ROBOT KOKI </span>
          <span style={{color: '#ffd54f', fontSize: 66, fontWeight: 900}}>VS</span>
          <span style={{color: '#ffffff', fontSize: 58, fontWeight: 900, letterSpacing: 1}}> KOKI MANUSIA</span>
          <div style={{color: '#ffe082', fontSize: 30, fontWeight: 700, marginTop: 4}}>ANIMASI 3D ASLI • PREVIEW 1 MENIT</div>
        </div>
      </div>
      {/* scoreboard finale */}
      <div style={{position: 'absolute', top: 48, width: '100%', textAlign: 'center', opacity: scoreIn, fontFamily: 'Arial, sans-serif'}}>
        <div style={{display: 'inline-flex', gap: 0, borderRadius: 20, overflow: 'hidden', border: '4px solid #ffffff', boxShadow: '0 10px 34px rgba(0,0,0,0.5)'}}>
          <div style={{background: '#1565c0', color: '#fff', padding: '14px 36px', fontSize: 40, fontWeight: 900}}>ROBOT 95</div>
          <div style={{background: '#ffd54f', color: '#263238', padding: '14px 24px', fontSize: 40, fontWeight: 900}}>VS</div>
          <div style={{background: '#c62828', color: '#fff', padding: '14px 36px', fontSize: 40, fontWeight: 900}}>94 MANUSIA</div>
        </div>
      </div>
      {/* subtitle */}
      {sub ? (
        <div style={{position: 'absolute', bottom: 52, width: '100%', textAlign: 'center', fontFamily: 'Arial, sans-serif'}}>
          <span style={{display: 'inline-block', background: 'rgba(0,0,0,0.72)', color: '#ffffff', fontSize: 44, fontWeight: 700, lineHeight: 1.25, padding: '14px 34px', borderRadius: 16, maxWidth: 1500}}>{sub.text}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
