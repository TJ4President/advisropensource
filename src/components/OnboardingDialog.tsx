import { useState, useEffect } from "react";
import { Diamond, ArrowRight, Lightbulb, Target, RotateCcw } from "lucide-react";
import { directors } from "@/data/directors";

const STORAGE_KEY = "advisr-onboarding-seen";

const STEPS = [
  {
    icon: Lightbulb,
    label: "STEP 01",
    title: "Pitch your idea",
    body: "Type or speak any business idea. Rough drafts welcome. The messier the better. Your board handles raw material.",
  },
  {
    icon: Target,
    label: "STEP 02",
    title: "Get the verdict",
    body: "5 investor personas tear it apart from every angle: contrarian, long-game, value, tactical, and risk. Each one votes: Fund or Pass.",
  },
  {
    icon: RotateCcw,
    label: "STEP 03",
    title: "Iterate or kill it",
    body: "Good ideas get sharper. Bad ideas get recycled into something better. Run it again with changes until the board agrees.",
  },
];

const OnboardingDialog = () => {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setOpen(false);
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      handleClose();
    }
  };

  if (!open) return null;

  const current = STEPS[step];
  const Icon = current.icon;
  const isLast = step === STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-background/90 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl animate-in fade-in-0 zoom-in-95 duration-300">
        {/* Skip */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 font-pixel text-[7px] tracking-[0.2em] uppercase text-muted-foreground/50 hover:text-muted-foreground transition-colors"
        >
          SKIP
        </button>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                i <= step ? "bg-accent" : "bg-border"
              }`}
            />
          ))}
        </div>

        {/* Step label */}
        <span className="font-pixel text-[8px] tracking-[0.3em] uppercase text-accent">
          {current.label}
        </span>

        {/* Icon */}
        <div className="mt-4 mb-5 w-14 h-14 rounded-xl border border-accent/30 bg-accent/5 flex items-center justify-center">
          <Icon className="w-7 h-7 text-accent" />
        </div>

        {/* Title */}
        <h2
          className="font-pixel text-sm md:text-base tracking-wider uppercase text-foreground mb-3"
        >
          {current.title}
        </h2>

        {/* Body */}
        <p
          className="text-sm text-muted-foreground leading-relaxed mb-6"
          style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
        >
          {current.body}
        </p>

        {/* Board preview on step 2 */}
        {step === 1 && (
          <div className="flex justify-center gap-2 mb-6">
            {directors.map((d) => (
              <div key={d.id} className="flex flex-col items-center gap-1">
                <div
                  className={`w-10 h-10 rounded-lg overflow-hidden border ${d.borderColor} bg-muted`}
                >
                  <img
                    src={d.image}
                    alt={d.name}
                    className="w-full h-full object-cover opacity-60"
                    loading="lazy"
                  />
                </div>
                <span className={`font-pixel text-[5px] ${d.color} tracking-wider uppercase`}>
                  {d.name.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Goal reminder on step 3 */}
        {step === 2 && (
          <div className="flex items-start gap-3 mb-6 p-3 rounded-lg border border-accent/20 bg-accent/5">
            <Diamond className="w-4 h-4 text-accent mt-0.5 shrink-0" />
            <p
              className="text-xs text-accent/80 leading-relaxed"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
            >
              The goal: good ideas become better. Bad ideas get discarded or recycled into something worth building.
            </p>
          </div>
        )}

        {/* Action */}
        <button
          onClick={handleNext}
          className="w-full py-3 rounded-xl font-pixel text-[9px] tracking-[0.15em] uppercase flex items-center justify-center gap-2 transition-all"
          style={{
            background: "linear-gradient(135deg, #c9a84c, #e6c465)",
            color: "hsl(220, 20%, 6%)",
          }}
        >
          {isLast ? "START PITCHING" : "NEXT"}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default OnboardingDialog;
