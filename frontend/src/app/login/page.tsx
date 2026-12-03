import type { Metadata } from "next";
import AuthView from "@/components/auth/AuthView";

export const metadata: Metadata = {
  title: "Iniciar sesión | LUMI",
  description:
    "Ingresá a LUMI para continuar con tus materiales educativos accesibles.",
};

export default function LoginPage() {
  return <AuthView initialMode="login" />;
}
