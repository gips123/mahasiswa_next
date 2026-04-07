"use client";

import { useEffect } from "react";

import { setupInterceptors } from "@/lib/interceptor";
import { useAuthStore } from "@/lib/store/auth.store";

type ProvidersProps = {
  children: React.ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    setupInterceptors();
  }, []);

  useEffect(() => {
    if (!token) {
      document.cookie = "token=; Path=/; Max-Age=0; SameSite=Lax";
      window.localStorage.removeItem("token");
      return;
    }

    document.cookie = `token=${token}; Path=/; Max-Age=86400; SameSite=Lax`;
    window.localStorage.setItem("token", token);
  }, [token]);

  return <>{children}</>;
}
