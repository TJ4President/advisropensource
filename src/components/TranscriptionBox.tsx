const TranscriptionBox = ({ text, isListening }: { text: string; isListening: boolean }) => {
  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl border border-border bg-card/60 backdrop-blur-sm p-4 md:p-5 min-h-[80px]">
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-2 h-2 rounded-full ${isListening ? 'bg-primary animate-pulse' : 'bg-muted-foreground/40'}`} />
        <span className="font-pixel text-[8px] text-muted-foreground uppercase tracking-wider">
          {isListening ? 'Transcribing...' : 'Transcript'}
        </span>
      </div>
      {text ? (
        <p className="text-sm text-foreground/80 leading-relaxed">{text}</p>
      ) : (
        <p className="text-sm text-muted-foreground/50 italic">
          {isListening ? 'Listening for your pitch...' : 'Start a session to begin'}
        </p>
      )}
    </div>
  );
};

export default TranscriptionBox;
