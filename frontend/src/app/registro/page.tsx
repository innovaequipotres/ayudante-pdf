import type { Metadata } from "next";
import AuthView from "@/components/auth/AuthView";

export const metadata: Metadata = {
  title: "Crear cuenta | LUMI",
  description:
    "Sumate a LUMI y diseñá materiales educativos accesibles con ayuda de IA.",
};

export default function RegisterPage() {
  return <AuthView initialMode="register" />;
}
