import React from "react";
import { AbsoluteFill } from "remotion";

/** Panggung latar: viewBox SVG asli (1920x1080, atau 1080x1920 untuk portrait) mengisi penuh kanvas. */
export const FullStage: React.FC<{ background: string; portrait?: boolean; children: React.ReactNode }> = ({
  background,
  portrait,
  children,
}) => (
  <AbsoluteFill style={{ background: background === "transparent" ? undefined : background }}>
    <svg viewBox={portrait ? "0 0 1080 1920" : "0 0 1920 1080"} width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);
