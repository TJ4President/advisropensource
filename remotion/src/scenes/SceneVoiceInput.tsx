import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont as loadPixel } from "@remotion/google-fonts/PressStart2P";
import { loadFont as loadRaj } from "@remotion/google-fonts/Rajdhani";
import { loadFont as loadBody } from "@remotion/google-fonts/SpaceGrotesk";

const { fontFamily: pixelFont } = loadPixel("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: rajFont } = loadRaj("normal", { weights: ["500", "600"], subsets: ["latin"] });
const { fontFamily: bodyFont } = loadBody("normal", { weights: ["400", "700"], subsets: ["latin"] });

export const SceneVoiceInput = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mode selector appears first
  const selectorOp = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const selectorScale = interpolate(spring({ frame, fps, config: { damping: 18 } }), [0, 1], [0.85, 1]);

  // Voice mode activates
  const voiceActive = frame > 50;
  const micScale = voiceActive
    ? interpolate(spring({ frame: frame - 50, fps, config: { damping: 10, stiffness: 80 } }), [0, 1], [0, 1])
    : 0;

  // Pulse rings
  const ring1Scale = voiceActive ? interpolate((frame - 50) % 40, [0, 40], [1, 2.2]) : 1;
  const ring1Op = voiceActive ? interpolate((frame - 50) % 40, [0, 40], [0.6, 0]) : 0;
  const ring2Scale = voiceActive ? interpolate((frame - 60) % 40, [0, 40], [1, 2.2]) : 1;
  const ring2Op = voiceActive && frame > 60 ? interpolate((frame - 60) % 40, [0, 40], [0.6, 0]) : 0;

  // Waveform bars
  const waveformOp = interpolate(frame, [55, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Transcription text typing
  const transcriptDelay = 80;
  const fullText = "An AI platform that trains SDRs using roleplay simulations...";
  const charsVisible = voiceActive ? Math.min(Math.floor((frame - transcriptDelay) * 0.8), fullText.length) : 0;
  const displayText = charsVisible > 0 ? fullText.slice(0, charsVisible) : "";
  const transcriptOp = interpolate(frame, [transcriptDelay, transcriptDelay + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Label
  const labelOp = interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117", justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,14,0.85) 100%)" }} />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44, zIndex: 3 }}>
        {/* Section label */}
        <div
          style={{
            fontFamily: pixelFont,
            fontSize: 14,
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.3em",
            opacity: labelOp,
          }}
        >
          [ CHOOSE YOUR INPUT ]
        </div>

        {/* Mode selector pills */}
        <div
          style={{
            display: "flex",
            gap: 24,
            opacity: selectorOp,
            transform: `scale(${selectorScale})`,
          }}
        >
          {/* Text mode pill */}
          <div
            style={{
              fontFamily: pixelFont,
              fontSize: 14,
              color: voiceActive ? "rgba(255,255,255,0.25)" : "#00ff87",
              border: `2px solid ${voiceActive ? "rgba(255,255,255,0.1)" : "rgba(0,255,135,0.4)"}`,
              borderRadius: 12,
              padding: "18px 44px",
              background: voiceActive ? "transparent" : "rgba(0,255,135,0.05)",
              letterSpacing: "0.15em",
              transition: "none",
            }}
          >
            TYPE IT
          </div>
          {/* Voice mode pill */}
          <div
            style={{
              fontFamily: pixelFont,
              fontSize: 14,
              color: voiceActive ? "#c9a84c" : "rgba(255,255,255,0.25)",
              border: `2px solid ${voiceActive ? "rgba(201,168,76,0.5)" : "rgba(255,255,255,0.1)"}`,
              borderRadius: 12,
              padding: "18px 44px",
              background: voiceActive ? "rgba(201,168,76,0.08)" : "transparent",
              letterSpacing: "0.15em",
              boxShadow: voiceActive ? "0 0 25px rgba(201,168,76,0.2)" : "none",
            }}
          >
            SPEAK IT
          </div>
        </div>

        {/* Mic button with pulse rings */}
        <div style={{ position: "relative", width: 160, height: 160, opacity: micScale }}>
          {/* Pulse rings */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(201,168,76,0.3)",
              transform: `scale(${ring1Scale})`,
              opacity: ring1Op,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(201,168,76,0.2)",
              transform: `scale(${ring2Scale})`,
              opacity: ring2Op,
            }}
          />
          {/* Mic circle */}
          <div
            style={{
              position: "absolute",
              inset: 20,
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))",
              border: "2px solid rgba(201,168,76,0.5)",
              boxShadow: "0 0 40px rgba(201,168,76,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Mic icon (simplified) */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div
                style={{
                  width: 20,
                  height: 36,
                  borderRadius: 10,
                  background: "#c9a84c",
                  boxShadow: "0 0 15px rgba(201,168,76,0.5)",
                }}
              />
              <div
                style={{
                  width: 32,
                  height: 16,
                  borderRadius: "0 0 16px 16px",
                  border: "2px solid #c9a84c",
                  borderTop: "none",
                }}
              />
              <div style={{ width: 2, height: 8, background: "#c9a84c" }} />
              <div style={{ width: 16, height: 2, background: "#c9a84c", borderRadius: 1 }} />
            </div>
          </div>
        </div>

        {/* Waveform visualization */}
        <div style={{ display: "flex", gap: 4, alignItems: "center", height: 48, opacity: waveformOp }}>
          {Array.from({ length: 32 }).map((_, i) => {
            const barHeight = voiceActive
              ? 8 + Math.abs(Math.sin((frame - 50) * 0.15 + i * 0.7)) * 36
              : 8;
            return (
              <div
                key={i}
                style={{
                  width: 4,
                  height: barHeight,
                  borderRadius: 2,
                  background: `linear-gradient(180deg, #c9a84c, rgba(201,168,76,0.3))`,
                }}
              />
            );
          })}
        </div>

        {/* Transcription box */}
        {charsVisible > 0 && (
          <div
            style={{
              maxWidth: 800,
              padding: "20px 32px",
              borderRadius: 12,
              border: "1px solid rgba(201,168,76,0.2)",
              background: "rgba(201,168,76,0.04)",
              opacity: transcriptOp,
            }}
          >
            <p
              style={{
                fontFamily: rajFont,
                fontSize: 24,
                fontWeight: 500,
                color: "rgba(255,255,255,0.7)",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {displayText}
              <span style={{ opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0, color: "#c9a84c" }}>|</span>
            </p>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
