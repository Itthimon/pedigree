import { Link } from "react-router-dom";
import { ShieldCheck, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is the National Livestock Pedigree Registry?",
    a: "The NLR Registry is a multi-stakeholder platform for registering, verifying, and managing the pedigrees of livestock. It enforces strict role separation between Farms, DNA Laboratories, Registry Associations, and Animal Owners to prevent conflicts of interest.",
  },
  {
    q: "What is stored on the blockchain vs. off-chain?",
    a: "The blockchain layer stores only document hashes, approval status flags, and audit event references — these are immutable and publicly verifiable. The actual documents (DNA reports, health certificates, photos, birth records) are stored off-chain in encrypted, access-controlled storage. This approach combines privacy with transparency.",
  },
  {
    q: "Why can't a DNA Lab own animals?",
    a: "To prevent conflicts of interest. If a DNA laboratory could own or transfer animals, they would have a financial incentive to falsify parentage results. Labs are restricted to DNA verification only — they can attest results but never hold or transfer ownership.",
  },
  {
    q: "Who approves pedigree records?",
    a: "Only the Registry Association can issue final approval on pedigree records. Farms submit birth records, DNA Labs verify parentage, but the Association reviews all evidence and provides the final stamp of approval. This three-party model ensures accountability.",
  },
  {
    q: "How does ownership transfer work?",
    a: "An owner initiates a transfer request to another registered owner. The receiving owner must accept the transfer. The Association is notified and the transfer event is recorded on the blockchain, creating an immutable ownership history.",
  },
  {
    q: "What does 'Pending Verification' mean for my organization?",
    a: "When a Farm, DNA Lab, or Association registers, they must submit organizational documents. The Registry Association reviews and verifies these before the organization can submit or approve any records. This typically takes 2–5 business days.",
  },
  {
    q: "Can I search or browse pedigrees publicly?",
    a: "Yes. Approved pedigree records and their audit trails are publicly viewable. Personal contact information and document contents are restricted to authorized parties.",
  },
  {
    q: "What is a 'Trust Level' badge?",
    a: "Trust levels indicate the verification completeness of a registry record: Verified (DNA confirmed, Association approved), Partial (some steps pending), or Unverified (draft or incomplete).",
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm">NLR Registry</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign In</Link>
            <Link to="/signup" className="text-sm font-medium text-primary hover:underline">Register</Link>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Help Center</p>
          <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
          <p className="text-muted-foreground mt-2 text-sm">Answers about the registry, roles, data storage, and verification process.</p>
        </div>

        <div className="space-y-0 divide-y divide-border border border-border rounded-md overflow-hidden">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-card">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer hover:bg-muted transition-colors list-none">
                <span className="font-medium text-sm">{faq.q}</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border bg-muted/50">
                <div className="pt-3">{faq.a}</div>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-12 registry-card p-6 text-center">
          <p className="font-semibold mb-2">Still have questions?</p>
          <p className="text-sm text-muted-foreground mb-4">Contact the National Livestock Registry Association directly.</p>
          <a href="mailto:registry@nationallivestock-assoc.org" className="text-primary text-sm font-medium hover:underline">
            registry@nationallivestock-assoc.org
          </a>
        </div>
      </div>
    </div>
  );
}
