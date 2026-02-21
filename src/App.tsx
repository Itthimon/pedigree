import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import AppShell from "@/components/AppShell";

// Public pages
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import FAQ from "./pages/public/FAQ";

// Dashboards
import OwnerDashboard from "./pages/dashboard/OwnerDashboard";
import FarmDashboard from "./pages/dashboard/FarmDashboard";
import LabDashboard from "./pages/dashboard/LabDashboard";
import AssociationDashboard from "./pages/dashboard/AssociationDashboard";

// Core pages
import AnimalsList from "./pages/animals/AnimalsList";
import AnimalProfile from "./pages/animals/AnimalProfile";
import ApprovalInbox from "./pages/approvals/ApprovalInbox";
import DnaTasks from "./pages/dna/DnaTasks";
import CreateBirthRecord from "./pages/birth-records/CreateBirthRecord";
import Organizations from "./pages/organizations/Organizations";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function DashboardRouter() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "farm") return <FarmDashboard />;
  if (user.role === "lab") return <LabDashboard />;
  if (user.role === "association") return <AssociationDashboard />;
  return <OwnerDashboard />;
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <AppShell>{children}</AppShell>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/terms" element={<FAQ />} />

      {/* Protected app */}
      <Route path="/dashboard" element={<ProtectedRoute><DashboardRouter /></ProtectedRoute>} />
      <Route path="/animals" element={<ProtectedRoute><AnimalsList /></ProtectedRoute>} />
      <Route path="/animals/:id" element={<ProtectedRoute><AnimalProfile /></ProtectedRoute>} />
      <Route path="/approvals" element={<ProtectedRoute><ApprovalInbox /></ProtectedRoute>} />
      <Route path="/dna-tasks" element={<ProtectedRoute><DnaTasks /></ProtectedRoute>} />
      <Route path="/birth-records" element={<ProtectedRoute><FarmDashboard /></ProtectedRoute>} />
      <Route path="/birth-records/new" element={<ProtectedRoute><CreateBirthRecord /></ProtectedRoute>} />
      <Route path="/organizations" element={<ProtectedRoute><Organizations /></ProtectedRoute>} />
      <Route path="/transfers" element={<ProtectedRoute><OwnerDashboard /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
