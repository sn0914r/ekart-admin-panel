import { useCallback, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { logger } from "@utils/logger";
import { ROUTES } from "@constants/routes";
import { useLoginMutation } from "../auth.query";
import { loginSchema } from "../auth.schema";

const notifyLoginSuccess = (email, source, isDemoAdmin) => {
  if (source) {
    toast.success(`Admin ${email} received from ${source}`);
  } else {
    toast.success("Successfully Logged in");
  }

  if (isDemoAdmin) {
    toast.info(
      "You're viewing a demo admin account — all data is read-only. Feel free to explore!",
      { duration: 10000 },
    );
  }
};

export const useLoginForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { mutateAsync: loginAsync, isPending } = useLoginMutation();
  const hasAutoLoggedIn = useRef(false);

  const urlEmail = searchParams.get("email") || "";
  const urlPassword = searchParams.get("password") || "";
  const urlSource = searchParams.get("source");
  const redirectTo = searchParams.get("redirectTo") || ROUTES.HOME;
  const isSessionExpired = searchParams.get("expired") === "true";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: urlEmail,
      password: urlPassword,
    },
  });

  const handleLogin = useCallback(
    async (credentials, source = null) => {
      try {
        const { user, isAdmin } = await loginAsync(credentials);

        if (!isAdmin) {
          toast.error("Access denied. Admin privileges required.");
          navigate(ROUTES.FORBIDDEN);
          return;
        }

        notifyLoginSuccess(
          credentials.email,
          source,
          user?.role === "demo-admin",
        );
        navigate(redirectTo);
      } catch (error) {
        toast.error(error?.message || "Login failed");
        logger.error("[LOGIN ERROR]", error);
      }
    },
    [loginAsync, navigate, redirectTo],
  );

  useEffect(() => {
    if (isSessionExpired) {
      toast.error("Your session has expired. Please log in again.", {
        duration: 7000,
      });
    }

    if (urlEmail && urlPassword && !hasAutoLoggedIn.current) {
      hasAutoLoggedIn.current = true;
      handleLogin(
        { email: urlEmail, password: urlPassword },
        urlSource || "URL",
      );
    }
  }, [isSessionExpired, urlEmail, urlPassword, urlSource, handleLogin]);

  return {
    register,
    errors,
    isPending,
    onSubmit: handleSubmit((data) => handleLogin(data)),
  };
};

export default useLoginForm;
