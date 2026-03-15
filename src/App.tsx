import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import DashboardPage from "./pages/Dashboard";
import AlumniPage from "./pages/Alumni";
import JobsPage from "./pages/Jobs";
import EventsPage from "./pages/Events";
import ResumePage from "./pages/Resume";
import JobMatchPage from "./pages/JobMatch";
import MentorPage from "./pages/Mentor";
import ChatbotPage from "./pages/Chatbot";
import ProfilePage from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Protected = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/" element={<Protected><DashboardPage /></Protected>} />
            <Route path="/alumni" element={<Protected><AlumniPage /></Protected>} />
            <Route path="/jobs" element={<Protected><JobsPage /></Protected>} />
            <Route path="/events" element={<Protected><EventsPage /></Protected>} />
            <Route path="/resume" element={<Protected><ResumePage /></Protected>} />
            <Route path="/job-match" element={<Protected><JobMatchPage /></Protected>} />
            <Route path="/mentor" element={<Protected><MentorPage /></Protected>} />
            <Route path="/chatbot" element={<Protected><ChatbotPage /></Protected>} />
            <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
