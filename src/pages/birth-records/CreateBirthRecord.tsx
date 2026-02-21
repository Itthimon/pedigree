import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { mockCreateBirthRecord } from "@/lib/mockApi";
import { useAuth } from "@/contexts/AuthContext";

export default function CreateBirthRecord() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<{ animalName: string; species: string; breed: string; sex: "Male" | "Female"; dob: string; color: string; tattoo: string; microchipId: string; sireId: string; damId: string; notes: string }>({ animalName: "", species: "Bovine", breed: "", sex: "Male", dob: "", color: "", tattoo: "", microchipId: "", sireId: "", damId: "", notes: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async (submit: boolean) => {
    setLoading(true);
    await mockCreateBirthRecord({ ...form, farmId: user?.orgId, farmName: user?.orgName, status: submit ? "submitted" : "draft" });
    setLoading(false);
    if (submit) setSubmitted(true); else navigate("/birth-records");
  };

  if (submitted) return (
    <div className="p-12 text-center animate-fade-in">
      <div className="w-14 h-14 rounded-full bg-registry-green-light flex items-center justify-center mx-auto mb-4"><FileText className="w-7 h-7 text-registry-green" /></div>
      <h2 className="text-lg font-bold mb-2">Birth Record Submitted</h2>
      <p className="text-sm text-muted-foreground mb-1">Record submitted to the Association for review.</p>
      <div className="p-3 bg-accent/30 border border-border rounded text-xs text-muted-foreground inline-flex items-start gap-2 mt-4 text-left max-w-sm">
        <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
        <span><strong>On-Chain:</strong> Submission hash recorded. <strong>Off-Chain:</strong> Full record in encrypted storage.</span>
      </div>
      <div className="mt-6 flex gap-3 justify-center">
        <Button onClick={() => navigate("/birth-records")}>View All Records</Button>
        <Button variant="outline" onClick={() => { setSubmitted(false); setForm({ animalName: "", species: "Bovine", breed: "", sex: "Male" as const, dob: "", color: "", tattoo: "", microchipId: "", sireId: "", damId: "", notes: "" }); }}>New Record</Button>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div><h1 className="text-lg font-bold">New Birth Record</h1><p className="text-xs text-muted-foreground mt-0.5">{user?.orgName}</p></div>
      </div>
      <div className="p-6 max-w-2xl space-y-6">
        <div className="registry-card p-6 space-y-4">
          <h3 className="font-semibold text-sm border-b border-border pb-2">Animal Identity</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><Label className="text-xs font-semibold uppercase tracking-wide">Animal Name</Label><Input className="mt-1" value={form.animalName} onChange={(e) => set("animalName", e.target.value)} placeholder="e.g., Redwood King" /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Species</Label>
              <select className="w-full mt-1 py-2 px-3 text-sm border border-border rounded-md bg-card" value={form.species} onChange={(e) => set("species", e.target.value)}>
                {["Bovine", "Ovine", "Caprine", "Equine", "Porcine"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Breed</Label><Input className="mt-1" value={form.breed} onChange={(e) => set("breed", e.target.value)} placeholder="e.g., Angus" /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Sex</Label>
              <select className="w-full mt-1 py-2 px-3 text-sm border border-border rounded-md bg-card" value={form.sex} onChange={(e) => set("sex", e.target.value)}>
                <option>Male</option><option>Female</option>
              </select>
            </div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Date of Birth</Label><Input className="mt-1" type="date" value={form.dob} onChange={(e) => set("dob", e.target.value)} /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Color</Label><Input className="mt-1" value={form.color} onChange={(e) => set("color", e.target.value)} placeholder="e.g., Black" /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Tattoo ID</Label><Input className="mt-1" value={form.tattoo} onChange={(e) => set("tattoo", e.target.value)} placeholder="e.g., GF-2024-K1" /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Microchip ID</Label><Input className="mt-1" value={form.microchipId} onChange={(e) => set("microchipId", e.target.value)} placeholder="15-digit ISO" /></div>
          </div>
          <h3 className="font-semibold text-sm border-b border-border pb-2 pt-2">Parentage</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Sire Registry ID</Label><Input className="mt-1" value={form.sireId} onChange={(e) => set("sireId", e.target.value)} placeholder="NLR-XXXX-XXXXXX" /></div>
            <div><Label className="text-xs font-semibold uppercase tracking-wide">Dam Registry ID</Label><Input className="mt-1" value={form.damId} onChange={(e) => set("damId", e.target.value)} placeholder="NLR-XXXX-XXXXXX" /></div>
          </div>
          <div><Label className="text-xs font-semibold uppercase tracking-wide">Notes</Label><Textarea className="mt-1" value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={3} placeholder="Birth weight, observations…" /></div>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => handleSave(false)} variant="outline" disabled={loading}>Save as Draft</Button>
          <Button onClick={() => handleSave(true)} disabled={loading || !form.animalName || !form.breed || !form.dob}>{loading ? "Submitting…" : "Submit for Approval"}</Button>
        </div>
      </div>
    </div>
  );
}
