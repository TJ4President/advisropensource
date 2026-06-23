import { useState, useEffect, useRef, useCallback } from "react";
import { Diamond, Type, AudioLines } from "lucide-react";
import { directors, EXAMPLE_IDEAS } from "@/data/directors";
import VoiceAgent from "@/components/VoiceAgent";

const PLACEHOLDERS = [
  "Describe the idea, the problem it solves, and who pays for it...",
  "What is the business model? Who is the customer? What makes this defensible?",
  "Be messy. The board can handle rough ideas. That is what they are here for.",
];

interface InputPhaseProps {
  initialIdea: string;
  onSubmit: (idea: string) => void;
  remaining: number;
  maxFree: number;
}

type InputMode = "choose" | "text" | "voice";

const InputPhase = ({ initialIdea, onSubmit, remaining, maxFree }: InputPhaseProps) => {
  const [idea, setIdea] = useState(initialIdea);
  const [mode, setMode] = useState<InputMode>(initialIdea ? "text" : "choose");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const rotatePlaceholder = useCallback(() => {
    setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
  }, []);

  const injectExample = (key: string) => {
    setIdea(EXAMPLE_IDEAS[key]);
    textareaRef.current?.focus();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-2xl flex flex-col items-center gap-8">
        {/* Top label */}
        <span className="font-pixel text-[9px] tracking-[0.3em] text-muted-foreground/60 uppercase">
          [ PRIVATE SESSION ]
        </span>

        {/* Heading */}
        <div className="text-center">
          <h1 className="font-pixel text-xl md:text-3xl lg:text-4xl leading-tight tracking-wider">
            <span className="text-foreground block">Too many ideas.</span>
            <span className="block mt-2" style={{ color: "#c9a84c" }}>
              Not enough clarity.
            </span>
          </h1>
          <p
            className="mt-6 text-muted-foreground text-sm md:text-base max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            Run any idea, rough or refined, through 5 legendary investor lenses.
            Find the flaws before a real VC does.
          </p>
        </div>

        {/* Benefit chips */}
        <div className="flex flex-wrap justify-center gap-3">
          {["Validate fast", "Find the fatal flaw", "Walk in ready"].map((label) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-border bg-muted/50 text-xs text-muted-foreground tracking-wide uppercase"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
            >
              <Diamond className="w-3 h-3 text-accent" />
              {label}
            </div>
          ))}
        </div>

        {/* Director avatars */}
        <div className="flex justify-center gap-3 md:gap-5">
          {directors.map((d) => (
            <div key={d.id} className="group relative flex flex-col items-center gap-2">
              <div
                className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 ${d.borderColor} bg-muted transition-all duration-300 group-hover:-translate-y-[5px]`}
              >
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
              </div>
              <span className={`font-pixel text-[7px] ${d.color} tracking-wider uppercase`}>
                {d.name.split(" ")[0]}
              </span>
              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                <span
                  className="text-[10px] px-2 py-0.5 rounded bg-card border border-border text-muted-foreground"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
                >
                  {d.lens}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full flex items-center gap-4 mt-4">
          <div className="flex-1 h-px bg-border" />
          <span className="font-pixel text-[7px] text-muted-foreground/50 tracking-[0.2em] uppercase">
            {mode === "choose" ? "CHOOSE YOUR INPUT" : mode === "text" ? "TYPE YOUR PITCH" : "SPEAK YOUR PITCH"}
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Mode selector */}
        {mode === "choose" && (
          <div className="w-full flex gap-4">
            <button
              onClick={() => setMode("text")}
              className="flex-1 group flex flex-col items-center gap-4 p-6 rounded-xl border-2 border-border bg-muted/30 hover:border-accent/60 hover:bg-muted/60 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full border-2 border-border bg-muted/50 flex items-center justify-center group-hover:border-accent/60 transition-colors">
                <Type className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <div className="text-center">
                <span className="font-pixel text-[10px] tracking-[0.15em] uppercase text-foreground block">
                  TYPE IT
                </span>
                <span
                  className="text-[11px] text-muted-foreground/60 mt-1 block"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
                >
                  Write your pitch in the text area
                </span>
              </div>
            </button>

            <button
              onClick={() => setMode("voice")}
              className="flex-1 group flex flex-col items-center gap-4 p-6 rounded-xl border-2 border-border bg-muted/30 hover:border-accent/60 hover:bg-muted/60 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full border-2 border-border bg-muted/50 flex items-center justify-center group-hover:border-accent/60 transition-colors">
                <AudioLines className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <div className="text-center">
                <span className="font-pixel text-[10px] tracking-[0.15em] uppercase text-foreground block">
                  SPEAK IT
                </span>
                <span
                  className="text-[11px] text-muted-foreground/60 mt-1 block"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
                >
                  Pitch out loud with your mic
                </span>
              </div>
            </button>
          </div>
        )}

        {/* TEXT MODE */}
        {mode === "text" && (
          <>
            <div className="w-full relative">
              <textarea
                ref={textareaRef}
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                onFocus={rotatePlaceholder}
                placeholder={PLACEHOLDERS[placeholderIndex]}
                className="w-full min-h-[180px] bg-muted/40 border-2 border-border rounded-xl p-5 text-base text-foreground placeholder:text-muted-foreground/40 resize-none focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition-all"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500, fontSize: "17px" }}
                maxLength={2000}
              />
              <span className="absolute bottom-3 right-4 text-[10px] text-muted-foreground/40 font-pixel">
                {idea.length}/2000
              </span>
            </div>

            {/* Example chips */}
            <div className="flex flex-wrap justify-center gap-3">
              {Object.keys(EXAMPLE_IDEAS).map((key) => (
                <button
                  key={key}
                  onClick={() => injectExample(key)}
                  className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
                >
                  + Try: {key}
                </button>
              ))}
            </div>

            {/* Submit */}
            <div className="w-full flex items-center gap-3">
              <button
                onClick={() => setMode("choose")}
                className="px-5 py-3.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-all font-pixel text-[8px] tracking-wider uppercase"
              >
                &larr; BACK
              </button>
              <button
                onClick={() => idea.trim() && onSubmit(idea.trim())}
                disabled={!idea.trim()}
                className="flex-1 py-3.5 rounded-xl font-pixel text-[10px] tracking-[0.15em] uppercase text-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                style={{
                  background: idea.trim() ? "linear-gradient(135deg, #c9a84c, #e6c465)" : undefined,
                  color: idea.trim() ? "hsl(220, 20%, 6%)" : undefined,
                  backgroundColor: idea.trim() ? undefined : "hsl(220, 15%, 15%)",
                }}
              >
                RUN IT THROUGH THE BOARD &rarr;
              </button>
            </div>
          </>
        )}

        {/* VOICE MODE */}
        {mode === "voice" && (
          <VoiceAgent
            currentText={idea}
            onTranscriptUpdate={(text) => setIdea(text)}
            onBack={() => setMode("choose")}
            onSubmit={(text) => {
              setIdea(text);
              onSubmit(text);
            }}
          />
        )}

        {/* Helper text */}
        <p className="text-[11px] text-muted-foreground/40 text-center" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
          Takes ~15 seconds &middot; {remaining} free session{remaining !== 1 ? "s" : ""} remaining
        </p>
      </div>
    </div>
  );
};

export default InputPhase;
