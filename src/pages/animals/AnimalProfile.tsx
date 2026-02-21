import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { mockGetAnimalById } from "@/lib/mockApi";
import { type Animal, formatDate, formatDateTime, truncateHash } from "@/lib/mockData";
import StatusChip from "@/components/StatusChip";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Shield, FileText, GitMerge, Clock, ExternalLink, Hash, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const EVENT_ICONS: Record<string, string> = {
  born: "🐄", registered: "📋", dna_submitted: "🧬", dna_verified: "✅",
  approved: "🏛️", rejected: "❌", transferred: "🔄", suspended: "⏸️",
  amended: "✏️", dispute_opened: "⚠️", dispute_resolved: "🤝",
};

export default function AnimalProfile() {
  const { id } = useParams<{ id: string }>();
  const { user, hasPermission } = useAuth();
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    mockGetAnimalById(id).then((a) => { setAnimal(a); setLoading(false); });
  }, [id]);

  if (loading) return <div className="p-12 text-center text-sm text-muted-foreground animate-pulse">Loading animal record…</div>;
  if (!animal) return (
    <div className="p-12 text-center">
      <p className="font-medium">Animal not found</p>
      <Link to="/animals"><Button variant="outline" size="sm" className="mt-4">Back to Animals</Button></Link>
    </div>
  );

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center gap-4">
          <Link to="/animals"><Button variant="ghost" size="sm" className="gap-1.5"><ChevronLeft className="w-4 h-4" /> Back</Button></Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold">{animal.name}</h1>
              <StatusChip status={animal.status} />
              <span className={`trust-badge-${animal.trustLevel}`}>
                {animal.trustLevel === "verified" ? "✓ Verified" : animal.trustLevel === "partial" ? "~ Partial" : "✗ Unverified"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              <span className="font-mono">{animal.registryId}</span> · {animal.species} · {animal.breed}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasPermission("request_transfer") && animal.currentOwnerId === user?.id && (
            <Link to={`/transfers/new?animalId=${animal.id}`}>
              <Button size="sm" variant="outline" className="gap-1.5"><GitMerge className="w-3.5 h-3.5" /> Transfer</Button>
            </Link>
          )}
          {hasPermission("approve_records") && animal.status === "pending" && (
            <Link to="/approvals">
              <Button size="sm" className="gap-1.5"><Shield className="w-3.5 h-3.5" /> Review</Button>
            </Link>
          )}
        </div>
      </div>

      <div className="p-6">
        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pedigree">Pedigree</TabsTrigger>
            <TabsTrigger value="documents">Documents ({animal.documents.length})</TabsTrigger>
            <TabsTrigger value="audit">Audit Trail ({animal.events.length})</TabsTrigger>
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="registry-card p-5">
                  <h3 className="section-header text-sm font-semibold">Identity</h3>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                    {[
                      ["Registry ID", <span className="font-mono text-xs">{animal.registryId}</span>],
                      ["Name", animal.name],
                      ["Species", animal.species],
                      ["Breed", animal.breed],
                      ["Sex", animal.sex],
                      ["Date of Birth", formatDate(animal.dob)],
                      ["Color", animal.color],
                      ["Weight", animal.weight ? `${animal.weight} kg` : "—"],
                      ["Microchip", <span className="font-mono text-xs">{animal.microchipId ?? "—"}</span>],
                      ["Tattoo", animal.tattoo ?? "—"],
                    ].map(([label, value]) => (
                      <div key={String(label)}>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">{label}</p>
                        <p className="mt-0.5">{value as React.ReactNode}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {animal.notes && (
                  <div className="registry-card p-5">
                    <h3 className="section-header text-sm font-semibold">Notes</h3>
                    <p className="text-sm text-muted-foreground">{animal.notes}</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="registry-card p-5">
                  <h3 className="section-header text-sm font-semibold">Ownership</h3>
                  <div className="space-y-3 text-sm">
                    <div><p className="text-xs text-muted-foreground">Current Owner</p><p className="font-medium">{animal.currentOwnerName}</p></div>
                    <div><p className="text-xs text-muted-foreground">Birth Farm</p><p>{animal.birthFarm}</p></div>
                  </div>
                </div>

                <div className="registry-card p-5">
                  <h3 className="section-header text-sm font-semibold">Blockchain</h3>
                  {animal.blockchainRef ? (
                    <div className="space-y-2">
                      <div><p className="text-xs text-muted-foreground">Reference</p><p className="font-mono text-xs">{animal.blockchainRef}</p></div>
                      {animal.dnaHash && (
                        <div><p className="text-xs text-muted-foreground">DNA Hash</p><p className="font-mono text-xs break-all">{truncateHash(animal.dnaHash)}</p></div>
                      )}
                      <span className="badge-onchain">On-Chain</span>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Not yet recorded on-chain</p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Pedigree */}
          <TabsContent value="pedigree">
            <div className="registry-card p-6">
              <h3 className="section-header text-sm font-semibold">Pedigree Tree</h3>
              <div className="flex items-center gap-8 overflow-x-auto py-4">
                <div className="text-center flex-shrink-0">
                  <div className="registry-card p-3 w-40">
                    <p className="text-xs font-semibold text-primary">{animal.name}</p>
                    <p className="text-xs text-muted-foreground">{animal.breed} · {animal.sex}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(animal.dob)}</p>
                    <StatusChip status={animal.status} className="mt-1" />
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <div className="space-y-4 flex-shrink-0">
                  {animal.sireName ? (
                    <div className="registry-card p-3 w-40 border-l-4 border-l-primary">
                      <p className="text-xs text-muted-foreground">Sire (Father)</p>
                      <p className="text-xs font-semibold">{animal.sireName}</p>
                      <p className="font-mono text-xs text-muted-foreground">{animal.sireId?.slice(0, 12)}…</p>
                    </div>
                  ) : (
                    <div className="registry-card p-3 w-40 opacity-50">
                      <p className="text-xs text-muted-foreground">Sire — Unknown</p>
                    </div>
                  )}
                  {animal.damName ? (
                    <div className="registry-card p-3 w-40 border-l-4 border-l-accent-foreground">
                      <p className="text-xs text-muted-foreground">Dam (Mother)</p>
                      <p className="text-xs font-semibold">{animal.damName}</p>
                      <p className="font-mono text-xs text-muted-foreground">{animal.damId?.slice(0, 12)}…</p>
                    </div>
                  ) : (
                    <div className="registry-card p-3 w-40 opacity-50">
                      <p className="text-xs text-muted-foreground">Dam — Unknown</p>
                    </div>
                  )}
                </div>
              </div>
              {!animal.dnaVerified && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-700">
                  ⚠️ Parentage has not been DNA-verified. Pedigree data is based on farm records only.
                </div>
              )}
            </div>
          </TabsContent>

          {/* Documents */}
          <TabsContent value="documents">
            <div className="registry-card overflow-hidden">
              {animal.documents.length === 0 ? (
                <div className="p-12 text-center"><FileText className="w-10 h-10 mx-auto mb-3 opacity-30" /><p className="text-sm">No documents attached</p></div>
              ) : (
                <table className="registry-table">
                  <thead><tr><th>Document</th><th>Type</th><th>Uploaded By</th><th>Date</th><th>Hash</th><th>Storage</th><th>Verified</th></tr></thead>
                  <tbody>
                    {animal.documents.map((doc) => (
                      <tr key={doc.id}>
                        <td className="font-medium text-sm">{doc.name}</td>
                        <td className="text-xs capitalize text-muted-foreground">{doc.type.replace("_", " ")}</td>
                        <td className="text-xs text-muted-foreground">{doc.uploadedBy}</td>
                        <td className="text-xs text-muted-foreground">{formatDate(doc.uploadedAt)}</td>
                        <td>
                          <div className="flex items-center gap-1.5">
                            <Hash className="w-3 h-3 text-muted-foreground" />
                            <span className="font-mono text-xs">{truncateHash(doc.hash)}</span>
                          </div>
                        </td>
                        <td><span className="badge-offchain">Off-Chain</span>{doc.blockchainRef && <span className="badge-onchain ml-1">Hash On-Chain</span>}</td>
                        <td>{doc.verified ? <span className="status-chip-approved">Verified</span> : <span className="status-chip-pending">Pending</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </TabsContent>

          {/* Audit trail */}
          <TabsContent value="audit">
            <div className="registry-card p-6">
              {animal.events.length === 0 ? (
                <div className="text-center py-8"><Clock className="w-10 h-10 mx-auto mb-3 opacity-30" /><p className="text-sm">No events recorded</p></div>
              ) : (
                <div>
                  {animal.events.map((evt, i) => (
                    <div key={evt.id} className="timeline-item">
                      <div className="w-8 h-8 rounded-full bg-muted border-2 border-border flex items-center justify-center text-sm flex-shrink-0 z-10">
                        {EVENT_ICONS[evt.type] ?? "📌"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-medium capitalize">{evt.type.replace(/_/g, " ")}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{evt.description}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`role-badge-${evt.performedByRole}`}>{evt.performedBy}</span>
                              {evt.onChain && evt.blockchainRef && (
                                <span className="badge-onchain flex items-center gap-1">
                                  <ExternalLink className="w-2.5 h-2.5" /> {evt.blockchainRef}
                                </span>
                              )}
                              {!evt.onChain && <span className="badge-offchain">Off-Chain</span>}
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground flex-shrink-0">{formatDateTime(evt.timestamp)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
