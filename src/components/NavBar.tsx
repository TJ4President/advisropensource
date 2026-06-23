import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, User, LayoutDashboard } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const NavBar = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="fixed top-0 right-0 z-50 p-4">
      {!user ? (
        <Link
          to="/auth"
          className="px-4 py-2 rounded-lg border border-border bg-muted/50 text-xs text-muted-foreground hover:text-foreground hover:border-accent/40 transition-all font-pixel tracking-wider"
        >
          SIGN IN
        </Link>
      ) : (
        <div ref={ref} className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="w-9 h-9 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent hover:bg-accent/30 transition-all"
          >
            <User className="w-4 h-4" />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-border bg-card shadow-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-xs text-muted-foreground truncate" style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}>
                  {user.email}
                </p>
              </div>
              <button
                onClick={() => { setOpen(false); navigate("/dashboard"); }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-muted/50 transition-colors"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                <LayoutDashboard className="w-4 h-4 text-muted-foreground" />
                Dashboard
              </button>
              <button
                onClick={() => { setOpen(false); signOut(); }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-muted/50 transition-colors"
                style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 500 }}
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default NavBar;
