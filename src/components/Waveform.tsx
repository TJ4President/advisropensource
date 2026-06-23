const Waveform = ({ active }: { active: boolean }) => {
  if (!active) return null;

  return (
    <div className="flex items-center gap-1 h-8">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="w-1 bg-primary rounded-full waveform-bar"
          style={{
            height: '100%',
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.8 + Math.random() * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Waveform;
