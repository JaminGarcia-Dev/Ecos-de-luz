import React from "react";
import { Composition } from "remotion";
import { EcosComercial } from "./EcosComercial";
import { FPS, TOTAL_FRAMES } from "./tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="EcosComercial"
        component={EcosComercial}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ conVoiceover: true }}
      />
    </>
  );
};
