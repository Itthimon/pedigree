import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USERS } from "@/lib/mockData";

// Demo quick-login shortcuts
const DEMO_ACCOUNTS = [
  { userId: "owner1", label: "Owner", email: "james.hartley@email.com" },
  { userId: "farm1", label: "Farm", email: "sarah@greenfield-farm.com" },
  { userId: "lab1", label: "DNA Lab", email: "mwebb@genomix-lab.com" },
  { userId: "assoc1", label: "Association", email: "pdoyle@nationallivestock-assoc.org" },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    const user = Object.values(MOCK_USERS).find((u) => u.email === email);
    if (!user) {
      setError("No account found with this email address.");
      setLoading(false);
      return;
    }
    login(user.id);
    navigate("/dashboard");
  };

  const quickLogin = (userId: string) => {
    login(userId);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">NLR Registry</span>
          </Link>
          <h1 className="text-xl font-bold">Sign in to your account</h1>
          <p className="text-sm text-muted-foreground mt-1">National Livestock Pedigree Registry</p>
        </div>

        {/* Demo shortcuts */}
        <div className="registry-card p-4 mb-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Demo — Quick Sign In</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.userId}
                onClick={() => quickLogin(acc.userId)}
                className="text-left p-2.5 rounded border border-border hover:border-primary hover:bg-muted transition-colors"
              >
                <span className="text-xs font-semibold block">{acc.label}</span>
                <span className="text-xs text-muted-foreground truncate block">{acc.email}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="registry-card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wide">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wide">Password</Label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative mt-1">
                <Input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>

          <div className="mt-4 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary font-medium hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          <ShieldCheck className="w-3 h-3 inline mr-1" />
          Your session is encrypted and role-restricted.
        </p>
      </div>
    </div>
  );
}
