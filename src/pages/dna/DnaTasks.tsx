import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical, AlertCircle } from "lucide-react";
import { mockGetDnaTasks, mockSubmitDnaResult } from "@/lib/mockApi";
import { type DnaTask, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";

export default function DnaTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<DnaTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<DnaTask | null>(null);
  const [result, setResult] = useState<DnaTask["result"]>("parentage_confirmed");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { mockGetDnaTasks(user?.orgId).then((t) => { setTasks(t); setLoading(false); }); }, [user]);

  const handleSubmit = async () => {
    if (!selected) return;
    setSubmitting(true);
    await mockSubmitDnaResult(selected.id, result, notes);
    setTasks((prev) => prev.map((t) => t.id === selected.id ? { ...t, status: "completed", result, resultNotes: notes } : t));
    setSelected(null);
    setSubmitting(false);
  };

  const RESULT_LABELS: Record<string, string> = { parentage_confirmed: "✓ Parentage Confirmed", parentage_failed: "✗ Parentage Failed", identity_only: "Identity Only" };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="text-lg font-bold flex items-center gap-2"><FlaskConical className="w-5 h-5" /> DNA Verification Tasks</h1><p className="text-xs text-muted-foreground mt-0.5">{user?.orgName}</p></div>
        <span className="badge-onchain">Verification Only — No Ownership Rights</span>
      </div>
      <div className="p-6">
        <div className="registry-card overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div> : (
              <table className="registry-table">
                <thead><tr><th>Animal</th><th>Registry ID</th><th>Breed</th><th>Sample ID</th><th>Requested By</th><th>Date</th><th>Status</th><th>Result</th><th>Action</th></tr></thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td className="font-medium text-sm">{t.animalName}</td>
                      <td className="font-mono text-xs">{t.registryId}</td>
                      <td className="text-xs text-muted-foreground">{t.breed}</td>
                      <td className="font-mono text-xs">{t.sampleId ?? "—"}</td>
                      <td className="text-xs text-muted-foreground">{t.requestedBy}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(t.requestedAt)}</td>
                      <td><StatusChip status={t.status} /></td>
                      <td><span className={`text-xs font-medium ${t.result === "parentage_confirmed" ? "text-status-approved" : t.result === "parentage_failed" ? "text-status-rejected" : "text-muted-foreground"}`}>{t.result ? RESULT_LABELS[t.result] : "—"}</span></td>
                      <td>{t.status !== "completed" ? <Button size="sm" className="text-xs h-7" onClick={() => { setSelected(t); setNotes(""); }}>Submit Result</Button> : <span className="text-xs text-muted-foreground">Done</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Submit DNA Verification Result</DialogTitle></DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="registry-card p-4 text-sm space-y-1">
                <p><span className="text-muted-foreground">Animal:</span> {selected.animalName}</p>
                <p><span className="text-muted-foreground">Sample ID:</span> <span className="font-mono">{selected.sampleId}</span></p>
              </div>
              <div className="p-3 bg-accent/30 border border-border rounded text-xs text-muted-foreground flex items-start gap-2">
                <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                <span><strong>On-Chain:</strong> Your result hash will be permanently recorded on the blockchain. <strong>Off-Chain:</strong> Full DNA report stored in encrypted storage. The Association will review before final approval.</span>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide block mb-2">Result</label>
                <div className="space-y-2">
                  {(["parentage_confirmed", "parentage_failed", "identity_only"] as const).map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="result" value={r} checked={result === r} onChange={() => setResult(r)} className="accent-primary" />
                      <span className="text-sm">{RESULT_LABELS[r]}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide block mb-1">Notes</label>
                <Textarea placeholder="Technical notes, observations…" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
            <Button onClick={handleSubmit} disabled={submitting}>{submitting ? "Submitting…" : "Submit Result"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
