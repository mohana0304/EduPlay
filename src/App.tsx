import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LoginForm } from "@/components/auth/LoginForm";
import { StudentDashboard } from "@/components/student/StudentDashboard";
import { TeacherDashboard } from "@/components/teacher/TeacherDashboard";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<{role: string; userData: any} | null>(null);

  const handleLogin = (role: string, userData: any) => {
    setUser({ role, userData });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        
        {!user ? (
          <LoginForm onLogin={handleLogin} />
        ) : user.role === "student" ? (
          <StudentDashboard userData={user.userData} onLogout={handleLogout} />
        ) : user.role === "teacher" ? (
          <TeacherDashboard userData={user.userData} onLogout={handleLogout} />
        ) : (
          <LoginForm onLogin={handleLogin} />
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
