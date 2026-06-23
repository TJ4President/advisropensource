import type { Director } from "@/data/directors";

interface DirectorCardProps {
  director: Director;
  feedback: string;
  index: number;
}

const DirectorCard = ({ director, feedback, index }: DirectorCardProps) => {
  return (
    <div
      className="flex items-start gap-4 w-full"
      style={{
        animationDelay: `${index * 200}ms`,
        animation: "fadeInUp 0.6s ease-out forwards",
        opacity: 0,
      }}
    >
      {/* Director Avatar */}
      <div className="flex-shrink-0 flex flex-col items-center gap-2">
        <div
          className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 ${director.borderColor} bg-muted`}
          style={{
            animation: `float 3s ease-in-out infinite`,
            animationDelay: `${index * 0.4}s`,
          }}
        >
          <img
            src={director.image}
            alt={director.name}
            className="w-full h-full object-cover"
            loading="lazy"
            width={80}
            height={80}
          />
        </div>
        <div className="text-center">
          <p className={`font-pixel text-[8px] ${director.color}`}>{director.title}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">{director.name}</p>
        </div>
      </div>

      {/* Speech Bubble */}
      <div
        className={`flex-1 relative rounded-2xl p-4 md:p-5 bg-card border-2 ${director.bubbleBorder} ${director.glowClass}`}
      >
        {/* Arrow */}
        <div
          className={`absolute left-[-10px] top-6 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[10px]`}
          style={{
            borderRightColor: `hsl(var(--border))`,
          }}
        />
        <p className="text-sm md:text-base leading-relaxed text-foreground/90">{feedback}</p>
      </div>
    </div>
  );
};

export default DirectorCard;
