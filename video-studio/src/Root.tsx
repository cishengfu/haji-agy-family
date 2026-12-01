import React from 'react';
import { Composition } from 'remotion';
import { HajiFamilyShowcase } from './compositions/HajiFamilyShowcase';
import { SinglePluginDemo } from './compositions/SinglePluginDemo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HajiFamilyShowcase"
        component={HajiFamilyShowcase}
        durationInFrames={540}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SinglePluginDemo"
        component={SinglePluginDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ pluginId: 'agy-memory' }}
      />
    </>
  );
};
