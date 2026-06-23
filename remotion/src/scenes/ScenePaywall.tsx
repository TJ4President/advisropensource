import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadRaj } from "@remotion/google-fonts/Rajdhani";
import { loadFont as loadBody } from "@remotion/google-fonts/SpaceGrotesk";

const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: rajFont } = loadRaj("normal", { weights: ["500", "600"], subsets: ["latin"] });
const { fontFamily: bodyFont } = loadBody("normal", { weights: ["400", "700"], subsets: ["latin"] });

const directors = [
  { color: "#00ff87" },
  { color: "#ff4d4d" },
  { color: "#9966ff" },
  { color: "#00e5ff" },
  { color: "#c9a84c" },
];

export const ScenePaywall = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dark overlay fades in
  const overlayOp = interpolate(frame, [0, 20], [0, 0.7], { extrapolateRight: "clamp" });

  // Modal scales in
  const modalDelay = 10;
  const modalS = spring({ frame: frame - modalDelay, fps, config: { damping: 14, stiffness: 100 } });
  const modalScale = interpolate(modalS, [0, 1], [0.7, 1]);
  const modalOp = interpolate(frame, [modalDelay, modalDelay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Avatar row stagger
  const avatarsDelay = 30;

  // Lock emoji bounce
  const lockS = spring({ frame: frame - 45, fps, config: { damping: 8, stiffness: 120 } });
  const lockScale = interpolate(lockS, [0, 1], [0, 1]);
  const lockOp = interpolate(frame, [45, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Text reveals
  const headingOp = interpolate(frame, [55, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bodyOp = interpolate(frame, [65, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bodyY = interpolate(frame, [65, 80], [15, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // CTA button
  const ctaDelay = 85;
  const ctaS = spring({ frame: frame - ctaDelay, fps, config: { damping: 12 } });
  const ctaScale = interpolate(ctaS, [0, 1], [0.8, 1]);
  const ctaOp = interpolate(frame, [ctaDelay, ctaDelay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaGlow = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.3, 0.7]);

  // Ghost button
  const ghostOp = interpolate(frame, [100, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117" }}>
      {/* Simulated app background (blurred dark) */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, rgba(13,17,23,0.95), rgba(5,8,14,1))",
        }}
      />

      {/* Dark overlay */}
      <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${overlayOp})` }} />

      {/* Modal */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            width: 560,
            background: "linear-gradient(180deg, rgba(20,25,35,0.98), rgba(13,17,23,0.99))",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: 20,
            padding: "48px 48px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            opacity: modalOp,
            transform: `scale(${modalScale})`,
            boxShadow: "0 25px 80px rgba(0,0,0,0.6), 0 0 60px rgba(201,168,76,0.08)",
          }}
        >
          {/* Avatar row */}
          <div style={{ display: "flex", gap: 16 }}>
            {directors.map((d, i) => {
              const delay = avatarsDelay + i * 6;
              const s = spring({ frame: frame - delay, fps, config: { damping: 15 } });
              const scale = interpolate(s, [0, 1], [0, 1]);
              const op = interpolate(frame, [delay, delay + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

              return (
                <div
                  key={i}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    border: `2px solid ${d.color}`,
                    background: `linear-gradient(135deg, ${d.color}22, ${d.color}08)`,
                    boxShadow: `0 0 15px ${d.color}33`,
                    opacity: op,
                    transform: `scale(${scale})`,
                  }}
                />
              );
            })}
          </div>

          {/* Lock */}
          <div
            style={{
              fontSize: 36,
              opacity: lockOp,
              transform: `scale(${lockScale})`,
            }}
          >
            🔒
          </div>

          {/* Heading */}
          <div
            style={{
              fontFamily: pixelFont,
              fontSize: 18,
              color: "#ffffff",
              letterSpacing: "0.1em",
              opacity: headingOp,
              textAlign: "center",
            }}
          >
            THE BOARD AWAITS.
          </div>

          {/* Body */}
          <p
            style={{
              fontFamily: rajFont,
              fontSize: 20,
              fontWeight: 500,
              color: "rgba(255,255,255,0.5)",
              textAlign: "center",
              lineHeight: 1.7,
              maxWidth: 400,
              margin: 0,
              opacity: bodyOp,
              transform: `translateY(${bodyY}px)`,
            }}
          >
            You have used all 3 free sessions. Unlock unlimited access to the full advisory board.
          </p>

          {/* CTA button */}
          <div
            style={{
              opacity: ctaOp,
              transform: `scale(${ctaScale})`,
              marginTop: 8,
            }}
          >
            <div
              style={{
                fontFamily: pixelFont,
                fontSize: 11,
                color: "#0d1117",
                background: "linear-gradient(135deg, #c9a84c, #e6c767)",
                padding: "16px 40px",
                borderRadius: 10,
                letterSpacing: "0.12em",
                boxShadow: `0 0 30px rgba(201,168,76,${ctaGlow}), 0 0 60px rgba(201,168,76,${ctaGlow * 0.3})`,
              }}
            >
              UNLOCK UNLIMITED — $9 / MO
            </div>
          </div>

          {/* Ghost button */}
          <div
            style={{
              fontFamily: rajFont,
              fontSize: 16,
              fontWeight: 600,
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.1em",
              opacity: ghostOp,
            }}
          >
            ← NOT NOW
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
