import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Rajdhani";
import { loadFont as loadBody } from "@remotion/google-fonts/SpaceGrotesk";

const { fontFamily: rajFont } = loadFont("normal", { weights: ["500", "600"], subsets: ["latin"] });
const { fontFamily: bodyFont } = loadBody("normal", { weights: ["400", "700"], subsets: ["latin"] });

const lines = [
  "You pitch to friends. They say it sounds great.",
  "You pitch to investors. They ask questions you cannot answer.",
  "You pitch to yourself. You are not sure anymore.",
];

export const Scene2Problem = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,14,0.8) 100%)",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 36, maxWidth: 1100, padding: "0 80px", zIndex: 3 }}>
        {lines.map((line, i) => {
          const delay = i * 30;
          const op = interpolate(frame, [delay, delay + 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const x = interpolate(
            spring({ frame: frame - delay, fps, config: { damping: 25, stiffness: 100 } }),
            [0, 1],
            [-60, 0]
          );

          // Red line on left
          const lineOp = interpolate(frame, [delay + 10, delay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: op,
                transform: `translateX(${x}px)`,
              }}
            >
              <div
                style={{
                  width: 3,
                  height: 48,
                  background: `rgba(255,77,77,${lineOp * 0.6})`,
                  borderRadius: 2,
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontFamily: rajFont,
                  fontSize: 38,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {line}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
