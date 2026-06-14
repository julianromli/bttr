import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

export function useAuthNavigation() {
  const navigate = useNavigate({ from: "/login" });

  const navigateToDashboard = () => {
    navigate({ to: "/dashboard" });
  };

  const handleAuthError = (error: { error: { message?: string; statusText?: string } }) => {
    toast.error(error.error.message || error.error.statusText);
  };

  const handleAuthSuccess = (message: string) => {
    navigateToDashboard();
    toast.success(message);
  };

  return {
    isPending: authClient.useSession().isPending,
    handleAuthError,
    handleAuthSuccess,
  };
}
