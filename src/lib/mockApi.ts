// =============================================
// MOCK API LAYER — Digital Livestock Pedigree Registry
// TODO: Replace each function with real API calls
// =============================================

import {
  MOCK_ANIMALS,
  MOCK_BIRTH_RECORDS,
  MOCK_DNA_TASKS,
  MOCK_APPROVAL_TASKS,
  MOCK_NOTIFICATIONS,
  MOCK_ORGANIZATIONS,
  MOCK_TRANSFERS,
  MOCK_USERS,
  type Animal,
  type BirthRecord,
  type DnaTask,
  type ApprovalTask,
  type OwnershipTransfer,
  type Organization,
  type Notification,
  type User,
} from "./mockData";

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// =============================================
// AUTH
// TODO: Replace with real auth endpoints
// =============================================
export async function mockLogin(email: string, _password: string): Promise<User | null> {
  await delay();
  const user = Object.values(MOCK_USERS).find((u) => u.email === email);
  return user ?? null;
}

export async function mockGetUserById(id: string): Promise<User | null> {
  await delay(100);
  return MOCK_USERS[id] ?? null;
}

// =============================================
// ANIMALS
// TODO: Replace with GET /api/animals
// =============================================
export async function mockGetAnimals(filters?: {
  ownerId?: string;
  farmId?: string;
  status?: string;
  species?: string;
}): Promise<Animal[]> {
  await delay();
  let animals = [...MOCK_ANIMALS];
  if (filters?.ownerId) animals = animals.filter((a) => a.currentOwnerId === filters.ownerId);
  if (filters?.farmId) animals = animals.filter((a) => a.birthFarmId === filters.farmId);
  if (filters?.status) animals = animals.filter((a) => a.status === filters.status);
  if (filters?.species) animals = animals.filter((a) => a.species === filters.species);
  return animals;
}

export async function mockGetAnimalById(id: string): Promise<Animal | null> {
  await delay();
  return MOCK_ANIMALS.find((a) => a.id === id) ?? null;
}

// =============================================
// BIRTH RECORDS
// TODO: Replace with POST /api/birth-records
// =============================================
export async function mockGetBirthRecords(farmId?: string): Promise<BirthRecord[]> {
  await delay();
  if (farmId) return MOCK_BIRTH_RECORDS.filter((r) => r.farmId === farmId);
  return [...MOCK_BIRTH_RECORDS];
}

export async function mockCreateBirthRecord(
  data: Partial<BirthRecord>
): Promise<BirthRecord> {
  await delay(600);
  const record: BirthRecord = {
    id: `br-${Date.now()}`,
    farmId: data.farmId ?? "",
    farmName: data.farmName ?? "",
    animalName: data.animalName ?? "",
    species: data.species ?? "Bovine",
    breed: data.breed ?? "",
    sex: data.sex ?? "Male",
    dob: data.dob ?? "",
    color: data.color ?? "",
    status: "draft",
    notes: data.notes,
    tattoo: data.tattoo,
    microchipId: data.microchipId,
  };
  MOCK_BIRTH_RECORDS.push(record);
  return record;
}

// =============================================
// DNA TASKS
// TODO: Replace with GET /api/dna-tasks
// =============================================
export async function mockGetDnaTasks(labId?: string): Promise<DnaTask[]> {
  await delay();
  // In real API, filter by lab assignment
  return [...MOCK_DNA_TASKS];
}

export async function mockSubmitDnaResult(
  taskId: string,
  result: DnaTask["result"],
  notes: string
): Promise<DnaTask> {
  await delay(800);
  const task = MOCK_DNA_TASKS.find((t) => t.id === taskId);
  if (!task) throw new Error("Task not found");
  task.status = "completed";
  task.result = result;
  task.resultNotes = notes;
  task.completedAt = new Date().toISOString();
  return task;
}

// =============================================
// APPROVALS
// TODO: Replace with GET /api/approvals
// =============================================
export async function mockGetApprovalTasks(status?: string): Promise<ApprovalTask[]> {
  await delay();
  if (status) return MOCK_APPROVAL_TASKS.filter((t) => t.status === status);
  return [...MOCK_APPROVAL_TASKS];
}

export async function mockApproveTask(taskId: string, notes?: string): Promise<ApprovalTask> {
  await delay(600);
  const task = MOCK_APPROVAL_TASKS.find((t) => t.id === taskId);
  if (!task) throw new Error("Task not found");
  task.status = "approved";
  task.notes = notes ?? task.notes;
  return task;
}

export async function mockRejectTask(taskId: string, notes: string): Promise<ApprovalTask> {
  await delay(600);
  const task = MOCK_APPROVAL_TASKS.find((t) => t.id === taskId);
  if (!task) throw new Error("Task not found");
  task.status = "rejected";
  task.notes = notes;
  return task;
}

// =============================================
// OWNERSHIP TRANSFERS
// TODO: Replace with POST /api/transfers
// =============================================
export async function mockGetTransfers(ownerId?: string): Promise<OwnershipTransfer[]> {
  await delay();
  if (ownerId)
    return MOCK_TRANSFERS.filter(
      (t) => t.fromOwnerId === ownerId || t.toOwnerId === ownerId
    );
  return [...MOCK_TRANSFERS];
}

// =============================================
// ORGANIZATIONS
// TODO: Replace with GET /api/organizations
// =============================================
export async function mockGetOrganizations(): Promise<Organization[]> {
  await delay();
  return [...MOCK_ORGANIZATIONS];
}

// =============================================
// NOTIFICATIONS
// TODO: Replace with GET /api/notifications
// =============================================
export async function mockGetNotifications(userId: string): Promise<Notification[]> {
  await delay(200);
  return MOCK_NOTIFICATIONS[userId] ?? [];
}
