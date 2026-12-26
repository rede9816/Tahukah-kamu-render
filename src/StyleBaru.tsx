import React from 'react';
import {AbsoluteFill, Audio, Sequence, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Style terkunci Bee 2026-12-24 21.39: Remotion + GSAP easing + motion-design,
// subtitle highlight kata-per-kata, visual flat berubah tiap kalimat, maskot mata kuning.
// Parametrik: 1 komposisi untuk batch, props dari JSON per topik.
export type Scene = {emoji: string; label: string; sub?: string; color?: string};
export type StyleBaruProps = {
  hookTop: string; hookBottom: string;
  scenes: Scene[]; // scene 0..n sejajar kalimat narasi (tanpa kok-bisa & loop)
  loopText: string;
  subs: [number, number, string][];
  audioDir: string;
  brand?: string; // 'maliclips' = maskot koin Rp + header MaLiclips
};

const backOut = Easing.bezier(0.34, 1.56, 0.64, 1);
const power3Out = Easing.bezier(0.215, 0.61, 0.355, 1);
const power2In = Easing.bezier(0.55, 0.055, 0.675, 0.19);

const Eye: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 18) * 8;
  const blink = frame % 110 > 104 ? 0.12 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, transform: `scale(${scale})`, width: 150, height: 150}}>
      <div style={{width: 150, height: 150, borderRadius: '50%', background: '#FFD21F', border: '10px solid #0B1B3A', boxShadow: '0 18px 40px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 86, height: 86 * blink, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
          <div style={{width: 40, height: 40, borderRadius: '50%', background: '#0B1B3A', transform: `translateX(${Math.sin(frame / 25) * 10}px)`}} />
        </div>
      </div>
    </div>
  );
};


const Coin: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 18) * 8;
  const blink = frame % 110 > 104 ? 0.12 : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, transform: `scale(${scale})`, width: 150, height: 150}}>
      <div style={{width: 150, height: 150, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #FFE98A, #FFC21F 60%, #E89B00)', border: '10px solid #7A4D00', boxShadow: '0 18px 40px rgba(0,0,0,.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 44, color: '#7A4D00', lineHeight: 1}}>Rp</div>
        <div style={{display: 'flex', gap: 26, marginTop: 8}}>
          {[0,1].map(i => <div key={i} style={{width: 18, height: 18 * blink, borderRadius: '50%', background: '#3A2600'}} />)}
        </div>
        <div style={{width: 52, height: 26, borderBottom: '8px solid #3A2600', borderRadius: '50%', marginTop: 2}} />
      </div>
    </div>
  );
};

const BigText: React.FC<{children: React.ReactNode; top: number; size?: number; color?: string}> = ({children, top, size = 92, color = '#fff'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame, fps, config: {damping: 13, stiffness: 160, mass: 0.7}});
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center', fontFamily: 'Arial Black, Arial, sans-serif', fontWeight: 900, fontSize: size, lineHeight: 1.1, color, textShadow: '0 8px 0 rgba(0,0,0,.35)', transform: `translateY(${(1 - p) * 90}px) scale(${0.85 + p * 0.15})`, opacity: Math.min(1, p * 1.4)}}>
      {children}
    </div>
  );
};

export const StyleBaru: React.FC<StyleBaruProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const subs = props.subs;
  // scene index = kalimat aktif; kok-bisa adalah kalimat ke-2 (index 1)
  let idx = subs.findIndex(([a, b]) => t >= a - 0.15 && t <= b + 0.45);
  if (idx < 0) idx = t < subs[0][0] ? 0 : subs.length - 1;
  const sceneStart = idx === 0 ? 0 : subs[idx][0] - 0.15;
  const local = frame - Math.round(sceneStart * fps);
  const enter = spring({frame: local, fps, config: {damping: 12, stiffness: 150, mass: 0.8}});
  const squash = interpolate(local, [Math.round(0.55 * fps), Math.round(0.75 * fps), Math.round(0.95 * fps)], [1, 0.9, 1.04], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const stars = Array.from({length: 42}, (_, i) => (
    <div key={i} style={{position: 'absolute', left: (i * 263) % 1080, top: (i * 397) % 1920, width: 7, height: 7, borderRadius: '50%', background: '#BFD9FF', opacity: 0.25 + 0.55 * Math.abs(Math.sin(frame / 22 + i))}} />
  ));

  const sub = subs.find(([a, b]) => t >= a && t <= b + 0.35);
  let caption: React.ReactNode = null;
  if (sub) {
    const [a, b, text] = sub;
    const words = text.split(' ');
    const active = Math.floor(Math.min(1, Math.max(0, (t - a) / (b - a))) * words.length);
    caption = (
      <div style={{position: 'absolute', bottom: 150, left: 70, right: 70, textAlign: 'center', fontFamily: 'Arial, sans-serif', fontWeight: 800, fontSize: 54, lineHeight: 1.25}}>
        {words.map((w, i) => (
          <span key={i} style={{color: i === active ? '#0B1B3A' : '#fff', background: i === active ? '#FFD21F' : 'rgba(5,15,40,.55)', borderRadius: 12, padding: '2px 10px', margin: '0 3px', display: 'inline-block', transform: i === active ? 'scale(1.12)' : 'scale(1)'}}>{w}</span>
        ))}
      </div>
    );
  }

  let body: React.ReactNode = null;
  const isKokBisa = idx === 1;
  const isLast = idx === subs.length - 1;
  const isCta = idx === subs.length - 2;
  if (isKokBisa) {
    const zoom = interpolate(local, [0, fps], [0.6, 1.25], {easing: power3Out, extrapolateRight: 'clamp'});
    body = (<>
      <div style={{position: 'absolute', left: 465, top: 620, transform: `scale(${zoom})`}}>{props.brand === 'maliclips' ? <Coin x={0} y={0} scale={1.6} /> : <Eye x={0} y={0} scale={1.6} />}</div>
      <BigText top={1050} size={150} color="#FFD21F">KOK BISA?</BigText>
    </>);
  } else if (isLast) {
    const p = interpolate(local, [0, Math.round(0.8 * fps)], [0, 1], {easing: power3Out, extrapolateRight: 'clamp'});
    const sc = props.scenes[0];
    body = (<div style={{opacity: p}}>
      <BigText top={300} size={100}>{props.loopText}</BigText>
      <div style={{position: 'absolute', top: 880, left: 0, right: 0, textAlign: 'center', fontSize: 380, transform: `scale(${enter})`}}>{sc?.emoji}</div>
    </div>);
  } else {
    const sc = props.scenes[Math.min(idx, props.scenes.length - 1)] || {emoji: '📱', label: ''};
    // stagger chips (GSAP stagger) sebagai secondary layer
    const chips = (props.brand === 'maliclips' ? ['💸', '🪙', '📉', '🧾'] : ['⚠️', '💸', '🔒', '👀']).map((c, i) => {
      const p = spring({frame: local - 8 - i * 5, fps, config: {damping: 11, stiffness: 180}});
      return <div key={i} style={{position: 'absolute', left: 90 + i * 240, top: 1330, fontSize: 92, transform: `scale(${p}) translateY(${Math.sin(local / 12 + i) * 10}px)`, opacity: 0.95}}>{c}</div>;
    });
    body = (<>
      {idx === 0
        ? <BigText top={130} size={94}>{props.hookTop}<br /><span style={{color: '#FFD21F'}}>{props.hookBottom}</span></BigText>
        : <BigText top={130} size={86} color={sc.color || '#fff'}>{sc.label}</BigText>}
      <div style={{position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', fontSize: 440, transform: `scale(${enter * squash}) rotate(${Math.sin(local / 16) * 3}deg)`}}>{sc.emoji}</div>
      {sc.sub && idx !== 0 && (
        <div style={{position: 'absolute', top: 1120, left: 110, right: 110, textAlign: 'center', fontFamily: 'Arial', fontWeight: 800, fontSize: 60, color: '#fff', opacity: interpolate(local, [10, 26], [0, 1], {easing: backOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `translateY(${interpolate(local, [10, 26], [60, 0], {easing: power3Out, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`}}>{sc.sub}</div>
      )}
      {isCta ? (
        <div style={{position: 'absolute', top: 1300, left: 190, right: 190, textAlign: 'center', background: '#FF0033', color: '#fff', fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 72, padding: '34px 0', borderRadius: 90, transform: `scale(${enter * (1 + Math.sin(local / 7) * 0.045)})`, boxShadow: '0 24px 50px rgba(255,0,51,.45)'}}>▶ SUBSCRIBE</div>
      ) : chips}
    </>);
  }

  return (
    <AbsoluteFill style={{background: props.brand === 'maliclips' ? 'radial-gradient(120% 90% at 50% 20%, #173A2E 0%, #0B2A20 55%, #051A13 100%)' : 'radial-gradient(120% 90% at 50% 20%, #16305F 0%, #0B1B3A 55%, #06122A 100%)', overflow: 'hidden'}}>
      {stars}
      <div style={{position: 'absolute', top: 44, left: 54, fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 44, color: '#FFD21F', letterSpacing: 2}}>{props.brand === 'maliclips' ? 'MaLiclips' : 'TAHUKAH KAMU'}</div>
      {props.brand === 'maliclips' ? <Coin x={880} y={36} scale={0.72} /> : <Eye x={880} y={36} scale={0.72} />}
      {body}
      {caption}
      <Sequence from={15}><Audio src={staticFile(`${props.audioDir}/narration.mp3`)} volume={1} /></Sequence>
      <Audio src={staticFile('hapus-foto/music.mp3')} volume={0.5} />
      <Audio src={staticFile('hapus-foto/sfx.mp3')} volume={0.7} />
    </AbsoluteFill>
  );
};
