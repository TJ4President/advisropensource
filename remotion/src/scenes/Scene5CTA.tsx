import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadRaj } from "@remotion/google-fonts/Rajdhani";

const { fontFamily: bodyFont } = loadFont("normal", { weights: ["400", "700"], subsets: ["latin"] });
const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: rajFont } = loadRaj("normal", { weights: ["600"], subsets: ["latin"] });

export const Scene5CTA = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleS = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
  const titleScale = interpolate(titleS, [0, 1], [0.7, 1]);
  const titleOp = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });

  const subOp = interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subY = interpolate(frame, [30, 50], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const ctaOp = interpolate(frame, [55, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaScale = interpolate(spring({ frame: frame - 55, fps, config: { damping: 10, stiffness: 100 } }), [0, 1], [0.8, 1]);

  // Gold glow pulse
  const glowIntensity = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.3, 0.7]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(5,8,14,0.9) 100%)",
        }}
      />

      {/* Central gold glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, rgba(201,168,76,${glowIntensity * 0.08}) 0%, transparent 50%)`,
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40, zIndex: 3 }}>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.2,
            opacity: titleOp,
            transform: `scale(${titleScale})`,
          }}
        >
          Pitch smarter.
          <br />
          <span style={{ color: "#c9a84c" }}>Before it counts.</span>
        </div>

        <div
          style={{
            fontFamily: rajFont,
            fontSize: 26,
            fontWeight: 600,
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.12em",
            opacity: subOp,
            transform: `translateY(${subY}px)`,
          }}
        >
          THE SHADOW ADVISORY BOARD
        </div>

        {/* CTA button */}
        <div
          style={{
            opacity: ctaOp,
            transform: `scale(${ctaScale})`,
          }}
        >
          <div
            style={{
              fontFamily: pixelFont,
              fontSize: 16,
              color: "#0d1117",
              background: "linear-gradient(135deg, #c9a84c, #e6c767)",
              padding: "20px 56px",
              borderRadius: 12,
              letterSpacing: "0.15em",
              boxShadow: `0 0 40px rgba(201,168,76,${glowIntensity}), 0 0 80px rgba(201,168,76,${glowIntensity * 0.4})`,
            }}
          >
            TRY IT FREE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
