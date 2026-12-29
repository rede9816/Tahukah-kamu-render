import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

export type SsdTechProps = {
  subs: [number, number, string][];
  audioDir: string;
  composition?: string;
  frames?: number;
  preview?: boolean;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const seg = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, clamp);

// Posisi kunci per fase: hook -> hard disk -> SSD -> balapan -> CTA -> penutup
const T = [0, 3.56, 4.3, 9.72, 10.5, 15.3, 16.1, 18.92, 19.7, 23.05, 23.8, 26.73];
const HDD_X = [-0.35, -0.35, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const HDD_Y = [1.95, 1.95, 0.7, 0.7, 4.8, 4.8, 2.05, 2.05, 4.8, 4.8, 2.1, 2.1];
const HDD_S = [0.82, 0.82, 1.22, 1.22, 0.62, 0.62, 0.8, 0.8, 0.6, 0.6, 0.78, 0.78];
const SSD_X = [0.45, 0.45, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const SSD_Y = [-1.45, -1.45, -4.8, -4.8, 0.7, 0.7, -1.1, -1.1, 0.7, 0.7, -1.2, -1.2];
const SSD_S = [0.85, 0.85, 0.62, 0.62, 1.28, 1.28, 0.92, 0.92, 1.25, 1.25, 0.95, 0.95];

const HardDisk: React.FC<{t: number}> = ({t}) => {
  const spin = t * 5.2;
  const arm = -0.55 + Math.sin(t * 2.6) * 0.5 + Math.sin(t * 7.1) * 0.08;
  return (
    <group
      position={[seg(t, T, HDD_X), seg(t, T, HDD_Y), 0]}
      rotation={[0.62, Math.sin(t * 0.7) * 0.16, 0]}
      scale={seg(t, T, HDD_S)}
    >
      <mesh castShadow receiveShadow position={[0, -0.22, 0]}>
        <boxGeometry args={[3.7, 0.42, 3.7]} />
        <meshStandardMaterial color="#2b3550" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[3.45, 0.1, 3.45]} />
        <meshStandardMaterial color="#46557c" metalness={0.7} roughness={0.25} />
      </mesh>
      <group rotation={[0, spin, 0]}>
        <mesh castShadow position={[-0.35, 0.22, -0.3]}>
          <cylinderGeometry args={[1.38, 1.38, 0.14, 56]} />
          <meshStandardMaterial color="#cfd8ea" metalness={0.95} roughness={0.14} />
        </mesh>
        <mesh position={[-0.35, 0.31, -0.3]}>
          <cylinderGeometry args={[0.95, 0.95, 0.03, 48]} />
          <meshStandardMaterial color="#8fa5c9" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.45, 0.32, -0.3]}>
          <boxGeometry args={[0.5, 0.04, 0.16]} />
          <meshStandardMaterial color="#ffd21f" emissive="#8a6d00" emissiveIntensity={0.7} />
        </mesh>
      </group>
      <mesh position={[-0.35, 0.36, -0.3]}>
        <cylinderGeometry args={[0.3, 0.3, 0.24, 28]} />
        <meshStandardMaterial color="#1c2438" metalness={0.8} roughness={0.3} />
      </mesh>
      <group position={[1.25, 0.42, 1.25]} rotation={[0, arm, 0]}>
        <mesh castShadow position={[-0.95, 0, 0]}>
          <boxGeometry args={[2.1, 0.13, 0.34]} />
          <meshStandardMaterial color="#e8edf7" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-1.95, -0.05, 0]}>
          <boxGeometry args={[0.34, 0.2, 0.44]} />
          <meshStandardMaterial color="#ff6b6b" emissive="#7a1010" emissiveIntensity={0.8} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.34, 0.34, 0.3, 24]} />
          <meshStandardMaterial color="#141c30" metalness={0.7} roughness={0.35} />
        </mesh>
      </group>
      {[-1.55, 1.55].map((x) =>
        [-1.55, 1.55].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.12, z]}>
            <cylinderGeometry args={[0.11, 0.11, 0.12, 16]} />
            <meshStandardMaterial color="#aebad2" metalness={0.9} roughness={0.25} />
          </mesh>
        )),
      )}
    </group>
  );
};

const Ssd: React.FC<{t: number}> = ({t}) => {
  const packets = Array.from({length: 14}, (_, i) => {
    const lane = (i % 3) - 1;
    const x = -1.85 + ((t * 3.4 + i * 0.53) % 3.7);
    return (
      <mesh key={i} position={[x, 0.34, lane * 0.42]}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#7df9ff" emissive="#00c2d8" emissiveIntensity={2.4} />
      </mesh>
    );
  });
  return (
    <group
      position={[seg(t, T, SSD_X), seg(t, T, SSD_Y), 0.2]}
      rotation={[0.58, Math.sin(t * 0.8 + 1) * 0.15, 0]}
      scale={seg(t, T, SSD_S)}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.9, 0.22, 1.75]} />
        <meshStandardMaterial color="#0e5f6e" metalness={0.35} roughness={0.4} />
      </mesh>
      {[-1.25, -0.15, 0.95].map((x, i) => (
        <group key={x}>
          <mesh castShadow position={[x, 0.24, 0]}>
            <boxGeometry args={[0.92, 0.26, 1.25]} />
            <meshStandardMaterial color="#101827" metalness={0.4} roughness={0.45} />
          </mesh>
          <mesh position={[x, 0.39, 0]}>
            <boxGeometry args={[0.6, 0.03, 0.2]} />
            <meshStandardMaterial
              color={i === 1 ? '#ffd21f' : '#35e0c8'}
              emissive={i === 1 ? '#8a6d00' : '#0a6e5e'}
              emissiveIntensity={1.1}
            />
          </mesh>
        </group>
      ))}
      {[-0.42, 0, 0.42].map((z) => (
        <mesh key={z} position={[0, 0.14, z]}>
          <boxGeometry args={[3.7, 0.04, 0.07]} />
          <meshStandardMaterial color="#35e0c8" emissive="#0a8a76" emissiveIntensity={1.6} />
        </mesh>
      ))}
      {Array.from({length: 9}, (_, i) => (
        <mesh key={i} position={[-1.55 + i * 0.39, 0.05, 1.02]}>
          <boxGeometry args={[0.22, 0.16, 0.3]} />
          <meshStandardMaterial color="#f2c14e" metalness={0.95} roughness={0.2} />
        </mesh>
      ))}
      {packets}
    </group>
  );
};

const Stage: React.FC<{t: number}> = ({t}) => (
  <>
    <color attach="background" args={['#0b1b3a']} />
    <fog attach="fog" args={['#0b1b3a', 13, 24]} />
    <ambientLight intensity={0.75} />
    <hemisphereLight args={['#cfe4ff', '#1a2b52', 0.9]} />
    <directionalLight position={[4, 7, 6]} intensity={2.4} castShadow />
    <pointLight position={[-4, 2, 4]} intensity={18} color="#35e0c8" />
    <pointLight position={[4, -3, 4]} intensity={14} color="#ffd21f" />
    <mesh receiveShadow position={[0, -4.35, -0.6]} rotation={[-Math.PI / 2.25, 0, 0]}>
      <circleGeometry args={[4.6, 48]} />
      <meshStandardMaterial color="#12264f" roughness={0.85} />
    </mesh>
    {[2.2, 3.1, 4.0].map((r, i) => (
      <mesh key={r} position={[0, -4.32 + i * 0.012, -0.6]} rotation={[-Math.PI / 2.25, 0, 0]}>
        <ringGeometry args={[r - 0.045, r, 56]} />
        <meshStandardMaterial color="#2b5aa8" emissive="#123a75" emissiveIntensity={0.9} />
      </mesh>
    ))}
    {Array.from({length: 36}, (_, i) => (
      <mesh
        key={i}
        position={[((i * 173) % 900) / 100 - 4.5, ((i * 291) % 900) / 100 - 4.2, -3.2 - (i % 3)]}
      >
        <sphereGeometry args={[0.035 + (i % 3) * 0.018, 8, 8]} />
        <meshStandardMaterial
          color="#bfd9ff"
          emissive="#5f87c4"
          emissiveIntensity={0.7 + Math.abs(Math.sin(t * 2 + i)) * 1.1}
        />
      </mesh>
    ))}
    <HardDisk t={t} />
    <Ssd t={t} />
  </>
);

const BigLabel: React.FC<{top: number; size?: number; color?: string; children: React.ReactNode}> = ({
  top,
  size = 88,
  color = '#fff',
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: 55,
      right: 55,
      textAlign: 'center',
      fontFamily: 'Arial Black, Arial, sans-serif',
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1.08,
      color,
      textShadow: '0 8px 0 rgba(0,0,0,.4), 0 18px 42px rgba(0,0,0,.55)',
    }}
  >
    {children}
  </div>
);

const Bar: React.FC<{top: number; label: string; pct: number; color: string}> = ({top, label, pct, color}) => (
  <div style={{position: 'absolute', top, left: 95, right: 95}}>
    <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 42, color: '#fff', marginBottom: 12}}>
      {label} {Math.round(pct)}%
    </div>
    <div style={{height: 42, borderRadius: 24, background: 'rgba(255,255,255,.18)', overflow: 'hidden'}}>
      <div style={{height: '100%', width: `${pct}%`, borderRadius: 24, background: color}} />
    </div>
  </div>
);

export const SsdTech: React.FC<SsdTechProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const sub = props.subs.find(([a, b]) => t >= a && t <= b + 0.3);
  const enter = spring({frame, fps, config: {damping: 13, stiffness: 160, mass: 0.7}});
  const camX = Math.sin(t * 0.55) * 0.85;
  const camY = 0.4 + Math.sin(t * 0.42) * 0.35;
  const race = t >= 15.3 && t < 19.0;
  const ssdPct = seg(t, [15.5, 17.4, 18.9], [4, 100, 100]);
  const hddPct = seg(t, [15.5, 18.9], [4, 46]);

  let caption: React.ReactNode = null;
  if (sub) {
    const [a, b, text] = sub;
    const words = text.split(' ');
    const active = Math.floor(Math.min(1, Math.max(0, (t - a) / (b - a))) * words.length);
    caption = (
      <div
        style={{
          position: 'absolute',
          bottom: 135,
          left: 65,
          right: 65,
          textAlign: 'center',
          fontFamily: 'Arial, sans-serif',
          fontWeight: 800,
          fontSize: 55,
          lineHeight: 1.28,
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              color: i === active ? '#0b1b3a' : '#fff',
              background: i === active ? '#ffd21f' : 'rgba(5,15,40,.62)',
              borderRadius: 12,
              padding: '2px 10px',
              margin: '0 3px',
              display: 'inline-block',
              transform: i === active ? 'scale(1.12)' : 'scale(1)',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    );
  }

  return (
    <AbsoluteFill style={{background: '#0b1b3a', overflow: 'hidden'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov: 46, position: [camX, camY, 11.2], near: 0.1, far: 60}}
        style={{position: 'absolute', inset: 0}}
      >
        <Stage t={t} />
      </ThreeCanvas>
      <div
        style={{
          position: 'absolute',
          top: 42,
          left: 54,
          fontFamily: 'Arial Black, Arial',
          fontWeight: 900,
          fontSize: 44,
          color: '#ffd21f',
          letterSpacing: 2,
        }}
      >
        TAHUKAH KAMU
      </div>
      {t < 3.56 && (
        <div style={{transform: `translateY(${(1 - enter) * 70}px) scale(${0.88 + enter * 0.12})`, opacity: enter}}>
          <BigLabel top={125} size={96}>
            GANTI SSD,
            <br />
            <span style={{color: '#ffd21f'}}>LANGSUNG NGEBUT?</span>
          </BigLabel>
        </div>
      )}
      {t >= 3.56 && t < 9.72 && (
        <BigLabel top={130} size={82} color="#ffb3b3">
          HARD DISK:
          <br />
          MENUNGGU PUTARAN
        </BigLabel>
      )}
      {t >= 9.72 && t < 15.3 && (
        <BigLabel top={130} size={82} color="#7df9ff">
          SSD: TANPA BAGIAN
          <br />
          YANG BERGERAK
        </BigLabel>
      )}
      {race && (
        <>
          <BigLabel top={120} size={84}>
            BUKA APLIKASI,
            <br />
            <span style={{color: '#ffd21f'}}>SIAPA MENANG?</span>
          </BigLabel>
          <Bar top={815} label="HARD DISK" pct={hddPct} color="#ff6b6b" />
          <Bar top={1405} label="SSD" pct={ssdPct} color="#35e0c8" />
        </>
      )}
      {t >= 19.0 && t < 23.05 && (
        <>
          <BigLabel top={135} size={80}>
            BESOK: LAYAR HP
            <br />
            <span style={{color: '#ffd21f'}}>DISENTUH SARUNG TANGAN?</span>
          </BigLabel>
          <div
            style={{
              position: 'absolute',
              top: 1320,
              left: 190,
              right: 190,
              textAlign: 'center',
              background: '#ff0033',
              color: '#fff',
              fontFamily: 'Arial Black, Arial',
              fontWeight: 900,
              fontSize: 70,
              padding: '32px 0',
              borderRadius: 90,
              transform: `scale(${1 + Math.sin(frame / 7) * 0.04})`,
              boxShadow: '0 24px 50px rgba(255,0,51,.45)',
            }}
          >
            ▶ SUBSCRIBE
          </div>
        </>
      )}
      {t >= 23.05 && (
        <BigLabel top={130} size={84}>
          JALANNYA SAJA
          <br />
          <span style={{color: '#35e0c8'}}>BEBAS HAMBATAN</span>
        </BigLabel>
      )}
      {caption}
      {!props.preview && (
        <>
          <Audio src={staticFile(`${props.audioDir}/narration.mp3`)} volume={1} />
          <Audio src={staticFile('hapus-foto/music.mp3')} volume={0.3} />
          <Audio src={staticFile('hapus-foto/sfx.mp3')} volume={0.35} />
        </>
      )}
    </AbsoluteFill>
  );
};
