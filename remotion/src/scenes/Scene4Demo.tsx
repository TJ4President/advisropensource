import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadRaj } from "@remotion/google-fonts/Rajdhani";

const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: rajFont } = loadRaj("normal", { weights: ["500", "600"], subsets: ["latin"] });

const feedbackSnippets = [
  { director: "THE STRATEGIST", color: "#00ff87", text: "The positioning needs work. You are competing on features when you should be competing on workflow lock-in." },
  { director: "THE SKEPTIC", color: "#ff4d4d", text: "The fatal flaw here is distribution. You have described a product, not a business." },
  { director: "THE NUMBERS GURU", color: "#00e5ff", text: "Your implied CAC at scale suggests 14-month payback periods. The unit economics are tight." },
];

export const Scene4Demo = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "DELIBERATING_" blink
  const headerOp = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const blink = Math.floor(frame / 15) % 2 === 0 ? 1 : 0.3;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,14,0.85) 100%)",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 50, maxWidth: 1200, padding: "0 80px", zIndex: 3 }}>
        {/* Header */}
        <div
          style={{
            fontFamily: pixelFont,
            fontSize: 20,
            color: "#c9a84c",
            letterSpacing: "0.2em",
            opacity: headerOp * blink,
          }}
        >
          DELIBERATING_
        </div>

        {/* Feedback cards stagger in */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
          {feedbackSnippets.map((fb, i) => {
            const delay = 30 + i * 35;
            const s = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 100 } });
            const x = interpolate(s, [0, 1], [100, 0]);
            const op = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 20,
                  opacity: op,
                  transform: `translateX(${x}px)`,
                }}
              >
                {/* Color bar */}
                <div
                  style={{
                    width: 4,
                    borderRadius: 4,
                    background: fb.color,
                    boxShadow: `0 0 15px ${fb.color}66`,
                    flexShrink: 0,
                    alignSelf: "stretch",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: pixelFont,
                      fontSize: 10,
                      color: fb.color,
                      letterSpacing: "0.15em",
                      marginBottom: 12,
                    }}
                  >
                    {fb.director}
                  </div>
                  <p
                    style={{
                      fontFamily: rajFont,
                      fontSize: 28,
                      fontWeight: 500,
                      color: "rgba(255,255,255,0.8)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {fb.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
