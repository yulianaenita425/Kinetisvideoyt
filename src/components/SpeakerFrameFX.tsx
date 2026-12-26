import React from "react";
import { AbsoluteFill } from "remotion";

export const SpeakerFrameFX: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Subtle dark vignette for cinematic depth */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, rgba(11,15,14,0) 48%, rgba(11,15,14,0.45) 100%)",
        }}
      />

      {/* Bottom gradient fade for safe-zone subtitle readability */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            "linear-gradient(0deg, rgba(11,15,14,0.88) 0%, rgba(11,15,14,0.45) 48%, rgba(11,15,14,0) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
