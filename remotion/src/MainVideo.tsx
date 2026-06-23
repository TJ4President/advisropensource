import { AbsoluteFill } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem } from "./scenes/Scene2Problem";
import { Scene3Board } from "./scenes/Scene3Board";
import { SceneVoiceInput } from "./scenes/SceneVoiceInput";
import { Scene4Demo } from "./scenes/Scene4Demo";
import { ScenePaywall } from "./scenes/ScenePaywall";
import { Scene5CTA } from "./scenes/Scene5CTA";
import { PersistentGrid } from "./components/PersistentGrid";

export const MainVideo = () => {
  const transitionDuration = 20;
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: transitionDuration });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1117" }}>
      <PersistentGrid />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={140}>
          <Scene2Problem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={160}>
          <Scene3Board />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={180}>
          <SceneVoiceInput />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={170}>
          <Scene4Demo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={160}>
          <ScenePaywall />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence durationInFrames={150}>
          <Scene5CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
