import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { type User, type Role, MOCK_USERS } from "@/lib/mockData";
import { mockGetNotifications } from "@/lib/mockApi";
import type { Notification } from "@/lib/mockData";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  notifications: Notification[];
  unreadCount: number;
  login: (userId: string) => void;
  logout: () => void;
  markNotificationRead: (id: string) => void;
  hasPermission: (action: PermissionAction) => boolean;
  refetchNotifications: () => void;
}

// All actions in the system
export type PermissionAction =
  | "create_birth_record"
  | "submit_birth_record"
  | "verify_dna"
  | "approve_records"
  | "reject_records"
  | "request_transfer"
  | "accept_transfer"
  | "view_pedigree"
  | "view_audit"
  | "export_registry"
  | "import_registry"
  | "manage_organizations"
  | "suspend_record"
  | "resolve_dispute"
  | "amend_record";

// Role-based permissions map
const PERMISSIONS: Record<Role, PermissionAction[]> = {
  owner: [
    "request_transfer",
    "accept_transfer",
    "view_pedigree",
    "view_audit",
  ],
  farm: [
    "create_birth_record",
    "submit_birth_record",
    "amend_record",
    "view_pedigree",
    "view_audit",
  ],
  lab: [
    "verify_dna",
    "view_pedigree",
    "view_audit",
  ],
  association: [
    "approve_records",
    "reject_records",
    "export_registry",
    "import_registry",
    "manage_organizations",
    "suspend_record",
    "resolve_dispute",
    "amend_record",
    "view_pedigree",
    "view_audit",
  ],
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const fetchNotifs = useCallback(async (uid: string) => {
    const notifs = await mockGetNotifications(uid);
    setNotifications(notifs);
  }, []);

  // Restore session from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("registry_user_id");
    if (stored && MOCK_USERS[stored]) {
      setUser(MOCK_USERS[stored]);
      fetchNotifs(stored);
    }
  }, [fetchNotifs]);

  const login = useCallback(
    (userId: string) => {
      const u = MOCK_USERS[userId];
      if (u) {
        setUser(u);
        localStorage.setItem("registry_user_id", userId);
        fetchNotifs(userId);
      }
    },
    [fetchNotifs]
  );

  const logout = useCallback(() => {
    setUser(null);
    setNotifications([]);
    localStorage.removeItem("registry_user_id");
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const hasPermission = useCallback(
    (action: PermissionAction): boolean => {
      if (!user) return false;
      return PERMISSIONS[user.role]?.includes(action) ?? false;
    },
    [user]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        notifications,
        unreadCount,
        login,
        logout,
        markNotificationRead,
        hasPermission,
        refetchNotifications: () => user && fetchNotifs(user.id),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const ROLE_LABELS: Record<Role, string> = {
  owner: "Individual Owner",
  farm: "Farm",
  lab: "DNA Laboratory",
  association: "Registry Association",
};

export const ROLE_DESCRIPTIONS: Record<Role, string> = {
  owner: "Request and accept ownership transfers. View pedigree and audit trail.",
  farm: "Create and submit birth records. Initiate DNA sample requests.",
  lab: "Verify DNA samples and attest parentage results.",
  association: "Final authority: approve/reject records, manage organizations, export registry.",
};
