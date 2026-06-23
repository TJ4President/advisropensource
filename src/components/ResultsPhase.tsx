import { Link } from "react-router-dom";
import { directors } from "@/data/directors";
import { Check } from "lucide-react";
interface ResultsPhaseProps {
  idea: string;
  responses: string[];
  synthesis?: string;
  sessionNumber: number;
  maxFree: number;
  onRunAgain: (prefill: string) => void;
  onStartFresh: () => void;
  saved?: boolean;
  isAuthenticated?: boolean;
}

const ResultsPhase = ({
  idea,
  responses,
  synthesis,
  sessionNumber,
  maxFree,
  onRunAgain,
  onStartFresh,
  saved,
  isAuthenticated,
}: ResultsPhaseProps) => {
  const truncatedIdea = idea.length > 100 ? idea.slice(0, 100) + "..." : idea;

  return (
    <div className="min-h-screen px-4 py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-10">
        {/* Top section */}
        <div className="text-center space-y-3">
          <span
            className="text-[10px] text-muted-foreground/40 tracking-[0.2em] uppercase"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
          >
            YOU PITCHED
          </span>
          <p
            className="text-sm text-muted-foreground/60 italic max-w-md mx-auto"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            "{truncatedIdea}"
          </p>
          <h2 className="font-pixel text-sm md:text-lg text-foreground tracking-[0.15em] mt-4">
            THE BOARD HAS SPOKEN
          </h2>
          <p
            className="text-xs text-muted-foreground/50"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            Use this to refine your idea before pitching to a real VC.
          </p>
        </div>

        {/* Director cards */}
        <div className="space-y-6">
          {directors.map((d, i) => (
            <div
              key={d.id}
              className="flex items-start gap-4"
              style={{
                animation: "fadeInUp 0.5s ease-out forwards",
                animationDelay: `${i * 60}ms`,
                opacity: 0,
              }}
            >
              {/* Left column */}
              <div className="flex-shrink-0 flex flex-col items-center gap-1.5 w-20 pt-1">
                <span className="font-pixel text-[9px] text-muted-foreground/30">
                  0{i + 1}
                </span>
                <div
                  className={`w-[72px] h-[72px] rounded-xl overflow-hidden border-2 ${d.borderColor} bg-muted`}
                >
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className={`font-pixel text-[7px] ${d.color} tracking-wider`}>
                  {d.name.split(" ")[0]}
                </span>
                <span
                  className="text-[9px] text-muted-foreground/40 uppercase tracking-wider"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
                >
                  {d.title}
                </span>
              </div>

              {/* Speech bubble */}
              <div className={`flex-1 relative rounded-2xl p-5 bg-card border ${d.bubbleBorder}`}>
                <div
                  className="absolute left-[-10px] top-8 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px]"
                  style={{ borderRightColor: "hsl(var(--border))" }}
                />
                <p
                  className="text-foreground/90 leading-relaxed"
                  style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500, fontSize: "17px" }}
                >
                  {responses[i] || "No response received."}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Board Synthesis */}
        {synthesis && (
          <div className="rounded-xl border-2 border-primary/20 bg-primary/5 p-6 space-y-3">
            <h3 className="font-pixel text-[10px] tracking-[0.2em] text-primary uppercase">
              BOARD VERDICT
            </h3>
            <p
              className="text-foreground/90 leading-relaxed"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500, fontSize: "16px" }}
            >
              {synthesis}
            </p>
          </div>
        )}

        {/* What to do next */}
        <div className="rounded-xl border-2 border-accent/20 bg-accent/5 p-6 space-y-4">
          <h3 className="font-pixel text-[10px] tracking-[0.2em] text-accent uppercase">
            BEFORE YOUR NEXT REAL PITCH
          </h3>
          <div className="space-y-3">
            {[
              "Address the fatal flaw the Skeptical VC named first.",
              "Strengthen your moat answer before Buffett asks it in person.",
              "Run this again after you have talked to 10 customers.",
            ].map((tip, i) => (
              <p
                key={i}
                className="text-sm text-muted-foreground/70 flex items-start gap-2"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                <span className="text-accent mt-0.5">&rarr;</span>
                {tip}
              </p>
            ))}
          </div>
          <button
            onClick={() => onRunAgain(idea)}
            className="mt-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
          >
            <span className="tracking-[0.1em] uppercase">Run It Again With Changes &rarr;</span>
          </button>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <button
            onClick={onStartFresh}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
          >
            <span className="tracking-[0.1em] uppercase">&larr; Start Fresh</span>
          </button>
          <div className="flex items-center gap-4">
            {isAuthenticated && saved && (
              <span className="flex items-center gap-1 text-[10px] text-primary" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}>
                <Check className="w-3 h-3" /> Saved
              </span>
            )}
            {isAuthenticated && (
              <Link
                to="/dashboard"
                className="text-[10px] text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
              >
                View Past Sessions &rarr;
              </Link>
            )}
            {!isAuthenticated && (
              <Link
                to="/auth"
                className="text-[10px] text-accent/60 hover:text-accent transition-colors tracking-wider"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                Sign in to save sessions
              </Link>
            )}
          </div>
          <span
            className="text-[10px] text-muted-foreground/30 tracking-wider"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            Session {sessionNumber}/{maxFree}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ResultsPhase;
