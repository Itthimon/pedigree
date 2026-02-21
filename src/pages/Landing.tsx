import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ChevronRight, Users, FlaskConical, Building2, User, ArrowRight, BookOpen, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPasture from "@/assets/hero-pasture.jpg";

const roles = [
  {
    icon: User,
    title: "Individual Owner",
    desc: "View your animals, request ownership transfers, track pedigree history.",
    color: "bg-accent text-accent-foreground",
  },
  {
    icon: Building2,
    title: "Farm",
    desc: "Register births, manage your herd records, submit DNA samples.",
    color: "bg-registry-green-light text-registry-green",
  },
  {
    icon: FlaskConical,
    title: "DNA Laboratory",
    desc: "Attest DNA results and confirm parentage. Verification only — never ownership.",
    color: "bg-amber-50 text-amber-700",
  },
  {
    icon: ShieldCheck,
    title: "Registry Association",
    desc: "Single final authority. Approve records, verify organizations, manage disputes.",
    color: "bg-red-50 text-red-700",
  },
];

const howItWorks = [
  { step: "1", title: "Farm Creates Birth Record", desc: "A registered farm submits the birth record with physical identity data, parentage info, and photos." },
  { step: "2", title: "DNA Lab Verifies Parentage", desc: "A certified DNA lab analyzes samples independently and attests the parentage result — they hold no ownership." },
  { step: "3", title: "Association Approves", desc: "The Registry Association reviews all evidence and issues final approval. The status hash is written to the blockchain." },
  { step: "4", title: "Owner Receives Pedigree", desc: "The current owner receives a fully verified digital pedigree with an immutable audit trail." },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Top nav */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm tracking-wide text-foreground">NLR Registry</span>
            <span className="hidden sm:inline text-xs text-muted-foreground ml-1">National Livestock Pedigree Registry</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link to="/faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block">FAQ</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block">Terms</Link>
            <Link to="/login">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Register</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: 480 }}>
        <img
          src={heroPasture}
          alt="Cattle grazing on a misty morning pasture"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "brightness(0.55) saturate(0.85)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs font-medium mb-6 border border-white/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Blockchain-verified · Multi-party · Role-separated
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              National Livestock<br />Pedigree Registry
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              A trusted, multi-stakeholder platform for registering, verifying, and managing livestock pedigrees. Designed for Farms, DNA Labs, Associations, and Owners — with strict role separation and immutable audit trails.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/signup">
                <Button size="lg" className="gap-2">
                  Create an Account <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* On-chain vs Off-chain explainer */}
      <section className="bg-muted border-y border-border py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-between items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">How data is stored</p>
            <p className="text-sm text-foreground">The registry uses a hybrid storage model for security and efficiency.</p>
          </div>
          <div className="flex gap-8 flex-wrap">
            <div className="flex items-start gap-3">
              <span className="badge-onchain mt-0.5">On-Chain</span>
              <div>
                <p className="text-sm font-medium">Blockchain Layer</p>
                <p className="text-xs text-muted-foreground">Document hashes, approval status, audit references.<br />Immutable. Publicly verifiable.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="badge-offchain mt-0.5">Off-Chain</span>
              <div>
                <p className="text-sm font-medium">Secure Document Store</p>
                <p className="text-xs text-muted-foreground">Actual files, DNA reports, photos, health certificates.<br />Encrypted. Access-controlled.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Four Stakeholder Roles</p>
          <h2 className="text-2xl font-bold">Strict role separation prevents conflicts of interest</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((r) => (
            <div key={r.title} className="registry-card p-5 hover:shadow-card-md transition-shadow">
              <div className={`w-10 h-10 rounded-md flex items-center justify-center mb-4 ${r.color}`}>
                <r.icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-sm mb-2">{r.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-md">
          <p className="text-xs text-amber-800 flex items-start gap-2">
            <Lock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
            <span><strong>Conflict of Interest Prevention:</strong> DNA Labs may never hold or transfer animal ownership. Farms may not approve their own records. Association approval is always required as the final step.</span>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Process</p>
          <h2 className="text-2xl font-bold mb-10">How a pedigree gets verified</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {howItWorks.map((step, i) => (
              <div key={step.step} className="flex md:flex-col gap-4 md:gap-3 pb-6 md:pb-0 md:pr-6 relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-4 w-6 text-muted-foreground">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row gap-6 items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Ready to register your animals?</h2>
          <p className="text-muted-foreground text-sm">Create an account. Your organization will be verified by the Association before you can submit records.</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Link to="/signup">
            <Button size="lg" className="gap-2">Register Now <ArrowRight className="w-4 h-4" /></Button>
          </Link>
          <Link to="/faq">
            <Button size="lg" variant="outline" className="gap-2"><BookOpen className="w-4 h-4" /> Read the FAQ</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap gap-6 justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">NLR Registry</span>
          </div>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <Link to="/faq" className="hover:text-foreground">FAQ</Link>
            <Link to="/terms" className="hover:text-foreground">Terms of Service</Link>
            <Link to="/terms" className="hover:text-foreground">Privacy Policy</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2024 National Livestock Registry Association</p>
        </div>
      </footer>
    </div>
  );
}
