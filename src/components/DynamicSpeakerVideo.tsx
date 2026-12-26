import React from "react";
import { Video } from "@remotion/media";
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, SPRING_CONFIG } from "../styles/theme";
import type { VisualSegment } from "../types/storyboard";

type Props = {
  readonly segments: readonly VisualSegment[];
};

const VIDEO_SRC = staticFile("mentah-clip.mp4");

export const DynamicSpeakerVideo: React.FC<Props> = ({ segments }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const active =
    segments.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    segments[segments.length - 1];

  let scale = 1.0;
  let originY = "42%";
  let focusX = 50;
  let focusY = 42;
  let isSplitTwoShot = false;
  let splitTopX = 82;
  let splitBottomX = 18;
  let splitFocusY = 45;

  if (active) {
    const startFrame = Math.round(active.startSec * fps);
    const endFrame = Math.round(active.endSec * fps);
    const localFrame = Math.max(0, frame - startFrame);
    const dur = Math.max(1, endFrame - startFrame);

    // Subtle push-in curve blended with spring punch at segment cut
    const pushProgress = interpolate(localFrame, [0, dur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const springPunch = spring({
      frame: localFrame,
      fps,
      config: SPRING_CONFIG,
    });
    const baseZoom = interpolate(
      pushProgress,
      [0, 1],
      [active.zoomFrom, active.zoomTo],
    );
    const punchBoost = interpolate(springPunch, [0, 0.35, 1], [0.02, 0.006, 0]);
    scale = baseZoom + punchBoost;
    originY = active.zoomOriginY ?? "42%";
    focusX = active.focusX ?? 50;
    focusY = active.focusY ?? 42;
    isSplitTwoShot = Boolean(active.splitTwoShot);
    splitTopX = active.splitTopX ?? 82;
    splitBottomX = active.splitBottomX ?? 18;
    splitFocusY = active.splitFocusY ?? 45;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#0B0F0E",
      }}
    >
      {/* Primary video layer (always mounted so audio stays continuous) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: isSplitTwoShot ? "50%" : 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            scale: `${isSplitTwoShot ? scale * 1.15 : scale}`,
            transformOrigin: `${isSplitTwoShot ? 50 : focusX}% ${originY}`,
          }}
        >
          <Video
            src={VIDEO_SRC}
            objectFit="cover"
            style={{
              width: "100%",
              height: "100%",
              objectPosition: isSplitTwoShot
                ? `${splitTopX}% ${splitFocusY}%`
                : `${focusX}% ${focusY}%`,
            }}
          />
        </div>
      </div>

      {/* Bottom half of vertical split-screen on wide shots (muted duplicate) */}
      {isSplitTwoShot ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              bottom: 0,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                scale: `${scale * 1.15}`,
                transformOrigin: "50% 45%",
              }}
            >
              <Video
                src={VIDEO_SRC}
                muted
                objectFit="cover"
                style={{
                  width: "100%",
                  height: "100%",
                  objectPosition: `${splitBottomX}% ${splitFocusY}%`,
                }}
              />
            </div>
          </div>

          {/* Subtle neon divider between both speakers */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: "50%",
              height: 4,
              transform: "translateY(-50%)",
              background: `linear-gradient(90deg, rgba(163,255,18,0.15) 0%, ${COLORS.accent} 50%, rgba(163,255,18,0.15) 100%)`,
              boxShadow: `0 0 18px ${COLORS.accentGlow}`,
              pointerEvents: "none",
            }}
          />
        </>
      ) : null}
    </div>
  );
};
