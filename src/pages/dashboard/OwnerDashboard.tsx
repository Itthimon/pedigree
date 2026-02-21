import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PawPrint, ArrowRightLeft, CheckCircle2, Clock, AlertTriangle, Plus, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { mockGetAnimals, mockGetTransfers } from "@/lib/mockApi";
import { type Animal, type OwnershipTransfer, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";

export default function OwnerDashboard() {
  const { user } = useAuth();
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [transfers, setTransfers] = useState<OwnershipTransfer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      mockGetAnimals({ ownerId: user.id }),
      mockGetTransfers(user.id),
    ]).then(([a, t]) => {
      setAnimals(a);
      setTransfers(t);
      setLoading(false);
    });
  }, [user]);

  const stats = {
    total: animals.length,
    approved: animals.filter((a) => a.status === "approved").length,
    pending: animals.filter((a) => a.status === "pending").length,
    verified: animals.filter((a) => a.dnaVerified).length,
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1 className="text-lg font-bold">My Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Overview of your registered animals and transfers</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Animals", value: stats.total, icon: PawPrint, color: "text-primary" },
            { label: "Approved", value: stats.approved, icon: CheckCircle2, color: "text-status-approved" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "text-status-pending" },
            { label: "DNA Verified", value: stats.verified, icon: CheckCircle2, color: "text-accent-foreground" },
          ].map((s) => (
            <div key={s.label} className="registry-card p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{s.label}</p>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{loading ? "–" : s.value}</p>
            </div>
          ))}
        </div>

        {/* Animals table */}
        <div className="registry-card">
          <div className="page-header rounded-t-md">
            <h2 className="font-semibold text-sm">My Registered Animals</h2>
            <Link to="/animals">
              <Button variant="outline" size="sm" className="gap-1.5"><Eye className="w-3.5 h-3.5" /> View All</Button>
            </Link>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
            ) : animals.length === 0 ? (
              <div className="p-12 text-center">
                <PawPrint className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="font-medium text-sm">No animals registered</p>
                <p className="text-xs text-muted-foreground mt-1">Animals registered under your ownership will appear here.</p>
              </div>
            ) : (
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Registry ID</th>
                    <th>Name</th>
                    <th>Breed</th>
                    <th>Sex</th>
                    <th>Born</th>
                    <th>Status</th>
                    <th>Trust</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {animals.map((a) => (
                    <tr key={a.id}>
                      <td className="font-mono text-xs">{a.registryId}</td>
                      <td className="font-medium text-sm">{a.name}</td>
                      <td className="text-xs text-muted-foreground">{a.breed}</td>
                      <td className="text-xs">{a.sex}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(a.dob)}</td>
                      <td><StatusChip status={a.status} /></td>
                      <td>
                        <span className={`trust-badge-${a.trustLevel}`}>
                          {a.trustLevel === "verified" ? "✓ Verified" : a.trustLevel === "partial" ? "~ Partial" : "✗ Unverified"}
                        </span>
                      </td>
                      <td>
                        <Link to={`/animals/${a.id}`}>
                          <Button variant="ghost" size="sm" className="text-xs">View</Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Recent transfers */}
        {transfers.length > 0 && (
          <div className="registry-card">
            <div className="page-header rounded-t-md">
              <h2 className="font-semibold text-sm flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4" /> Ownership Transfers
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="registry-table">
                <thead>
                  <tr>
                    <th>Animal</th>
                    <th>Registry ID</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transfers.map((t) => (
                    <tr key={t.id}>
                      <td className="font-medium text-sm">{t.animalName}</td>
                      <td className="font-mono text-xs">{t.registryId}</td>
                      <td className="text-xs text-muted-foreground">{t.fromOwnerName}</td>
                      <td className="text-xs">{t.toOwnerName}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(t.requestedAt)}</td>
                      <td>
                        <span className={t.status === "accepted" ? "status-chip-approved" : t.status === "rejected" ? "status-chip-rejected" : "status-chip-pending"}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
