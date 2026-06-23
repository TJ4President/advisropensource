import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    // Client-side validation
    const trimmedEmail = email.trim();
    const trimmedName = displayName.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!isLogin && trimmedName.length > 100) {
      setError("Display name must be under 100 characters.");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email: trimmedEmail, password });
        if (error) throw error;
        navigate("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: { display_name: trimmedName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        setMessage("Check your email to verify your account before signing in.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background grid-bg vignette scanline relative flex items-center justify-center px-4">
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-pixel text-lg md:text-xl tracking-wider text-foreground">
            {isLogin ? "SIGN IN" : "CREATE ACCOUNT"}
          </h1>
          <p
            className="mt-2 text-sm text-muted-foreground"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            {isLogin
              ? "Access your saved pitches and board sessions"
              : "Save your pitches and track iterations"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label
                className="block text-xs text-muted-foreground mb-1.5 font-pixel tracking-wider"
              >
                DISPLAY NAME
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full bg-muted/40 border-2 border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition-all"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
                placeholder="How should the board address you?"
              />
            </div>
          )}

          <div>
            <label className="block text-xs text-muted-foreground mb-1.5 font-pixel tracking-wider">
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-muted/40 border-2 border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition-all"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-xs text-muted-foreground mb-1.5 font-pixel tracking-wider">
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              className="w-full bg-muted/40 border-2 border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/60 focus:ring-2 focus:ring-accent/20 transition-all"
              style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-destructive" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
              {error}
            </p>
          )}
          {message && (
            <p className="text-sm text-primary" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-pixel text-[10px] tracking-[0.15em] uppercase text-center transition-all disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, #c9a84c, #e6c465)",
              color: "hsl(220, 20%, 6%)",
            }}
          >
            {loading ? "..." : isLogin ? "SIGN IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setMessage("");
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
          >
            {isLogin ? "No account? Create one" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
