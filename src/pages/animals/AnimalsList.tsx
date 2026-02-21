import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PawPrint, Search } from "lucide-react";
import { mockGetAnimals } from "@/lib/mockApi";
import { type Animal, formatDate } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export default function AnimalsList() {
  const { user } = useAuth();
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const filters = user?.role === "owner" ? { ownerId: user.id } : user?.role === "farm" ? { farmId: user.orgId } : {};
    mockGetAnimals(filters).then((a) => { setAnimals(a); setLoading(false); });
  }, [user]);

  const filtered = animals.filter(
    (a) => a.name.toLowerCase().includes(search.toLowerCase()) || a.registryId.toLowerCase().includes(search.toLowerCase()) || a.breed.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="text-lg font-bold">Animal Registry</h1><p className="text-xs text-muted-foreground mt-0.5">All animals visible to your role</p></div>
      </div>
      <div className="p-6 space-y-4">
        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" placeholder="Search name, ID, breed…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="registry-card overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div> : filtered.length === 0 ? (
              <div className="p-12 text-center"><PawPrint className="w-10 h-10 mx-auto mb-3 opacity-30" /><p className="text-sm font-medium">No animals found</p></div>
            ) : (
              <table className="registry-table">
                <thead><tr><th>Registry ID</th><th>Name</th><th>Species</th><th>Breed</th><th>Sex</th><th>Born</th><th>Owner</th><th>Status</th><th>Trust</th><th></th></tr></thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a.id}>
                      <td className="font-mono text-xs">{a.registryId}</td>
                      <td className="font-medium text-sm">{a.name}</td>
                      <td className="text-xs text-muted-foreground">{a.species}</td>
                      <td className="text-xs text-muted-foreground">{a.breed}</td>
                      <td className="text-xs">{a.sex}</td>
                      <td className="text-xs text-muted-foreground">{formatDate(a.dob)}</td>
                      <td className="text-xs text-muted-foreground">{a.currentOwnerName}</td>
                      <td><StatusChip status={a.status} /></td>
                      <td><span className={`trust-badge-${a.trustLevel}`}>{a.trustLevel === "verified" ? "✓ Verified" : a.trustLevel === "partial" ? "~ Partial" : "✗ None"}</span></td>
                      <td><Link to={`/animals/${a.id}`}><Button variant="ghost" size="sm" className="text-xs">View</Button></Link></td>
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
