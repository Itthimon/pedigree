import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckSquare, Clock, Building2, AlertTriangle, CheckCircle2, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockGetApprovalTasks, mockGetOrganizations } from "@/lib/mockApi";
import { type ApprovalTask, type Organization, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";

const TASK_TYPE_LABELS: Record<string, string> = {
  birth_record: "Birth Record",
  dna_result: "DNA Result",
  ownership_transfer: "Transfer",
  org_verification: "Org Verification",
  dispute: "Dispute",
  amendment: "Amendment",
};

export default function AssociationDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<ApprovalTask[]>([]);
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([mockGetApprovalTasks(), mockGetOrganizations()]).then(([t, o]) => {
      setTasks(t);
      setOrgs(o);
      setLoading(false);
    });
  }, []);

  const stats = {
    pending: tasks.filter((t) => t.status === "pending").length,
    approved: tasks.filter((t) => t.status === "approved").length,
    pendingOrgs: orgs.filter((o) => o.pendingVerification).length,
    highPriority: tasks.filter((t) => t.priority === "high" && t.status === "pending").length,
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-lg font-bold">Association Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{user?.orgName}</p>
        </div>
        <span className="role-badge-association">Final Authority</span>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Pending Approvals", value: stats.pending, icon: Clock, urgent: stats.pending > 0 },
            { label: "Approved (All Time)", value: stats.approved, icon: CheckCircle2, urgent: false },
            { label: "Pending Org Verifs.", value: stats.pendingOrgs, icon: Building2, urgent: stats.pendingOrgs > 0 },
            { label: "High Priority", value: stats.highPriority, icon: AlertTriangle, urgent: stats.highPriority > 0 },
          ].map((s) => (
            <div key={s.label} className={`registry-card p-4 ${s.urgent ? "border-amber-300" : ""}`}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{s.label}</p>
                <s.icon className={`w-4 h-4 ${s.urgent ? "text-amber-500" : "text-muted-foreground"}`} />
              </div>
              <p className={`text-2xl font-bold ${s.urgent ? "text-amber-600" : ""}`}>{loading ? "–" : s.value}</p>
            </div>
          ))}
        </div>

        {/* Approval inbox */}
        <div className="registry-card">
          <div className="page-header rounded-t-md">
            <h2 className="font-semibold text-sm flex items-center gap-2"><CheckSquare className="w-4 h-4" /> Approval Inbox</h2>
            <Link to="/approvals">
              <Button variant="outline" size="sm" className="gap-1.5"><Eye className="w-3.5 h-3.5" /> Full Inbox</Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
            ) : (
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Subject</th>
                    <th>Submitted By</th>
                    <th>Priority</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t.id}>
                      <td>
                        <span className="text-xs font-medium">{TASK_TYPE_LABELS[t.type] ?? t.type}</span>
                      </td>
                      <td className="text-sm font-medium">{t.animalName ?? t.submittedBy}</td>
                      <td className="text-xs text-muted-foreground">{t.submittedBy}</td>
                      <td>
                        <span className={`status-chip ${t.priority === "high" ? "status-chip-rejected" : t.priority === "normal" ? "status-chip-pending" : "status-chip-draft"}`}>
                          {t.priority}
                        </span>
                      </td>
                      <td className="text-xs text-muted-foreground">{formatDate(t.submittedAt)}</td>
                      <td><StatusChip status={t.status} /></td>
                      <td>
                        <Link to="/approvals">
                          <Button variant="ghost" size="sm" className="text-xs">Review</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Pending organizations */}
        {orgs.filter((o) => o.pendingVerification).length > 0 && (
          <div className="registry-card">
            <div className="page-header rounded-t-md">
              <h2 className="font-semibold text-sm flex items-center gap-2"><Building2 className="w-4 h-4" /> Organizations Pending Verification</h2>
              <Link to="/organizations">
                <Button variant="outline" size="sm">Manage Orgs</Button>
              </Link>
            </div>
            <div className="p-4 space-y-3">
              {orgs.filter((o) => o.pendingVerification).map((org) => (
                <div key={org.id} className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-md">
                  <div>
                    <p className="text-sm font-medium">{org.name}</p>
                    <p className="text-xs text-muted-foreground">{org.type} · {org.country} · {org.contactEmail}</p>
                  </div>
                  <Link to="/organizations">
                    <Button size="sm" variant="outline">Review</Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
