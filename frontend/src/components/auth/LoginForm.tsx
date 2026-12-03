"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PasswordField from "@/components/auth/PasswordField";
import TextField from "@/components/auth/TextField";
import { isValidEmail } from "@/components/auth/auth-validation";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/services";
import { useAuthStore } from "@/store/useAuthStore";

interface LoginValues {
  email: string;
  password: string;
}

type LoginErrors = Partial<Record<keyof LoginValues, string>>;

interface LoginFormProps {
  onRegister: () => void;
}

export default function LoginForm({ onRegister }: LoginFormProps) {
  const router = useRouter();
  const signIn = useAuthStore((state) => state.signIn);
  const isSubmitting = useAuthStore((state) => state.isSubmitting);
  const [values, setValues] = useState<LoginValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [formError, setFormError] = useState("");

  function updateValue(field: keyof LoginValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: LoginErrors = {};

    if (!values.email.trim())
      nextErrors.email = "Ingresá tu correo electrónico.";
    else if (!isValidEmail(values.email))
      nextErrors.email = "Ingresá un correo electrónico válido.";
    if (!values.password) nextErrors.password = "Ingresá tu contraseña.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = nextErrors.email ? "email" : "password";
      const firstInvalidControl =
        event.currentTarget.elements.namedItem(firstInvalidField);
      if (firstInvalidControl instanceof HTMLElement)
        firstInvalidControl.focus();
      return;
    }

    try {
      await signIn(values);
      router.replace("/inicio");
    } catch (error) {
      setFormError(
        error instanceof ApiError && error.code === "invalid_credentials"
          ? "El correo electrónico o la contraseña no coinciden."
          : error instanceof ApiError && error.status < 500
            ? error.message
            : "No pudimos iniciar sesión. Revisá tu conexión e intentá de nuevo.",
      );
    }
  }

  return (
    <div>
      <Link
        href="/"
        className="mb-6 inline-flex min-h-8 items-center gap-2 text-sm font-medium text-[#14203C] hover:text-[#465BFF]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Volver
      </Link>
      <h1 id="auth-heading" className="page-title">
        Iniciar sesión
      </h1>
      <p className="page-subtitle mt-1.5">
        Iniciá sesión para continuar en Lumi
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby="auth-heading"
        className="mt-5 space-y-3"
      >
        <TextField
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="Ingresa tu correo electrónico"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => updateValue("email", value)}
        />
        <div>
          <PasswordField
            id="password"
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            value={values.password}
            error={errors.password}
            onChange={(value) => updateValue("password", value)}
          />
        </div>

        {formError && (
          <p role="alert" className="text-sm font-medium text-rose-700">
            {formError}
          </p>
        )}

        <div className="grid gap-2 pt-2 sm:grid-cols-2">
          <Button
            type="submit"
            variant="lumi-primary"
            disabled={isSubmitting}
            className="min-h-10 rounded-md px-3 py-2 text-xs"
          >
            {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
          </Button>
          <Button
            type="button"
            variant="lumi-outline"
            onClick={onRegister}
            disabled={isSubmitting}
            className="min-h-10 rounded-md px-3 py-2 text-xs"
          >
            Crear cuenta
          </Button>
        </div>
      </form>
    </div>
  );
}
