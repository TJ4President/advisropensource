import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";

// 7 scenes: 150+140+160+180+170+160+150 = 1110, minus 6 transitions * 20 = 120 overlap = 990 frames
export const RemotionRoot = () => (
  <Composition
    id="main"
    component={MainVideo}
    durationInFrames={990}
    fps={30}
    width={1920}
    height={1080}
  />
);
