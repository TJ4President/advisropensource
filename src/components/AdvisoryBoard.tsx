import { useState, useCallback, useRef } from "react";
import InputPhase from "@/components/InputPhase";
import LoadingPhase, { type DirectorStatus } from "@/components/LoadingPhase";
import ResultsPhase from "@/components/ResultsPhase";
import PaywallModal from "@/components/PaywallModal";
import OnboardingDialog from "@/components/OnboardingDialog";
import { directors } from "@/data/directors";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const MAX_FREE_TRIES = 3;
const STORAGE_KEY = "shadow-board-tries";

function getUsageCount(): number {
  return parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
}
function incrementUsage(): number {
  const next = getUsageCount() + 1;
  localStorage.setItem(STORAGE_KEY, String(next));
  return next;
}

type Phase = "input" | "loading" | "results";

const AdvisoryBoard = () => {
  const { user } = useAuth();
  const [phase, setPhase] = useState<Phase>("input");
  const [idea, setIdea] = useState("");
  const [prefill, setPrefill] = useState("");
  const [directorStatuses, setDirectorStatuses] = useState<DirectorStatus[]>(
    Array(5).fill("idle")
  );
  const [responses, setResponses] = useState<string[]>(Array(5).fill(""));
  const [synthesis, setSynthesis] = useState("");
  const [usageCount, setUsageCount] = useState(getUsageCount);
  const [showPaywall, setShowPaywall] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentIdeaIdRef = useRef<string | null>(null);

  const saveToDatabase = useCallback(
    async (pitchText: string, responseMap: Record<string, string>) => {
      if (!user) return;
      try {
        let ideaId = currentIdeaIdRef.current;

        if (!ideaId) {
          const title = pitchText.slice(0, 60) + (pitchText.length > 60 ? "..." : "");
          const { data } = await supabase
            .from("ideas")
            .insert({ user_id: user.id, title })
            .select("id")
            .single();
          if (data) ideaId = data.id;
        } else {
          await supabase.from("ideas").update({ updated_at: new Date().toISOString() }).eq("id", ideaId);
        }

        if (!ideaId) return;
        currentIdeaIdRef.current = ideaId;

        const { count } = await supabase
          .from("idea_versions")
          .select("*", { count: "exact", head: true })
          .eq("idea_id", ideaId);

        await supabase.from("idea_versions").insert({
          idea_id: ideaId,
          version_number: (count || 0) + 1,
          pitch_text: pitchText,
          responses: responseMap,
        });

        setSaved(true);
      } catch (err) {
        console.error("Failed to save:", err);
      }
    },
    [user]
  );

  const handleSubmit = useCallback(
    async (submittedIdea: string) => {
      if (usageCount >= MAX_FREE_TRIES) {
        setShowPaywall(true);
        return;
      }

      setIdea(submittedIdea);
      setPhase("loading");
      setDirectorStatuses(Array(5).fill("idle"));
      setResponses(Array(5).fill(""));
      setSynthesis("");
      setSaved(false);

      // Stagger the "processing" animations
      for (let i = 0; i < directors.length; i++) {
        setTimeout(() => {
          setDirectorStatuses((prev) => {
            const next = [...prev];
            if (next[i] === "idle") next[i] = "processing";
            return next;
          });
        }, i * 400);
      }

      try {
        const { data, error } = await supabase.functions.invoke("board-deliberate", {
          body: { pitch: submittedIdea },
        });

        if (error) throw error;

        // Map AI responses to director order
        const directorKeys = ["thiel", "naval", "buffett", "yc", "skeptic"];
        const aiResponses = directorKeys.map((key) => data[key] || "No response received.");
        const aiSynthesis = data.synthesis || "";

        setResponses(aiResponses);
        setSynthesis(aiSynthesis);
        setDirectorStatuses(Array(5).fill("done"));

        const newCount = incrementUsage();
        setUsageCount(newCount);
        setPhase("results");

        // Auto-save
        const responseMap: Record<string, string> = {};
        directors.forEach((d, i) => {
          responseMap[d.id] = aiResponses[i];
        });
        responseMap["synthesis"] = aiSynthesis;
        saveToDatabase(submittedIdea, responseMap);
      } catch (err: any) {
        console.error("Board deliberation failed:", err);
        toast.error(err?.message || "Failed to get board feedback. Please try again.");
        setPhase("input");
        setPrefill(submittedIdea);
      }
    },
    [usageCount, saveToDatabase]
  );

  const handleRunAgain = useCallback((previousIdea: string) => {
    setPrefill(previousIdea);
    setPhase("input");
  }, []);

  const handleStartFresh = useCallback(() => {
    currentIdeaIdRef.current = null;
    setPrefill("");
    setPhase("input");
  }, []);

  const remaining = MAX_FREE_TRIES - usageCount;

  return (
    <div className="min-h-screen bg-background grid-bg vignette scanline relative">
      <div className="relative z-10">
        <OnboardingDialog />
        <PaywallModal open={showPaywall} onClose={() => setShowPaywall(false)} />

        {phase === "input" && (
          <InputPhase
            initialIdea={prefill}
            onSubmit={handleSubmit}
            remaining={remaining}
            maxFree={MAX_FREE_TRIES}
          />
        )}

        {phase === "loading" && (
          <LoadingPhase idea={idea} statuses={directorStatuses} />
        )}

        {phase === "results" && (
          <ResultsPhase
            idea={idea}
            responses={responses}
            synthesis={synthesis}
            sessionNumber={usageCount}
            maxFree={MAX_FREE_TRIES}
            onRunAgain={handleRunAgain}
            onStartFresh={handleStartFresh}
            saved={saved}
            isAuthenticated={!!user}
          />
        )}
      </div>
    </div>
  );
};

export default AdvisoryBoard;
