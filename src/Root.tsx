import React from 'react';
import {Composition} from 'remotion';
import {StyleBaru, StyleBaruProps} from './StyleBaru';

const styleBaruDefault: StyleBaruProps = {
  hookTop: 'CONTOH', hookBottom: 'HOOK?', loopText: 'LOOP', audioDir: 'hapus-foto',
  scenes: [{emoji: '📱', label: 'CONTOH'}],
  subs: [[0.5, 3, 'Contoh.'], [3.5, 4, 'Kok bisa?'], [4.5, 7, 'Subscribe Tahukah Kamu.'], [7.5, 9, 'Loop.']],
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="StyleBaru"
      component={StyleBaru}
      durationInFrames={975}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={styleBaruDefault}
      calculateMetadata={({props}) => ({durationInFrames: Math.ceil((props.subs[props.subs.length - 1][1] + 1.6) * 30)})}
    />
  </>
);
