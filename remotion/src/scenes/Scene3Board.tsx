import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadRaj } from "@remotion/google-fonts/Rajdhani";

const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: rajFont } = loadRaj("normal", { weights: ["500", "600"], subsets: ["latin"] });

const directors = [
  { name: "VICTOR KANE", title: "THE STRATEGIST", color: "#00ff87", glow: "rgba(0,255,135,0.3)" },
  { name: "DIANA CROSS", title: "THE SKEPTIC", color: "#ff4d4d", glow: "rgba(255,77,77,0.3)" },
  { name: "ZEPH NOVA", title: "THE INNOVATOR", color: "#9966ff", glow: "rgba(153,102,255,0.3)" },
  { name: "MARCUS LEDGER", title: "THE NUMBERS GURU", color: "#00e5ff", glow: "rgba(0,229,255,0.3)" },
  { name: "SUNNY PARK", title: "THE CUSTOMER ADVOCATE", color: "#c9a84c", glow: "rgba(201,168,76,0.3)" },
];

export const Scene3Board = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleOp = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const titleScale = interpolate(spring({ frame, fps, config: { damping: 15, stiffness: 100 } }), [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,14,0.85) 100%)",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 60, zIndex: 3 }}>
        {/* Title */}
        <div
          style={{
            fontFamily: pixelFont,
            fontSize: 28,
            color: "#00ff87",
            letterSpacing: "0.2em",
            textShadow: "0 0 30px rgba(0,255,135,0.5), 0 0 60px rgba(0,255,135,0.2)",
            opacity: titleOp,
            transform: `scale(${titleScale})`,
          }}
        >
          THE SHADOW ADVISORY BOARD
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: rajFont,
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(255,255,255,0.4)",
            opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            letterSpacing: "0.15em",
          }}
        >
          5 AI DIRECTORS. 5 WORLDVIEWS. ONE VERDICT.
        </div>

        {/* Director cards row */}
        <div style={{ display: "flex", gap: 32 }}>
          {directors.map((d, i) => {
            const delay = 30 + i * 12;
            const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 100 } });
            const scale = interpolate(s, [0, 1], [0.5, 1]);
            const op = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

            // Floating
            const floatY = Math.sin((frame - delay) * 0.06 + i) * 6;

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  opacity: op,
                  transform: `scale(${scale}) translateY(${floatY}px)`,
                }}
              >
                {/* Avatar placeholder */}
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: 16,
                    border: `3px solid ${d.color}`,
                    background: `linear-gradient(135deg, rgba(13,17,23,0.9), ${d.glow})`,
                    boxShadow: `0 0 25px ${d.glow}, 0 0 50px ${d.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 8,
                      background: `linear-gradient(135deg, ${d.color}33, ${d.color}11)`,
                      border: `1px solid ${d.color}44`,
                    }}
                  />
                </div>

                <div
                  style={{
                    fontFamily: pixelFont,
                    fontSize: 8,
                    color: d.color,
                    letterSpacing: "0.15em",
                    textAlign: "center",
                  }}
                >
                  {d.title}
                </div>
                <div
                  style={{
                    fontFamily: rajFont,
                    fontSize: 14,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.4)",
                    textAlign: "center",
                  }}
                >
                  {d.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
