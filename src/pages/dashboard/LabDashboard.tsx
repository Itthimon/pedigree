import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FlaskConical, CheckCircle2, Clock, AlertCircle, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockGetDnaTasks } from "@/lib/mockApi";
import { type DnaTask, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";

export default function LabDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<DnaTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockGetDnaTasks(user?.orgId).then((t) => { setTasks(t); setLoading(false); });
  }, [user]);

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  const RESULT_LABELS: Record<string, string> = {
    parentage_confirmed: "✓ Confirmed",
    parentage_failed: "✗ Failed",
    identity_only: "ID Only",
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-lg font-bold">DNA Laboratory Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{user?.orgName}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-onchain">Verification Only</span>
          <span className="text-xs text-muted-foreground">No ownership rights</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Conflict of interest notice */}
        <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-md">
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-800">Role Restriction Notice</p>
            <p className="text-xs text-amber-700 mt-0.5">As a DNA Laboratory, you may only verify parentage and attest DNA results. You cannot own, transfer, or approve animal registry records. This separation prevents conflicts of interest.</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Tasks", value: stats.total, icon: FlaskConical },
            { label: "Pending", value: stats.pending, icon: Clock },
            { label: "In Progress", value: stats.inProgress, icon: AlertCircle },
            { label: "Completed", value: stats.completed, icon: CheckCircle2 },
          ].map((s) => (
            <div key={s.label} className="registry-card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{s.label}</p>
                <s.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              <p className="text-2xl font-bold">{loading ? "–" : s.value}</p>
            </div>
          ))}
        </div>

        {/* Tasks table */}
        <div className="registry-card">
          <div className="page-header rounded-t-md">
            <h2 className="font-semibold text-sm flex items-center gap-2"><FlaskConical className="w-4 h-4" /> Verification Tasks</h2>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
            ) : tasks.length === 0 ? (
              <div className="p-12 text-center">
                <FlaskConical className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="font-medium text-sm">No verification tasks</p>
                <p className="text-xs text-muted-foreground mt-1">DNA verification requests from farms will appear here.</p>
              </div>
            ) : (
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Animal</th>
                    <th>Registry ID</th>
                    <th>Breed</th>
                    <th>Sample ID</th>
                    <th>Requested</th>
                    <th>Status</th>
                    <th>Result</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td className="font-medium text-sm">{t.animalName}</td>
                      <td className="font-mono text-xs">{t.registryId}</td>
                      <td className="text-xs text-muted-foreground">{t.breed}</td>
                      <td className="font-mono text-xs">{t.sampleId ?? "—"}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(t.requestedAt)}</td>
                      <td><StatusChip status={t.status} /></td>
                      <td>
                        {t.result ? (
                          <span className={`text-xs font-medium ${t.result === "parentage_confirmed" ? "text-status-approved" : "text-status-rejected"}`}>
                            {RESULT_LABELS[t.result]}
                          </span>
                        ) : "—"}
                      </td>
                      <td>
                        <Link to="/dna-tasks">
                          <Button variant="ghost" size="sm" className="text-xs gap-1"><Eye className="w-3 h-3" /> View</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
