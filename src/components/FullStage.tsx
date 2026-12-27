import React from "react";
import { AbsoluteFill } from "remotion";

/** Panggung untuk latar landscape: viewBox SVG asli 1920x1080 mengisi penuh kanvas 16:9. */
export const FullStage: React.FC<{ background: string; children: React.ReactNode }> = ({ background, children }) => (
  <AbsoluteFill style={{ background: background === "transparent" ? undefined : background }}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);
