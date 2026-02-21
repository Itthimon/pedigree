import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckSquare, Check, X, AlertCircle, Eye } from "lucide-react";
import { mockGetApprovalTasks, mockApproveTask, mockRejectTask } from "@/lib/mockApi";
import { type ApprovalTask, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const TASK_TYPE_LABELS: Record<string, string> = {
  birth_record: "Birth Record",
  dna_result: "DNA Result",
  ownership_transfer: "Ownership Transfer",
  org_verification: "Org Verification",
  dispute: "Dispute",
  amendment: "Amendment",
};

export default function ApprovalInbox() {
  const [tasks, setTasks] = useState<ApprovalTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("pending");
  const [modalTask, setModalTask] = useState<ApprovalTask | null>(null);
  const [modalAction, setModalAction] = useState<"approve" | "reject" | null>(null);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    mockGetApprovalTasks().then((t) => { setTasks(t); setLoading(false); });
  }, []);

  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const openModal = (task: ApprovalTask, action: "approve" | "reject") => {
    setModalTask(task);
    setModalAction(action);
    setNotes("");
  };

  const handleConfirm = async () => {
    if (!modalTask || !modalAction) return;
    setSubmitting(true);
    if (modalAction === "approve") await mockApproveTask(modalTask.id, notes);
    else await mockRejectTask(modalTask.id, notes || "Rejected by Association.");
    setTasks((prev) => prev.map((t) => t.id === modalTask.id ? { ...t, status: modalAction === "approve" ? "approved" : "rejected" } : t));
    setModalTask(null);
    setModalAction(null);
    setSubmitting(false);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-lg font-bold flex items-center gap-2"><CheckSquare className="w-5 h-5" /> Approval Inbox</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Review and act on pending registry submissions</p>
        </div>
        <span className="role-badge-association">Association Only</span>
      </div>

      <div className="p-6 space-y-4">
        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap">
          {(["pending", "approved", "rejected", "all"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground"}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="ml-1.5 opacity-70">
                {f === "all" ? tasks.length : tasks.filter(t => t.status === f).length}
              </span>
            </button>
          ))}
        </div>

        <div className="registry-card overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
            ) : filtered.length === 0 ? (
              <div className="p-12 text-center">
                <CheckSquare className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="font-medium text-sm">No {filter} items</p>
              </div>
            ) : (
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Subject</th>
                    <th>Submitted By</th>
                    <th>Role</th>
                    <th>Priority</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t) => (
                    <tr key={t.id}>
                      <td><span className="text-xs font-medium">{TASK_TYPE_LABELS[t.type]}</span></td>
                      <td className="font-medium text-sm">{t.animalName ?? t.submittedBy}</td>
                      <td className="text-xs text-muted-foreground">{t.submittedBy}</td>
                      <td><span className={`role-badge-${t.submittedByRole}`}>{t.submittedByRole}</span></td>
                      <td>
                        <span className={`status-chip ${t.priority === "high" ? "status-chip-rejected" : "status-chip-draft"}`}>{t.priority}</span>
                      </td>
                      <td className="text-xs text-muted-foreground">{formatDate(t.submittedAt)}</td>
                      <td><StatusChip status={t.status} /></td>
                      <td>
                        {t.status === "pending" ? (
                          <div className="flex gap-1">
                            <Button size="sm" className="text-xs h-7 gap-1" onClick={() => openModal(t, "approve")}>
                              <Check className="w-3 h-3" /> Approve
                            </Button>
                            <Button size="sm" variant="destructive" className="text-xs h-7 gap-1" onClick={() => openModal(t, "reject")}>
                              <X className="w-3 h-3" /> Reject
                            </Button>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation modal */}
      <Dialog open={!!modalTask} onOpenChange={() => setModalTask(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{modalAction === "approve" ? "Approve" : "Reject"} Submission</DialogTitle>
          </DialogHeader>
          {modalTask && (
            <div className="space-y-4">
              <div className="registry-card p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span>{TASK_TYPE_LABELS[modalTask.type]}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Subject</span><span>{modalTask.animalName ?? modalTask.submittedBy}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Submitted by</span><span>{modalTask.submittedBy}</span></div>
              </div>
              <div className="p-3 bg-accent/30 border border-border rounded-md">
                <div className="flex items-start gap-2 text-xs text-muted-foreground">
                  <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>On-Chain:</strong> Your decision (approve/reject status) will be recorded as an immutable hash on the blockchain audit trail.
                    <br /><strong>Off-Chain:</strong> Supporting documents remain in encrypted storage.
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wide block mb-1">Notes {modalAction === "reject" && <span className="text-destructive">*</span>}</label>
                <Textarea
                  placeholder={modalAction === "approve" ? "Optional approval notes…" : "Reason for rejection (required)…"}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setModalTask(null)}>Cancel</Button>
            <Button
              variant={modalAction === "approve" ? "default" : "destructive"}
              onClick={handleConfirm}
              disabled={submitting || (modalAction === "reject" && !notes.trim())}
            >
              {submitting ? "Processing…" : modalAction === "approve" ? "Confirm Approval" : "Confirm Rejection"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
