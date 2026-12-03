"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";

interface AuthGuardProps {
  children: ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const status = useAuthStore((state) => state.status);
  const errorMessage = useAuthStore((state) => state.errorMessage);
  const initialize = useAuthStore((state) => state.initialize);
  const signOut = useAuthStore((state) => state.signOut);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [router, status]);

  if (status === "authenticated") {
    return children;
  }

  if (status === "error") {
    return (
      <main className="grid min-h-svh place-items-center bg-white px-6 py-12">
        <div className="w-full max-w-sm text-center">
          <h1 className="text-xl font-semibold text-[#14203C]">
            No pudimos verificar tu sesión
          </h1>
          <p role="alert" className="mt-2 text-sm text-slate-600">
            {errorMessage}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button variant="lumi-primary" onClick={() => void initialize()}>
              Reintentar
            </Button>
            <Button variant="lumi-outline" onClick={signOut}>
              Ir al inicio de sesión
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      role="status"
      aria-live="polite"
      className="grid min-h-svh place-items-center bg-white px-6 py-12 text-sm text-slate-600"
    >
      Verificando sesión...
    </main>
  );
}
