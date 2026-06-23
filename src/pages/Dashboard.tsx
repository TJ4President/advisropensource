import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { directors } from "@/data/directors";
import { ChevronDown, ChevronRight, Plus, Settings, ArrowLeft } from "lucide-react";

interface IdeaVersion {
  id: string;
  version_number: number;
  pitch_text: string;
  responses: Record<string, string> | null;
  created_at: string;
}

interface Idea {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
  versions?: IdeaVersion[];
}

interface Profile {
  display_name: string | null;
  company: string | null;
}

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [expandedIdea, setExpandedIdea] = useState<string | null>(null);
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile>({ display_name: null, company: null });
  const [showSettings, setShowSettings] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    const [{ data: profileData }, { data: ideasData }] = await Promise.all([
      supabase.from("profiles").select("display_name, company").eq("id", user!.id).single(),
      supabase.from("ideas").select("*").eq("user_id", user!.id).order("updated_at", { ascending: false }),
    ]);

    if (profileData) setProfile(profileData);
    if (ideasData) setIdeas(ideasData);
    setLoading(false);
  };

  const loadVersions = async (ideaId: string) => {
    if (expandedIdea === ideaId) {
      setExpandedIdea(null);
      return;
    }
    const { data } = await supabase
      .from("idea_versions")
      .select("*")
      .eq("idea_id", ideaId)
      .order("version_number", { ascending: false });

    setIdeas((prev) =>
      prev.map((i) => (i.id === ideaId ? { ...i, versions: (data as IdeaVersion[]) || [] } : i))
    );
    setExpandedIdea(ideaId);
    setExpandedVersion(null);
  };

  const saveProfile = async () => {
    const safeName = (profile.display_name || "").trim().slice(0, 100);
    const safeCompany = (profile.company || "").trim().slice(0, 100);
    await supabase.from("profiles").update({ display_name: safeName, company: safeCompany }).eq("id", user!.id);
    setProfile({ display_name: safeName, company: safeCompany });
    setShowSettings(false);
  };

  const deleteIdea = async (ideaId: string) => {
    if (!window.confirm("Delete this idea and all its versions? This cannot be undone.")) return;
    await supabase.from("idea_versions").delete().eq("idea_id", ideaId);
    await supabase.from("ideas").delete().eq("id", ideaId);
    setIdeas((prev) => prev.filter((i) => i.id !== ideaId));
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background grid-bg vignette scanline relative flex items-center justify-center">
        <p className="font-pixel text-xs text-muted-foreground animate-pulse">LOADING...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background grid-bg vignette scanline relative">
      <div className="relative z-10 max-w-3xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mb-3"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
            >
              <ArrowLeft className="w-3 h-3" /> Back to Board
            </button>
            <h1 className="font-pixel text-sm md:text-lg tracking-wider text-foreground">
              {profile.display_name ? `${profile.display_name}'s` : "YOUR"} SESSIONS
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-accent/40 transition-all"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-accent/40 text-accent hover:bg-accent/10 transition-all font-pixel text-[8px] tracking-wider"
            >
              <Plus className="w-3 h-3" /> NEW
            </button>
          </div>
        </div>

        {/* Profile Settings */}
        {showSettings && (
          <div className="mb-8 p-5 rounded-xl border border-border bg-card space-y-4">
            <h3 className="font-pixel text-[10px] tracking-wider text-foreground">PROFILE</h3>
            <div className="grid gap-3">
              <input
                value={profile.display_name || ""}
                onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                placeholder="Display Name"
                maxLength={100}
                className="w-full bg-muted/40 border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/60 transition-all"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              />
              <input
                value={profile.company || ""}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                placeholder="Company"
                maxLength={100}
                className="w-full bg-muted/40 border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/60 transition-all"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              />
            </div>
            <button
              onClick={saveProfile}
              className="px-4 py-2 rounded-lg text-xs font-pixel tracking-wider"
              style={{ background: "linear-gradient(135deg, #c9a84c, #e6c465)", color: "hsl(220, 20%, 6%)" }}
            >
              SAVE
            </button>
          </div>
        )}

        {/* Ideas list */}
        {ideas.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-muted-foreground" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
              No sessions yet. Run your first idea through the board.
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 rounded-xl font-pixel text-[10px] tracking-wider"
              style={{ background: "linear-gradient(135deg, #c9a84c, #e6c465)", color: "hsl(220, 20%, 6%)" }}
            >
              START A SESSION
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {ideas.map((idea) => (
              <div key={idea.id} className="rounded-xl border border-border bg-card overflow-hidden">
                <button
                  onClick={() => loadVersions(idea.id)}
                  className="w-full flex items-center gap-3 px-5 py-4 hover:bg-muted/30 transition-colors text-left"
                >
                  {expandedIdea === idea.id ? (
                    <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}>
                      {idea.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground/50" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
                      {new Date(idea.created_at).toLocaleDateString()} · {idea.versions?.length ?? "?"} version(s)
                    </p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteIdea(idea.id); }}
                    className="text-[10px] text-destructive/60 hover:text-destructive transition-colors px-2"
                    style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}
                  >
                    DELETE
                  </button>
                </button>

                {/* Versions */}
                {expandedIdea === idea.id && idea.versions && (
                  <div className="border-t border-border">
                    {idea.versions.map((v) => (
                      <div key={v.id}>
                        <button
                          onClick={() => setExpandedVersion(expandedVersion === v.id ? null : v.id)}
                          className="w-full flex items-center gap-3 px-8 py-3 hover:bg-muted/20 transition-colors text-left"
                        >
                          <span className="font-pixel text-[8px] text-accent">v{v.version_number}</span>
                          <p className="flex-1 text-xs text-muted-foreground truncate" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
                            {v.pitch_text.slice(0, 80)}...
                          </p>
                          <span className="text-[10px] text-muted-foreground/40" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                            {new Date(v.created_at).toLocaleDateString()}
                          </span>
                        </button>

                        {/* Full responses */}
                        {expandedVersion === v.id && v.responses && (
                          <div className="px-8 pb-4 space-y-3">
                            <div className="p-3 rounded-lg bg-muted/20 border border-border">
                              <p className="text-xs text-muted-foreground/50 mb-1" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 600 }}>
                                PITCH
                              </p>
                              <p className="text-sm text-foreground/80" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
                                {v.pitch_text}
                              </p>
                            </div>
                            {directors.map((d) => (
                              <div key={d.id} className="flex items-start gap-3">
                                <div className={`w-8 h-8 rounded-lg overflow-hidden border ${d.borderColor} flex-shrink-0`}>
                                  <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                  <p className={`text-[10px] font-pixel ${d.color} tracking-wider mb-1`}>
                                    {d.name}
                                  </p>
                                  <p className="text-xs text-foreground/70 leading-relaxed" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
                                    {(v.responses as Record<string, string>)[d.id] || "No response"}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
