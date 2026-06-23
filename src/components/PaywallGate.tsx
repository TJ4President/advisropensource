import { Lock, Zap } from "lucide-react";
import { directors } from "@/data/directors";

const PaywallGate = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] px-4">
      {/* Blurred directors behind */}
      <div className="absolute inset-0 flex items-center justify-center gap-6 flex-wrap opacity-20 blur-sm pointer-events-none">
        {directors.map((d) => (
          <div key={d.id} className={`w-24 h-24 rounded-xl overflow-hidden border-2 ${d.borderColor} bg-muted`}>
            <img src={d.image} alt={d.name} className="w-full h-full object-cover grayscale" />
          </div>
        ))}
      </div>

      {/* Lock overlay */}
      <div className="relative z-10 flex flex-col items-center gap-8 p-10 rounded-2xl border border-secondary/30 bg-card/80 backdrop-blur-md max-w-lg text-center">
        <div className="w-20 h-20 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center glow-box-secondary">
          <Lock className="w-10 h-10 text-secondary" />
        </div>

        <div>
          <h2 className="font-pixel text-base md:text-lg text-secondary glow-secondary tracking-wider glitch">
            ACCESS LOCKED
          </h2>
          <p className="mt-4 text-muted-foreground text-sm leading-relaxed max-w-sm">
            You've used all 3 free advisory sessions. The board awaits your return — unlock unlimited access to all five directors.
          </p>
        </div>

        <button className="group relative px-8 py-4 rounded-xl font-pixel text-xs text-secondary-foreground overflow-hidden transition-all hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-secondary bg-[length:200%_100%] animate-[shimmerRotate_3s_linear_infinite]" />
          <span className="relative flex items-center gap-2">
            <Zap className="w-4 h-4" />
            UPGRADE NOW
          </span>
        </button>

        <p className="text-xs text-muted-foreground">Starting at $9.99/month · Cancel anytime</p>
      </div>
    </div>
  );
};

export default PaywallGate;
