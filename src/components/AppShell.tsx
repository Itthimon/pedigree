import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShieldCheck, LayoutDashboard, PawPrint, FileText, FlaskConical,
  GitMerge, CheckSquare, Bell, Search, Menu, X, LogOut, Building2,
  ChevronDown, User, AlertCircle, Users
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Role } from "@/lib/mockData";
import { formatDateTime } from "@/lib/mockData";

const NAV_ITEMS: Record<Role, Array<{ icon: typeof LayoutDashboard; label: string; to: string }>> = {
  owner: [
    { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
    { icon: PawPrint, label: "My Animals", to: "/animals" },
    { icon: GitMerge, label: "Transfers", to: "/transfers" },
  ],
  farm: [
    { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
    { icon: PawPrint, label: "Animals", to: "/animals" },
    { icon: FileText, label: "Birth Records", to: "/birth-records" },
  ],
  lab: [
    { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
    { icon: FlaskConical, label: "DNA Tasks", to: "/dna-tasks" },
    { icon: PawPrint, label: "Animals", to: "/animals" },
  ],
  association: [
    { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard" },
    { icon: CheckSquare, label: "Approval Inbox", to: "/approvals" },
    { icon: PawPrint, label: "All Animals", to: "/animals" },
    { icon: Users, label: "Organizations", to: "/organizations" },
  ],
};

const ROLE_BADGE_CLASS: Record<Role, string> = {
  owner: "role-badge-owner",
  farm: "role-badge-farm",
  lab: "role-badge-lab",
  association: "role-badge-association",
};

const ROLE_LABELS: Record<Role, string> = {
  owner: "Individual Owner",
  farm: "Farm",
  lab: "DNA Laboratory",
  association: "Association",
};

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const { user, logout, notifications, unreadCount, markNotificationRead } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  if (!user) return null;

  const navItems = NAV_ITEMS[user.role] ?? [];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (to: string) => location.pathname === to || (to !== "/dashboard" && location.pathname.startsWith(to));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Pending verification banner */}
      {user.pendingVerification && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center gap-2 text-amber-800 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>Your organization <strong>{user.orgName}</strong> is pending verification by the Association. You can view the system but cannot submit records yet.</span>
        </div>
      )}

      {/* Top nav */}
      <header className="bg-card border-b border-border h-14 flex items-center px-4 gap-4 sticky top-0 z-40">
        {/* Mobile sidebar toggle */}
        <button
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-7 h-7 rounded bg-primary flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm hidden sm:block">NLR Registry</span>
        </Link>

        {/* Global search */}
        <div className="flex-1 max-w-md mx-4 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search registry ID, animal name, owner…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-muted border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring focus:border-ring"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); setUserMenuOpen(false); }}
              className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-full mt-1 w-80 bg-card border border-border rounded-md shadow-card-md z-50 overflow-hidden">
                <div className="px-4 py-2.5 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-semibold">Notifications</span>
                  {unreadCount > 0 && <span className="text-xs text-muted-foreground">{unreadCount} unread</span>}
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-muted-foreground text-center py-8">No notifications</p>
                  ) : (
                    notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => { markNotificationRead(n.id); if (n.link) navigate(n.link); setNotifOpen(false); }}
                        className={`w-full text-left px-4 py-3 border-b border-border hover:bg-muted transition-colors ${!n.read ? "bg-accent/30" : ""}`}
                      >
                        <p className={`text-xs font-semibold ${!n.read ? "text-foreground" : "text-muted-foreground"}`}>{n.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatDateTime(n.timestamp)}</p>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => { setUserMenuOpen(!userMenuOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-muted transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold leading-tight">{user.name}</p>
                <span className={ROLE_BADGE_CLASS[user.role]}>{ROLE_LABELS[user.role]}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-md shadow-card-md z-50">
                <div className="px-3 py-2.5 border-b border-border">
                  <p className="text-xs font-semibold">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  {user.orgName && <p className="text-xs text-muted-foreground truncate mt-0.5">{user.orgName}</p>}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={`
          fixed md:static inset-y-0 left-0 z-30 w-56 flex-shrink-0 flex flex-col
          transition-transform duration-200
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          bg-sidebar border-r
        `} style={{ borderColor: "hsl(var(--sidebar-border))", top: sidebarOpen ? 0 : 56 }}>
          {/* Org info */}
          {user.orgName && (
            <div className="px-4 py-3 border-b" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "hsl(var(--sidebar-foreground))", opacity: 0.6 }} />
                <p className="text-xs font-medium truncate" style={{ color: "hsl(var(--sidebar-foreground))" }}>{user.orgName}</p>
              </div>
              {user.pendingVerification && (
                <span className="status-chip-pending mt-1 text-xs">Pending Verification</span>
              )}
            </div>
          )}
          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`sidebar-nav-item ${isActive(item.to) ? "active" : ""}`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="px-3 py-4 border-t" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
            <button onClick={handleLogout} className="sidebar-nav-item w-full">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-20 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto min-h-0">
          {children}
        </main>
      </div>
    </div>
  );
}
