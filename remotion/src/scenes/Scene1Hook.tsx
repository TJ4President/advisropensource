import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";

const { fontFamily: bodyFont } = loadFont("normal", { weights: ["300", "700"], subsets: ["latin"] });
const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });

export const Scene1Hook = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Y = interpolate(spring({ frame, fps, config: { damping: 20, stiffness: 120 } }), [0, 1], [80, 0]);
  const line1Op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  const line2Y = interpolate(spring({ frame: frame - 15, fps, config: { damping: 20, stiffness: 120 } }), [0, 1], [80, 0]);
  const line2Op = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: "clamp" });

  const tagOp = interpolate(frame, [50, 70], [0, 1], { extrapolateRight: "clamp" });
  const tagY = interpolate(frame, [50, 70], [20, 0], { extrapolateRight: "clamp" });

  // Subtle vignette pulse
  const vignetteOp = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.6, 0.8]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      {/* Vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at center, transparent 40%, rgba(5,8,14,${vignetteOp}) 100%)`,
        }}
      />

      {/* Scanlines */}
      <AbsoluteFill
        style={{
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,135,0.015) 2px, rgba(0,255,135,0.015) 4px)",
          zIndex: 2,
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 3 }}>
        {/* Private session tag */}
        <div
          style={{
            fontFamily: pixelFont,
            fontSize: 14,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.3em",
            marginBottom: 40,
            opacity: tagOp,
            transform: `translateY(${tagY}px)`,
          }}
        >
          [ PRIVATE SESSION ]
        </div>

        {/* Line 1 */}
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 96,
            fontWeight: 700,
            color: "#ffffff",
            transform: `translateY(${line1Y}px)`,
            opacity: line1Op,
            lineHeight: 1.1,
          }}
        >
          Too many ideas.
        </div>

        {/* Line 2 */}
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 96,
            fontWeight: 700,
            color: "#c9a84c",
            transform: `translateY(${line2Y}px)`,
            opacity: line2Op,
            lineHeight: 1.1,
            marginTop: 8,
          }}
        >
          Not enough clarity.
        </div>
      </div>
    </AbsoluteFill>
  );
};
