import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS, SPRING_CONFIG } from "../styles/theme";
import { CyberGridBackground } from "./CyberGridBackground";

type Props = {
  readonly topicNumber: string;
  readonly topicTitle: string;
  readonly topicSubtitle?: string;
  readonly tone?: "accent" | "alert";
};

export const TopicDivider: React.FC<Props> = ({
  topicNumber,
  topicTitle,
  topicSubtitle,
  tone = "accent",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: SPRING_CONFIG,
  });

  const exit = spring({
    frame: Math.max(0, frame - Math.max(1, durationInFrames - 8)),
    fps,
    config: SPRING_CONFIG,
  });

  const activeColor = tone === "alert" ? COLORS.alert : COLORS.accent;
  const glowColor =
    tone === "alert" ? COLORS.alertGlow : COLORS.accentGlow;

  const scale =
    interpolate(enter, [0, 1], [0.82, 1]) * interpolate(exit, [0, 1], [1, 1.06]);
  const opacity =
    interpolate(frame, [0, 5], [0, 1], { extrapolateRight: "clamp" }) *
    interpolate(exit, [0, 1], [1, 0]);
  const lineWidth = interpolate(enter, [0, 1], [0, 420]);

  return (
    <AbsoluteFill style={{ opacity }}>
      <CyberGridBackground tone={tone} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 72px",
          scale: `${scale}`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 15, 14, 0.9)",
            border: `2px solid ${activeColor}`,
            boxShadow: `0 0 28px ${glowColor}`,
            fontFamily: FONTS.body,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: activeColor,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: activeColor,
              boxShadow: `0 0 12px ${activeColor}`,
            }}
          />
          {topicNumber}
        </div>

        <div
          style={{
            fontFamily: FONTS.heading,
            fontSize: 80,
            fontWeight: 900,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            textAlign: "center",
            textTransform: "uppercase",
            color: COLORS.text,
            textShadow: `0 0 36px ${glowColor}, 0 10px 30px rgba(0, 0, 0, 0.85)`,
          }}
        >
          {topicTitle}
        </div>

        <div
          style={{
            marginTop: 28,
            height: 6,
            width: lineWidth,
            borderRadius: 999,
            backgroundColor: activeColor,
            boxShadow: `0 0 24px ${glowColor}`,
          }}
        />

        {topicSubtitle ? (
          <div
            style={{
              marginTop: 26,
              fontFamily: FONTS.body,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.35,
              textAlign: "center",
              color: COLORS.muted,
              maxWidth: 820,
            }}
          >
            {topicSubtitle}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
