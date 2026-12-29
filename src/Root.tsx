import React from 'react';
import {Composition} from 'remotion';
import {StyleBaru, StyleBaruProps} from './StyleBaru';
import {Scene3D} from './Scene3D';
import {SsdTech, SsdTechProps} from './SsdTech';

const styleBaruDefault: StyleBaruProps = {
  hookTop: 'CONTOH', hookBottom: 'HOOK?', loopText: 'LOOP', audioDir: 'hapus-foto',
  scenes: [{emoji: '📱', label: 'CONTOH'}],
  subs: [[0.5, 3, 'Contoh.'], [3.5, 4, 'Kok bisa?'], [4.5, 7, 'Subscribe Tahukah Kamu.'], [7.5, 9, 'Loop.']],
};

// Mekanisme flag props: workflow push-render selalu memakai komposisi
// StyleBaru + props/test-kuota.json. Bila props berisi
// {"composition":"Animasi3D"}, render dialihkan ke Scene3D 1920x1080
// 60 detik. Tanpa flag itu, perilaku StyleBaru seperti semula.
type RenderProps = StyleBaruProps & SsdTechProps;

const RenderSwitch: React.FC<RenderProps> = (props) =>
  props.composition === 'Animasi3D' ? (
    <Scene3D />
  ) : props.composition === 'SsdTech' ? (
    <SsdTech {...props} />
  ) : (
    <StyleBaru {...props} />
  );

export const Root: React.FC = () => (
  <>
    <Composition
      id="StyleBaru"
      component={RenderSwitch}
      durationInFrames={975}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={styleBaruDefault as RenderProps}
      calculateMetadata={({props}) =>
        props.composition === 'Animasi3D'
          ? {durationInFrames: props.frames ?? 1800, width: 1920, height: 1080}
          : props.composition === 'SsdTech'
            ? {durationInFrames: props.frames ?? 802, width: 1080, height: 1920}
            : {durationInFrames: Math.ceil((props.subs[props.subs.length - 1][1] + 1.6) * 30)}
      }
    />
    <Composition
      id="SsdTech"
      component={SsdTech}
      durationInFrames={802}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{subs: styleBaruDefault.subs, audioDir: 'ssd-vs-harddisk'} as SsdTechProps}
    />
    <Composition
      id="Animasi3D"
      component={Scene3D}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
);
