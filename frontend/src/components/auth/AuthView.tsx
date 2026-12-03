"use client";

import { useState } from "react";
import AuthPromoPanel from "@/components/auth/AuthPromoPanel";
import LoginForm from "@/components/auth/LoginForm";
import RegisterForm from "@/components/auth/RegisterForm";

export type AuthMode = "login" | "register";

interface AuthViewProps {
  initialMode?: AuthMode;
}

export default function AuthView({ initialMode = "login" }: AuthViewProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);

  return (
    <div className="min-h-svh bg-white lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <AuthPromoPanel />
      <main className="flex min-h-svh items-start justify-center px-5 py-8 sm:px-10 lg:px-12 lg:py-8">
        <div className="w-full max-w-[420px]">
          {mode === "login" ? (
            <LoginForm onRegister={() => setMode("register")} />
          ) : (
            <RegisterForm onLogin={() => setMode("login")} />
          )}
        </div>
      </main>
    </div>
  );
}
