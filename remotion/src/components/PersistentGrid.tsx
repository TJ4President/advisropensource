import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const PersistentGrid = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.5) % 60;

  return (
    <AbsoluteFill
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,255,135,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,135,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        backgroundPosition: `${offset}px ${offset}px`,
        zIndex: 0,
      }}
    />
  );
};
