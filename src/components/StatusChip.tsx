import { type RegistryStatus } from "@/lib/mockData";

interface StatusChipProps {
  status: RegistryStatus | string;
  className?: string;
}

const STATUS_MAP: Record<string, string> = {
  approved: "status-chip-approved",
  pending: "status-chip-pending",
  rejected: "status-chip-rejected",
  suspended: "status-chip-suspended",
  draft: "status-chip-draft",
  unverified: "status-chip-unverified",
  submitted: "status-chip-pending",
  in_progress: "status-chip-pending",
  completed: "status-chip-approved",
  failed: "status-chip-rejected",
  requested: "status-chip-pending",
  accepted: "status-chip-approved",
  cancelled: "status-chip-suspended",
};

const STATUS_LABEL: Record<string, string> = {
  in_progress: "In Progress",
  submitted: "Submitted",
};

export default function StatusChip({ status, className }: StatusChipProps) {
  const cls = STATUS_MAP[status] ?? "status-chip-draft";
  const label = STATUS_LABEL[status] ?? status.charAt(0).toUpperCase() + status.slice(1);
  return <span className={`${cls} ${className ?? ""}`}>{label}</span>;
}
