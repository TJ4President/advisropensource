import { directors } from "@/data/directors";

export type DirectorStatus = "idle" | "processing" | "done";

interface LoadingPhaseProps {
  idea: string;
  statuses: DirectorStatus[];
}

const LoadingPhase = ({ idea, statuses }: LoadingPhaseProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl flex flex-col items-center gap-10">
        {/* Idea quote */}
        <div className="w-full text-center">
          <p
            className="text-sm text-muted-foreground/50 italic max-w-md mx-auto leading-relaxed px-4"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            "{idea.length > 150 ? idea.slice(0, 150) + "..." : idea}"
          </p>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h2 className="font-pixel text-sm md:text-base tracking-[0.2em] text-accent animate-pulse">
            DELIBERATING_
          </h2>
          <p
            className="mt-3 text-xs text-muted-foreground/50"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            The board is reading your idea from 5 different worldviews
          </p>
        </div>

        {/* Director rows */}
        <div className="w-full space-y-3">
          {directors.map((d, i) => {
            const status = statuses[i] || "idle";
            return (
              <div
                key={d.id}
                className={`flex items-center gap-4 px-5 py-4 rounded-xl border transition-all duration-500 ${
                  status === "idle"
                    ? "opacity-20 border-border bg-transparent"
                    : status === "processing"
                    ? "opacity-100 border-accent/30 bg-accent/5"
                    : "opacity-100 border-primary/30 bg-primary/5"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg overflow-hidden border-2 ${d.borderColor} bg-muted flex-shrink-0`}>
                  <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <span className={`font-pixel text-[8px] ${d.color} tracking-wider`}>
                    {d.name}
                  </span>
                </div>
                <div className="flex-shrink-0">
                  {status === "processing" && (
                    <span className="font-pixel text-[9px] text-accent animate-pulse tracking-wider">
                      ...
                    </span>
                  )}
                  {status === "done" && (
                    <span className="text-primary text-sm">&#10003;</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LoadingPhase;
