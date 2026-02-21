import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, PawPrint, CheckCircle2, Clock, AlertCircle, Plus, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockGetBirthRecords, mockGetAnimals } from "@/lib/mockApi";
import { type BirthRecord, type Animal, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";

export default function FarmDashboard() {
  const { user } = useAuth();
  const [records, setRecords] = useState<BirthRecord[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      mockGetBirthRecords(user.orgId),
      mockGetAnimals({ farmId: user.orgId }),
    ]).then(([r, a]) => {
      setRecords(r);
      setAnimals(a);
      setLoading(false);
    });
  }, [user]);

  const stats = {
    total: records.length,
    approved: records.filter((r) => r.status === "approved").length,
    submitted: records.filter((r) => r.status === "submitted").length,
    drafts: records.filter((r) => r.status === "draft").length,
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-lg font-bold">Farm Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{user?.orgName}</p>
        </div>
        <Link to="/birth-records/new">
          <Button size="sm" className="gap-1.5"><Plus className="w-3.5 h-3.5" /> New Birth Record</Button>
        </Link>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Records", value: stats.total, icon: FileText },
            { label: "Approved", value: stats.approved, icon: CheckCircle2 },
            { label: "Submitted", value: stats.submitted, icon: Clock },
            { label: "Drafts", value: stats.drafts, icon: AlertCircle },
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

        {/* Birth records */}
        <div className="registry-card">
          <div className="page-header rounded-t-md">
            <h2 className="font-semibold text-sm flex items-center gap-2"><FileText className="w-4 h-4" /> Birth Records</h2>
            <Link to="/birth-records/new">
              <Button size="sm" className="gap-1.5"><Plus className="w-3.5 h-3.5" /> New Record</Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
            ) : records.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="font-medium text-sm">No birth records yet</p>
                <p className="text-xs text-muted-foreground mt-1">Create your first birth record to start the registry process.</p>
                <Link to="/birth-records/new" className="mt-4 inline-block">
                  <Button size="sm">Create Birth Record</Button>
                </Link>
              </div>
            ) : (
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Animal Name</th>
                    <th>Species / Breed</th>
                    <th>Sex</th>
                    <th>DOB</th>
                    <th>Microchip</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => (
                    <tr key={r.id}>
                      <td className="font-medium text-sm">{r.animalName}</td>
                      <td className="text-xs text-muted-foreground">{r.species} / {r.breed}</td>
                      <td className="text-xs">{r.sex}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(r.dob)}</td>
                      <td className="font-mono text-xs text-muted-foreground">{r.microchipId ?? "—"}</td>
                      <td><StatusChip status={r.status} /></td>
                      <td>
                        {r.animalId ? (
                          <Link to={`/animals/${r.animalId}`}>
                            <Button variant="ghost" size="sm" className="text-xs">View</Button>
                          </Link>
                        ) : (
                          <Button variant="ghost" size="sm" className="text-xs" disabled>Draft</Button>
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
    </div>
  );
}
