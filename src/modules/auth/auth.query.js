import { useAuthStore } from "@app/store/authStore";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { login, logout } from "./auth.api";
import { decodeToken } from "./auth.utils";

const ADMIN_ROLES = ["admin", "demo-admin"];

export const useLoginMutation = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (credentials) => {
      const response = await login(credentials);
      const token = response?.data?.accessToken ?? "";
      const user = decodeToken(token);
      const isAdmin = ADMIN_ROLES.includes(user?.role);

      return {
        ...response,
        user,
        token,
        isAdmin,
      };
    },
    onSuccess: ({ user, token, isAdmin }) => {
      if (isAdmin) {
        setAuth(user, token);
      }
    },
  });
};

export const useLogoutMutation = () => {
  const logoutAction = useAuthStore((state) => state.logout);
  const qc = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      logoutAction();
      qc.clear();
    },
  });
};
