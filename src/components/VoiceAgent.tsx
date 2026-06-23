import { useState, useCallback, useEffect } from "react";
import { useConversation } from "@elevenlabs/react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import Waveform from "@/components/Waveform";

const AGENT_ID = "agent_1601kjqws665fdgsmzptnj7jcvbk";

interface VoiceAgentProps {
  onTranscriptUpdate: (text: string) => void;
  onBack: () => void;
  onSubmit: (text: string) => void;
  currentText: string;
}

const VoiceAgent = ({ onTranscriptUpdate, onBack, onSubmit, currentText }: VoiceAgentProps) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcript, setTranscript] = useState(currentText);
  const [agentMessages, setAgentMessages] = useState<string[]>([]);

  const conversation = useConversation({
    onConnect: () => console.log("ElevenLabs agent connected"),
    onDisconnect: () => console.log("ElevenLabs agent disconnected"),
    onMessage: (message: any) => {
      if (message.type === "user_transcript") {
        const userText = message.user_transcription_event?.user_transcript || "";
        if (userText) {
          setTranscript((prev) => {
            const updated = prev ? `${prev} ${userText}` : userText;
            onTranscriptUpdate(updated);
            return updated;
          });
        }
      }
      if (message.type === "agent_response") {
        const agentText = message.agent_response_event?.agent_response || "";
        if (agentText) {
          setAgentMessages((prev) => [...prev, agentText]);
        }
      }
    },
    onError: (error: any) => console.error("ElevenLabs error:", error),
  });

  const isConnected = conversation.status === "connected";

  const startConversation = useCallback(async () => {
    setIsConnecting(true);
    try {
      // Kick off mic permission and session start in parallel where possible.
      // getUserMedia must resolve before WebRTC publishes, but starting the
      // session immediately reduces perceived latency.
      const micPromise = navigator.mediaDevices.getUserMedia({ audio: true });
      const sessionPromise = conversation.startSession({
        agentId: AGENT_ID,
        connectionType: "webrtc",
      });
      await Promise.all([micPromise, sessionPromise]);
    } catch (error) {
      console.error("Failed to start voice agent:", error);
    } finally {
      setIsConnecting(false);
    }
  }, [conversation]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  const toggleConversation = useCallback(() => {
    if (isConnected) {
      stopConversation();
    } else {
      startConversation();
    }
  }, [isConnected, startConversation, stopConversation]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (conversation.status === "connected") {
        conversation.endSession();
      }
    };
  }, []);

  return (
    <>
      {/* Large mic button */}
      <div className="flex flex-col items-center gap-6">
        <button
          onClick={toggleConversation}
          disabled={isConnecting}
          aria-label={isConnected ? "End voice session" : "Start voice session"}
          className={`relative w-28 h-28 rounded-full border-2 flex items-center justify-center transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out will-change-transform active:scale-95 ${
            isConnected
              ? "border-destructive bg-destructive/10 shadow-[0_0_40px_rgba(239,68,68,0.3)]"
              : isConnecting
                ? "border-accent bg-accent/10 shadow-[0_0_30px_rgba(201,168,76,0.25)] scale-95"
                : "border-accent/60 bg-accent/5 hover:bg-accent/10 hover:shadow-[0_0_30px_rgba(201,168,76,0.2)]"
          } disabled:cursor-wait`}
        >
          {(isConnected || isConnecting) && (
            <span
              className={`absolute inset-0 rounded-full border-2 animate-ping opacity-30 ${
                isConnected ? "border-destructive" : "border-accent"
              }`}
            />
          )}
          {isConnected ? (
            <MicOff className="w-10 h-10 text-destructive" />
          ) : (
            <Mic className={`w-10 h-10 text-accent ${isConnecting ? "animate-pulse" : ""}`} />
          )}
        </button>
        <span className="font-pixel text-[9px] tracking-[0.2em] uppercase text-muted-foreground">
          {isConnecting ? "CONNECTING..." : isConnected ? "TAP TO END" : "TAP TO START"}
        </span>
      </div>

      {/* Status indicator */}
      {isConnected && (
        <div className="flex items-center gap-2">
          <Volume2
            className={`w-4 h-4 transition-colors ${
              conversation.isSpeaking ? "text-accent animate-pulse" : "text-muted-foreground/40"
            }`}
          />
          <span
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            {conversation.isSpeaking ? "Board member is speaking..." : "Listening to your pitch..."}
          </span>
        </div>
      )}

      {/* Waveform */}
      <Waveform active={isConnected} />

      {/* Transcription area */}
      <div className="w-full rounded-xl border border-border bg-card/60 backdrop-blur-sm p-4 md:p-5 min-h-[80px]">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-primary animate-pulse" : "bg-muted-foreground/40"}`} />
          <span className="font-pixel text-[8px] text-muted-foreground uppercase tracking-wider">
            {isConnected ? "Live Session" : "Session Ended"}
          </span>
        </div>
        {transcript ? (
          <p className="text-sm text-foreground/80 leading-relaxed">{transcript}</p>
        ) : (
          <p className="text-sm text-muted-foreground/50 italic">
            {isConnected ? "Speak your pitch to the board..." : "Start a session to begin"}
          </p>
        )}
      </div>

      {/* Agent responses */}
      {agentMessages.length > 0 && (
        <div className="w-full rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm p-4 md:p-5 max-h-[200px] overflow-y-auto">
          <div className="flex items-center gap-2 mb-2">
            <Volume2 className="w-3 h-3 text-accent" />
            <span className="font-pixel text-[8px] text-accent uppercase tracking-wider">
              Board Response
            </span>
          </div>
          {agentMessages.map((msg, i) => (
            <p key={i} className="text-sm text-foreground/80 leading-relaxed mb-2 last:mb-0">
              {msg}
            </p>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="w-full flex items-center gap-3">
        <button
          onClick={() => {
            if (isConnected) stopConversation();
            onBack();
          }}
          className="px-5 py-3.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-all font-pixel text-[8px] tracking-wider uppercase"
        >
          &larr; BACK
        </button>
        <button
          onClick={() => {
            if (isConnected) stopConversation();
            transcript.trim() && onSubmit(transcript.trim());
          }}
          disabled={!transcript.trim()}
          className="flex-1 py-3.5 rounded-xl font-pixel text-[10px] tracking-[0.15em] uppercase text-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: transcript.trim() ? "linear-gradient(135deg, #c9a84c, #e6c465)" : undefined,
            color: transcript.trim() ? "hsl(220, 20%, 6%)" : undefined,
            backgroundColor: transcript.trim() ? undefined : "hsl(220, 15%, 15%)",
          }}
        >
          RUN IT THROUGH THE BOARD &rarr;
        </button>
      </div>
    </>
  );
};

export default VoiceAgent;
