import { Lock, ArrowLeft } from "lucide-react";
import { directors } from "@/data/directors";

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
}

const PaywallModal = ({ open, onClose }: PaywallModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      onClick={onClose}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-md rounded-2xl border border-border bg-card p-8 flex flex-col items-center gap-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Director avatars row */}
        <div className="flex items-center justify-center gap-3">
          {directors.map((d) => (
            <div
              key={d.id}
              className={`w-12 h-12 rounded-lg overflow-hidden border-2 ${d.borderColor} bg-muted`}
            >
              <img
                src={d.image}
                alt={d.name}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Lock */}
        <div className="text-3xl">🔒</div>

        {/* Heading */}
        <h2
          className="font-pixel text-sm md:text-base text-foreground tracking-[0.2em] uppercase"
        >
          THE BOARD AWAITS.
        </h2>

        {/* Body copy */}
        <p
          className="text-sm leading-relaxed text-muted-foreground max-w-xs"
          style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
        >
          You have used all 3 free pitches. The directors are still here, still
          listening. Unlock the full board to pitch without limits and get
          unfiltered feedback on every idea you bring.
        </p>

        {/* Gold CTA */}
        <a
          href="#"
          className="w-full py-3.5 rounded-xl bg-accent text-accent-foreground font-pixel text-[10px] tracking-[0.15em] uppercase text-center block hover:brightness-110 transition-all"
        >
          UNLOCK UNLIMITED &mdash; $9 / MO
        </a>

        {/* Ghost dismiss */}
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
          style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="text-xs tracking-[0.1em] uppercase">Not now</span>
        </button>
      </div>
    </div>
  );
};

export default PaywallModal;
