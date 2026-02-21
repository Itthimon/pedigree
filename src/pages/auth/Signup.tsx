import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, Building2, FlaskConical, User, AlertCircle, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type Role } from "@/lib/mockData";
import { ROLE_LABELS, ROLE_DESCRIPTIONS } from "@/contexts/AuthContext";
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USERS } from "@/lib/mockData";

const ROLE_ICONS: Record<Role, typeof User> = {
  owner: User,
  farm: Building2,
  lab: FlaskConical,
  association: ShieldCheck,
};

const ROLES: Role[] = ["owner", "farm", "lab", "association"];

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    orgName: "",
    orgCountry: "",
    orgContact: "",
  });
  const [loading, setLoading] = useState(false);

  const needsOrg = selectedRole === "farm" || selectedRole === "lab" || selectedRole === "association";

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setStep(3);
  };

  const goToDemoLogin = () => {
    login("farm2_pending");
    navigate("/dashboard");
  };

  if (step === 3) {
    const isPending = needsOrg;
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="w-14 h-14 rounded-full bg-registry-green-light flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-registry-green" />
          </div>
          <h1 className="text-xl font-bold mb-2">
            {isPending ? "Registration Submitted" : "Account Created"}
          </h1>
          {isPending ? (
            <>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Your organization registration for <strong>{form.orgName}</strong> has been submitted. The Registry Association will review your documents and verify your organization. You will receive an email notification once approved.
              </p>
              <div className="registry-card p-4 mb-6 text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">What happens next?</p>
                <div className="space-y-2 text-xs text-foreground">
                  <div className="flex gap-2"><span className="status-chip-pending">1</span> Association reviews your submitted documents</div>
                  <div className="flex gap-2"><span className="status-chip-pending">2</span> You receive an approval or request for more info</div>
                  <div className="flex gap-2"><span className="status-chip-pending">3</span> Once approved, you can begin submitting records</div>
                </div>
              </div>
              <Button onClick={goToDemoLogin} variant="outline" className="w-full">
                Preview Pending Account (Demo)
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground mb-6">Your account is ready. You can sign in now.</p>
              <Link to="/login">
                <Button className="w-full">Sign In</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">NLR Registry</span>
          </Link>
          <h1 className="text-xl font-bold">Create Your Account</h1>
          <p className="text-sm text-muted-foreground mt-1">Step {step} of 2</p>
        </div>

        {/* Step 1: Role selection */}
        {step === 1 && (
          <div>
            <p className="text-sm text-muted-foreground mb-4 text-center">Select your role in the registry ecosystem</p>
            <div className="space-y-3">
              {ROLES.map((role) => {
                const Icon = ROLE_ICONS[role];
                return (
                  <button
                    key={role}
                    onClick={() => handleRoleSelect(role)}
                    className="w-full registry-card p-4 text-left flex items-center gap-4 hover:border-primary hover:shadow-card-md transition-all group"
                  >
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{ROLE_LABELS[role]}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{ROLE_DESCRIPTIONS[role]}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </button>
                );
              })}
            </div>
            {selectedRole === "association" && (
              <p className="text-xs text-muted-foreground text-center mt-4">
                Association registration requires additional verification.
              </p>
            )}
            <p className="text-center text-xs text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
            </p>
          </div>
        )}

        {/* Step 2: Account info */}
        {step === 2 && selectedRole && (
          <div>
            <button onClick={() => setStep(1)} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 mb-4">
              ← Back to role selection
            </button>
            <div className="registry-card p-4 mb-4 flex items-center gap-3">
              {(() => { const Icon = ROLE_ICONS[selectedRole]; return <Icon className="w-4 h-4 text-primary" />; })()}
              <div>
                <p className="text-xs font-semibold">{ROLE_LABELS[selectedRole]}</p>
                <p className="text-xs text-muted-foreground">{ROLE_DESCRIPTIONS[selectedRole]}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="registry-card p-6 space-y-4">
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wide">Full Name</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Dr. Jane Smith" required className="mt-1" />
              </div>
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wide">Email Address</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required className="mt-1" />
              </div>
              <div>
                <Label className="text-xs font-semibold uppercase tracking-wide">Password</Label>
                <Input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" required className="mt-1" />
              </div>

              {needsOrg && (
                <>
                  <div className="pt-2 border-t border-border">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Organization Details</p>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-xs font-semibold uppercase tracking-wide">Organization Name</Label>
                        <Input value={form.orgName} onChange={(e) => setForm({ ...form, orgName: e.target.value })} placeholder="Your Farm / Lab Name" required className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold uppercase tracking-wide">Country</Label>
                        <Input value={form.orgCountry} onChange={(e) => setForm({ ...form, orgCountry: e.target.value })} placeholder="United States" required className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold uppercase tracking-wide">Organization Contact Email</Label>
                        <Input type="email" value={form.orgContact} onChange={(e) => setForm({ ...form, orgContact: e.target.value })} placeholder="info@your-org.com" required className="mt-1" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Organizations require Association verification before submitting records. Your account will show a <strong>Pending Verification</strong> status until approved.</span>
                  </div>
                </>
              )}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating account…" : "Create Account"}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
