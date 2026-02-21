import { useEffect, useState } from "react";
import { Building2, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { mockGetOrganizations, mockApproveTask } from "@/lib/mockApi";
import { type Organization, formatDate } from "@/lib/mockData";
import { Button } from "@/components/ui/button";

export default function Organizations() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { mockGetOrganizations().then((o) => { setOrgs(o); setLoading(false); }); }, []);

  const verifyOrg = async (orgId: string) => {
    setOrgs((prev) => prev.map((o) => o.id === orgId ? { ...o, verified: true, pendingVerification: false } : o));
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="text-lg font-bold flex items-center gap-2"><Building2 className="w-5 h-5" /> Organizations</h1><p className="text-xs text-muted-foreground mt-0.5">Manage registered organizations</p></div>
        <span className="role-badge-association">Association Only</span>
      </div>
      <div className="p-6">
        <div className="registry-card overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div> : (
              <table className="registry-table">
                <thead><tr><th>Organization</th><th>Type</th><th>Country</th><th>Email</th><th>Registered</th><th>Animals</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  {orgs.map((o) => (
                    <tr key={o.id}>
                      <td className="font-medium text-sm">{o.name}</td>
                      <td><span className={`role-badge-${o.type}`}>{o.type}</span></td>
                      <td className="text-xs text-muted-foreground">{o.country}</td>
                      <td className="text-xs text-muted-foreground">{o.contactEmail}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(o.registeredAt)}</td>
                      <td className="text-xs">{o.totalAnimals ?? "—"}</td>
                      <td>{o.verified ? <span className="status-chip-approved flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Verified</span> : <span className="status-chip-pending flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>}</td>
                      <td>{o.pendingVerification ? <Button size="sm" className="text-xs h-7 gap-1" onClick={() => verifyOrg(o.id)}><ShieldCheck className="w-3 h-3" /> Verify</Button> : <span className="text-xs text-muted-foreground">—</span>}</td>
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
