// =============================================
// MOCK DATA LAYER — Digital Livestock Pedigree Registry
// TODO: Replace with real API calls to backend
// =============================================

export type Role = "owner" | "farm" | "lab" | "association";
export type RegistryStatus = "draft" | "pending" | "approved" | "rejected" | "suspended";
export type TrustLevel = "verified" | "partial" | "none";
export type Sex = "Male" | "Female";
export type TransferStatus = "requested" | "accepted" | "rejected" | "cancelled";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  orgName?: string;
  orgId?: string;
  verified: boolean;
  pendingVerification: boolean;
  avatar?: string;
}

export interface Animal {
  id: string;
  registryId: string;
  name: string;
  species: string;
  breed: string;
  sex: Sex;
  dob: string;
  birthFarm: string;
  birthFarmId: string;
  currentOwnerId: string;
  currentOwnerName: string;
  sireId?: string;
  sireName?: string;
  damId?: string;
  damName?: string;
  status: RegistryStatus;
  trustLevel: TrustLevel;
  dnaVerified: boolean;
  dnaHash?: string;
  blockchainRef?: string;
  microchipId?: string;
  tattoo?: string;
  color: string;
  weight?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  documents: Document[];
  events: RegistryEvent[];
}

export interface Document {
  id: string;
  name: string;
  type: "birth_record" | "dna_report" | "health_cert" | "ownership_deed" | "import_cert" | "other";
  hash: string;
  storageType: "off-chain";
  uploadedBy: string;
  uploadedByRole: Role;
  uploadedAt: string;
  blockchainRef?: string;
  verified: boolean;
}

export interface RegistryEvent {
  id: string;
  animalId: string;
  type: "born" | "registered" | "dna_submitted" | "dna_verified" | "approved" | "rejected" | "transferred" | "suspended" | "amended" | "dispute_opened" | "dispute_resolved" | "imported";
  description: string;
  performedBy: string;
  performedByRole: Role;
  timestamp: string;
  onChain: boolean;
  blockchainRef?: string;
  metadata?: Record<string, string>;
}

export interface BirthRecord {
  id: string;
  animalId?: string;
  farmId: string;
  farmName: string;
  animalName: string;
  species: string;
  breed: string;
  sex: Sex;
  dob: string;
  color: string;
  sireId?: string;
  damId?: string;
  tattoo?: string;
  microchipId?: string;
  status: "draft" | "submitted" | "approved" | "rejected";
  submittedAt?: string;
  notes?: string;
}

export interface DnaTask {
  id: string;
  animalId: string;
  animalName: string;
  registryId: string;
  breed: string;
  requestedBy: string;
  requestedAt: string;
  status: "pending" | "in_progress" | "completed" | "failed";
  sampleId?: string;
  result?: "parentage_confirmed" | "parentage_failed" | "identity_only";
  resultNotes?: string;
  completedAt?: string;
}

export interface ApprovalTask {
  id: string;
  type: "birth_record" | "dna_result" | "ownership_transfer" | "org_verification" | "dispute" | "amendment";
  animalId?: string;
  animalName?: string;
  registryId?: string;
  submittedBy: string;
  submittedByRole: Role;
  submittedAt: string;
  priority: "high" | "normal" | "low";
  status: "pending" | "approved" | "rejected";
  notes?: string;
}

export interface OwnershipTransfer {
  id: string;
  animalId: string;
  animalName: string;
  registryId: string;
  fromOwnerId: string;
  fromOwnerName: string;
  toOwnerId: string;
  toOwnerName: string;
  requestedAt: string;
  status: TransferStatus;
  price?: number;
  notes?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: Role;
  contactEmail: string;
  country: string;
  verified: boolean;
  pendingVerification: boolean;
  registeredAt: string;
  totalAnimals?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  timestamp: string;
  link?: string;
}

// =============================================
// MOCK USERS
// =============================================
export const MOCK_USERS: Record<string, User> = {
  owner1: {
    id: "owner1",
    name: "James Hartley",
    email: "james.hartley@email.com",
    role: "owner",
    verified: true,
    pendingVerification: false,
  },
  farm1: {
    id: "farm1",
    name: "Sarah Greenfield",
    email: "sarah@greenfield-farm.com",
    role: "farm",
    orgName: "Greenfield Cattle Farm",
    orgId: "org-farm-1",
    verified: true,
    pendingVerification: false,
  },
  lab1: {
    id: "lab1",
    name: "Dr. Marcus Webb",
    email: "mwebb@genomix-lab.com",
    role: "lab",
    orgName: "GenomiX DNA Laboratory",
    orgId: "org-lab-1",
    verified: true,
    pendingVerification: false,
  },
  assoc1: {
    id: "assoc1",
    name: "Patricia Doyle",
    email: "pdoyle@nationallivestock-assoc.org",
    role: "association",
    orgName: "National Livestock Registry Association",
    orgId: "org-assoc-1",
    verified: true,
    pendingVerification: false,
  },
  farm2_pending: {
    id: "farm2_pending",
    name: "Miguel Torres",
    email: "miguel@torres-ranch.com",
    role: "farm",
    orgName: "Torres Heritage Ranch",
    orgId: "org-farm-2",
    verified: false,
    pendingVerification: true,
  },
};

// =============================================
// MOCK ANIMALS
// =============================================
export const MOCK_ANIMALS: Animal[] = [
  {
    id: "anim-001",
    registryId: "NLR-2024-001847",
    name: "Redwood King",
    species: "Bovine",
    breed: "Angus",
    sex: "Male",
    dob: "2024-03-15",
    birthFarm: "Greenfield Cattle Farm",
    birthFarmId: "org-farm-1",
    currentOwnerId: "owner1",
    currentOwnerName: "James Hartley",
    sireId: "anim-sire-001",
    sireName: "Highfield Baron",
    damId: "anim-dam-001",
    damName: "Meadow Belle",
    status: "approved",
    trustLevel: "verified",
    dnaVerified: true,
    dnaHash: "sha256:a4b8c2d1e5f9g3h7i2j6k0l4m8n2o6p1",
    blockchainRef: "0x8f3a...b92c",
    microchipId: "985141000012345",
    tattoo: "GF-2024-K1",
    color: "Black",
    weight: 485,
    createdAt: "2024-03-20T08:30:00Z",
    updatedAt: "2024-05-10T14:20:00Z",
    notes: "Exceptional conformation score. EBV top 5% for growth.",
    documents: [
      {
        id: "doc-001",
        name: "Birth Registration Form",
        type: "birth_record",
        hash: "sha256:f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6",
        storageType: "off-chain",
        uploadedBy: "Greenfield Cattle Farm",
        uploadedByRole: "farm",
        uploadedAt: "2024-03-20T08:30:00Z",
        blockchainRef: "0x8f3a...b92c",
        verified: true,
      },
      {
        id: "doc-002",
        name: "DNA Parentage Report – GenomiX Lab",
        type: "dna_report",
        hash: "sha256:a4b8c2d1e5f9g3h7i2j6k0l4m8n2o6p1",
        storageType: "off-chain",
        uploadedBy: "GenomiX DNA Laboratory",
        uploadedByRole: "lab",
        uploadedAt: "2024-04-12T10:15:00Z",
        blockchainRef: "0x9c4b...d83f",
        verified: true,
      },
      {
        id: "doc-003",
        name: "Health & Vaccination Certificate",
        type: "health_cert",
        hash: "sha256:c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2",
        storageType: "off-chain",
        uploadedBy: "Greenfield Cattle Farm",
        uploadedByRole: "farm",
        uploadedAt: "2024-05-01T09:00:00Z",
        verified: false,
      },
    ],
    events: [
      {
        id: "evt-001",
        animalId: "anim-001",
        type: "born",
        description: "Animal born at Greenfield Cattle Farm. Birth weight: 42 kg.",
        performedBy: "Greenfield Cattle Farm",
        performedByRole: "farm",
        timestamp: "2024-03-15T06:20:00Z",
        onChain: false,
      },
      {
        id: "evt-002",
        animalId: "anim-001",
        type: "registered",
        description: "Birth record submitted for registry enrollment.",
        performedBy: "Greenfield Cattle Farm",
        performedByRole: "farm",
        timestamp: "2024-03-20T08:30:00Z",
        onChain: true,
        blockchainRef: "0x8f3a...b92c",
      },
      {
        id: "evt-003",
        animalId: "anim-001",
        type: "dna_submitted",
        description: "DNA sample submitted to GenomiX DNA Laboratory. Sample ID: GX-2024-8823.",
        performedBy: "Greenfield Cattle Farm",
        performedByRole: "farm",
        timestamp: "2024-03-28T11:00:00Z",
        onChain: false,
      },
      {
        id: "evt-004",
        animalId: "anim-001",
        type: "dna_verified",
        description: "Parentage confirmed. Sire: Highfield Baron. Dam: Meadow Belle. Result: CONFIRMED.",
        performedBy: "GenomiX DNA Laboratory",
        performedByRole: "lab",
        timestamp: "2024-04-12T10:15:00Z",
        onChain: true,
        blockchainRef: "0x9c4b...d83f",
      },
      {
        id: "evt-005",
        animalId: "anim-001",
        type: "approved",
        description: "Registry enrollment approved by National Livestock Registry Association.",
        performedBy: "National Livestock Registry Association",
        performedByRole: "association",
        timestamp: "2024-05-10T14:20:00Z",
        onChain: true,
        blockchainRef: "0x2a7e...f614",
      },
    ],
  },
  {
    id: "anim-002",
    registryId: "NLR-2024-001848",
    name: "Prairie Rose",
    species: "Bovine",
    breed: "Hereford",
    sex: "Female",
    dob: "2024-04-02",
    birthFarm: "Greenfield Cattle Farm",
    birthFarmId: "org-farm-1",
    currentOwnerId: "owner1",
    currentOwnerName: "James Hartley",
    status: "pending",
    trustLevel: "partial",
    dnaVerified: false,
    microchipId: "985141000012346",
    tattoo: "GF-2024-H2",
    color: "Red/White",
    weight: 390,
    createdAt: "2024-04-08T09:15:00Z",
    updatedAt: "2024-04-08T09:15:00Z",
    documents: [
      {
        id: "doc-004",
        name: "Birth Registration Form",
        type: "birth_record",
        hash: "sha256:d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9",
        storageType: "off-chain",
        uploadedBy: "Greenfield Cattle Farm",
        uploadedByRole: "farm",
        uploadedAt: "2024-04-08T09:15:00Z",
        verified: false,
      },
    ],
    events: [
      {
        id: "evt-006",
        animalId: "anim-002",
        type: "born",
        description: "Animal born at Greenfield Cattle Farm.",
        performedBy: "Greenfield Cattle Farm",
        performedByRole: "farm",
        timestamp: "2024-04-02T04:30:00Z",
        onChain: false,
      },
      {
        id: "evt-007",
        animalId: "anim-002",
        type: "registered",
        description: "Birth record submitted. Awaiting DNA verification and Association approval.",
        performedBy: "Greenfield Cattle Farm",
        performedByRole: "farm",
        timestamp: "2024-04-08T09:15:00Z",
        onChain: true,
        blockchainRef: "0x5d2f...a891",
      },
    ],
  },
  {
    id: "anim-003",
    registryId: "NLR-2023-009341",
    name: "Ironclad Prince",
    species: "Bovine",
    breed: "Simmental",
    sex: "Male",
    dob: "2023-11-18",
    birthFarm: "Greenfield Cattle Farm",
    birthFarmId: "org-farm-1",
    currentOwnerId: "owner1",
    currentOwnerName: "James Hartley",
    sireId: "anim-sire-002",
    sireName: "Copper Ridge Max",
    damId: "anim-dam-002",
    damName: "Silver Creek Lady",
    status: "approved",
    trustLevel: "verified",
    dnaVerified: true,
    dnaHash: "sha256:b5c9d3e7f1g5h9i3j7k1l5m9n3o7p2",
    blockchainRef: "0x3c8d...e741",
    microchipId: "985141000011001",
    tattoo: "GF-2023-P8",
    color: "Yellow",
    weight: 612,
    createdAt: "2023-11-25T10:00:00Z",
    updatedAt: "2024-01-15T16:30:00Z",
    documents: [],
    events: [],
  },
  {
    id: "anim-004",
    registryId: "NLR-2024-001901",
    name: "Valley Sunrise",
    species: "Ovine",
    breed: "Merino",
    sex: "Female",
    dob: "2024-05-20",
    birthFarm: "Greenfield Cattle Farm",
    birthFarmId: "org-farm-1",
    currentOwnerId: "owner1",
    currentOwnerName: "James Hartley",
    status: "draft",
    trustLevel: "none",
    dnaVerified: false,
    color: "White",
    createdAt: "2024-05-21T08:00:00Z",
    updatedAt: "2024-05-21T08:00:00Z",
    documents: [],
    events: [],
  },
];

// =============================================
// MOCK DNA TASKS
// =============================================
export const MOCK_DNA_TASKS: DnaTask[] = [
  {
    id: "dna-001",
    animalId: "anim-002",
    animalName: "Prairie Rose",
    registryId: "NLR-2024-001848",
    breed: "Hereford",
    requestedBy: "Greenfield Cattle Farm",
    requestedAt: "2024-04-10T08:00:00Z",
    status: "pending",
    sampleId: "GX-2024-9901",
  },
  {
    id: "dna-002",
    animalId: "anim-005",
    animalName: "Copperton Duke",
    registryId: "NLR-2024-001855",
    breed: "Limousin",
    requestedBy: "Torres Heritage Ranch",
    requestedAt: "2024-04-15T10:00:00Z",
    status: "in_progress",
    sampleId: "GX-2024-9945",
  },
  {
    id: "dna-003",
    animalId: "anim-001",
    animalName: "Redwood King",
    registryId: "NLR-2024-001847",
    breed: "Angus",
    requestedBy: "Greenfield Cattle Farm",
    requestedAt: "2024-03-28T11:00:00Z",
    status: "completed",
    sampleId: "GX-2024-8823",
    result: "parentage_confirmed",
    resultNotes: "Parentage fully confirmed. Sire: Highfield Baron, Dam: Meadow Belle.",
    completedAt: "2024-04-12T10:15:00Z",
  },
];

// =============================================
// MOCK APPROVAL TASKS
// =============================================
export const MOCK_APPROVAL_TASKS: ApprovalTask[] = [
  {
    id: "appr-001",
    type: "birth_record",
    animalId: "anim-002",
    animalName: "Prairie Rose",
    registryId: "NLR-2024-001848",
    submittedBy: "Greenfield Cattle Farm",
    submittedByRole: "farm",
    submittedAt: "2024-04-08T09:15:00Z",
    priority: "normal",
    status: "pending",
  },
  {
    id: "appr-002",
    type: "org_verification",
    submittedBy: "Torres Heritage Ranch",
    submittedByRole: "farm",
    submittedAt: "2024-05-18T14:00:00Z",
    priority: "high",
    status: "pending",
    notes: "New organization registration. Documents attached for review.",
  },
  {
    id: "appr-003",
    type: "ownership_transfer",
    animalId: "anim-001",
    animalName: "Redwood King",
    registryId: "NLR-2024-001847",
    submittedBy: "James Hartley",
    submittedByRole: "owner",
    submittedAt: "2024-05-05T11:30:00Z",
    priority: "normal",
    status: "approved",
    notes: "Transfer to verified owner. All documentation in order.",
  },
  {
    id: "appr-004",
    type: "dna_result",
    animalId: "anim-002",
    animalName: "Prairie Rose",
    registryId: "NLR-2024-001848",
    submittedBy: "GenomiX DNA Laboratory",
    submittedByRole: "lab",
    submittedAt: "2024-05-20T09:00:00Z",
    priority: "normal",
    status: "pending",
  },
];

// =============================================
// MOCK OWNERSHIP TRANSFERS
// =============================================
export const MOCK_TRANSFERS: OwnershipTransfer[] = [
  {
    id: "tr-001",
    animalId: "anim-003",
    animalName: "Ironclad Prince",
    registryId: "NLR-2023-009341",
    fromOwnerId: "prev-owner-1",
    fromOwnerName: "Thomas O'Brien",
    toOwnerId: "owner1",
    toOwnerName: "James Hartley",
    requestedAt: "2024-01-10T10:00:00Z",
    status: "accepted",
  },
];

// =============================================
// MOCK BIRTH RECORDS (Farm)
// =============================================
export const MOCK_BIRTH_RECORDS: BirthRecord[] = [
  {
    id: "br-001",
    animalId: "anim-001",
    farmId: "org-farm-1",
    farmName: "Greenfield Cattle Farm",
    animalName: "Redwood King",
    species: "Bovine",
    breed: "Angus",
    sex: "Male",
    dob: "2024-03-15",
    color: "Black",
    tattoo: "GF-2024-K1",
    microchipId: "985141000012345",
    status: "approved",
    submittedAt: "2024-03-20T08:30:00Z",
  },
  {
    id: "br-002",
    animalId: "anim-002",
    farmId: "org-farm-1",
    farmName: "Greenfield Cattle Farm",
    animalName: "Prairie Rose",
    species: "Bovine",
    breed: "Hereford",
    sex: "Female",
    dob: "2024-04-02",
    color: "Red/White",
    tattoo: "GF-2024-H2",
    microchipId: "985141000012346",
    status: "submitted",
    submittedAt: "2024-04-08T09:15:00Z",
  },
  {
    id: "br-003",
    farmId: "org-farm-1",
    farmName: "Greenfield Cattle Farm",
    animalName: "Untitled Calf #3",
    species: "Bovine",
    breed: "Angus",
    sex: "Female",
    dob: "2024-05-28",
    color: "Black",
    status: "draft",
    notes: "Birth weight: 38 kg. Mother: Meadow Belle.",
  },
];

// =============================================
// MOCK NOTIFICATIONS
// =============================================
export const MOCK_NOTIFICATIONS: Record<string, Notification[]> = {
  owner1: [
    {
      id: "notif-001",
      title: "DNA Verification Complete",
      message: "Redwood King (NLR-2024-001847) parentage has been confirmed by GenomiX Lab.",
      type: "success",
      read: false,
      timestamp: "2024-04-12T10:15:00Z",
      link: "/animals/anim-001",
    },
    {
      id: "notif-002",
      title: "Animal Approved",
      message: "Prairie Rose (NLR-2024-001848) is awaiting DNA verification before final approval.",
      type: "info",
      read: false,
      timestamp: "2024-04-08T09:30:00Z",
      link: "/animals/anim-002",
    },
    {
      id: "notif-003",
      title: "Transfer Completed",
      message: "Ownership of Ironclad Prince (NLR-2023-009341) has been transferred to your account.",
      type: "success",
      read: true,
      timestamp: "2024-01-15T16:30:00Z",
      link: "/animals/anim-003",
    },
  ],
  farm1: [
    {
      id: "notif-004",
      title: "Record Approved",
      message: "Birth record for Redwood King has been approved by the Association.",
      type: "success",
      read: false,
      timestamp: "2024-05-10T14:20:00Z",
    },
    {
      id: "notif-005",
      title: "DNA Sample Requested",
      message: "DNA verification request submitted for Prairie Rose. Sample ID: GX-2024-9901.",
      type: "info",
      read: true,
      timestamp: "2024-04-10T08:00:00Z",
    },
  ],
  lab1: [
    {
      id: "notif-006",
      title: "New Verification Task",
      message: "New DNA verification task assigned: Prairie Rose (NLR-2024-001848).",
      type: "info",
      read: false,
      timestamp: "2024-04-10T09:00:00Z",
    },
  ],
  assoc1: [
    {
      id: "notif-007",
      title: "Org Verification Pending",
      message: "Torres Heritage Ranch has submitted registration documents for review.",
      type: "warning",
      read: false,
      timestamp: "2024-05-18T14:00:00Z",
    },
    {
      id: "notif-008",
      title: "New Birth Record",
      message: "Prairie Rose birth record submitted by Greenfield Cattle Farm.",
      type: "info",
      read: false,
      timestamp: "2024-04-08T09:15:00Z",
    },
  ],
};

// =============================================
// MOCK ORGANIZATIONS
// =============================================
export const MOCK_ORGANIZATIONS: Organization[] = [
  {
    id: "org-farm-1",
    name: "Greenfield Cattle Farm",
    type: "farm",
    contactEmail: "sarah@greenfield-farm.com",
    country: "United States",
    verified: true,
    pendingVerification: false,
    registeredAt: "2020-03-15T00:00:00Z",
    totalAnimals: 47,
  },
  {
    id: "org-lab-1",
    name: "GenomiX DNA Laboratory",
    type: "lab",
    contactEmail: "contact@genomix-lab.com",
    country: "United States",
    verified: true,
    pendingVerification: false,
    registeredAt: "2018-07-01T00:00:00Z",
  },
  {
    id: "org-farm-2",
    name: "Torres Heritage Ranch",
    type: "farm",
    contactEmail: "miguel@torres-ranch.com",
    country: "United States",
    verified: false,
    pendingVerification: true,
    registeredAt: "2024-05-18T00:00:00Z",
    totalAnimals: 0,
  },
];

// =============================================
// HELPER: Format date
// =============================================
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function truncateHash(hash: string): string {
  if (hash.startsWith("sha256:")) {
    const h = hash.replace("sha256:", "");
    return `sha256:${h.slice(0, 8)}...${h.slice(-6)}`;
  }
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}
