"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PasswordField from "@/components/auth/PasswordField";
import TextField from "@/components/auth/TextField";
import { isValidEmail } from "@/components/auth/auth-validation";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { ApiError } from "@/services";
import { useAuthStore } from "@/store/useAuthStore";

interface RegisterValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  acceptedTerms: boolean;
  receiveNews: boolean;
}

type RegisterField = keyof RegisterValues;
type RegisterErrors = Partial<Record<RegisterField, string>>;

interface RegisterFormProps {
  onLogin: () => void;
}

export default function RegisterForm({ onLogin }: RegisterFormProps) {
  const router = useRouter();
  const signUp = useAuthStore((state) => state.signUp);
  const isSubmitting = useAuthStore((state) => state.isSubmitting);
  const [values, setValues] = useState<RegisterValues>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    acceptedTerms: false,
    receiveNews: false,
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState("");

  function updateText(
    field: Exclude<RegisterField, "acceptedTerms" | "receiveNews">,
    value: string,
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: RegisterErrors = {};

    if (!values.firstName.trim()) nextErrors.firstName = "Ingresá tu nombre.";
    if (!values.lastName.trim()) nextErrors.lastName = "Ingresá tu apellido.";
    if (!values.phone.trim())
      nextErrors.phone = "Ingresá tu número telefónico.";
    if (!values.email.trim())
      nextErrors.email = "Ingresá tu correo electrónico.";
    else if (!isValidEmail(values.email))
      nextErrors.email = "Ingresá un correo electrónico válido.";
    if (values.password.length < 8)
      nextErrors.password = "Usá al menos 8 caracteres.";
    if (!values.acceptedTerms)
      nextErrors.acceptedTerms =
        "Necesitás aceptar los términos y condiciones.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = (
        [
          "firstName",
          "lastName",
          "phone",
          "email",
          "password",
          "acceptedTerms",
        ] as const
      ).find((field) => nextErrors[field]);
      const firstInvalidControl = firstInvalidField
        ? event.currentTarget.elements.namedItem(firstInvalidField)
        : null;
      if (firstInvalidControl instanceof HTMLElement)
        firstInvalidControl.focus();
      return;
    }

    try {
      await signUp({
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        password: values.password,
      });
      router.replace("/inicio");
    } catch (error) {
      setFormError(
        error instanceof ApiError && error.code === "email_already_registered"
          ? "Ya existe una cuenta con ese correo electrónico."
          : error instanceof ApiError && error.code === "VALIDATION_ERROR"
            ? "Revisá los datos ingresados e intentá de nuevo."
            : error instanceof ApiError && error.status < 500
              ? error.message
              : "No pudimos crear tu cuenta. Revisá tu conexión e intentá de nuevo.",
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
        Crear cuenta
      </h1>
      <p className="page-subtitle mt-1.5">
        Crea una cuenta para continuar en Lumi
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby="auth-heading"
        className="mt-5 space-y-3"
      >
        <TextField
          id="firstName"
          label="Nombre"
          placeholder="Ingresa tu nombre"
          autoComplete="given-name"
          value={values.firstName}
          error={errors.firstName}
          onChange={(value) => updateText("firstName", value)}
        />
        <TextField
          id="lastName"
          label="Apellido"
          placeholder="Ingresa tu apellido"
          autoComplete="family-name"
          value={values.lastName}
          error={errors.lastName}
          onChange={(value) => updateText("lastName", value)}
        />
        <TextField
          id="phone"
          label="Teléfono"
          type="tel"
          placeholder="Ingresa tu número telefónico"
          autoComplete="tel"
          maxLength={30}
          value={values.phone}
          error={errors.phone}
          onChange={(value) => updateText("phone", value)}
        />
        <TextField
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="Ingresa tu correo electrónico"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => updateText("email", value)}
        />
        <PasswordField
          id="password"
          autoComplete="new-password"
          placeholder="Ingresa tu contraseña"
          value={values.password}
          error={errors.password}
          onChange={(value) => updateText("password", value)}
        />

        <div className="space-y-2 pt-1">
          <div>
            <Checkbox
              id="acceptedTerms"
              name="acceptedTerms"
              checked={values.acceptedTerms}
              aria-invalid={Boolean(errors.acceptedTerms)}
              aria-describedby={
                errors.acceptedTerms ? "acceptedTerms-error" : undefined
              }
              onChange={(event) => {
                const acceptedTerms = event.currentTarget.checked;
                setValues((current) => ({ ...current, acceptedTerms }));
                setErrors((current) => ({
                  ...current,
                  acceptedTerms: undefined,
                }));
              }}
              containerClassName="gap-2.5 text-xs leading-5"
              className="mt-0.5 size-3.5"
              label={
                <span>
                  He leído y acepto{" "}
                  <span className="text-[#2563EB] underline underline-offset-2">
                    términos y condiciones
                  </span>
                  <span aria-hidden="true" className="text-rose-700">
                    *
                  </span>
                </span>
              }
            />
            {errors.acceptedTerms && (
              <p
                id="acceptedTerms-error"
                role="alert"
                className="ml-6 mt-1 text-xs font-medium text-rose-700"
              >
                {errors.acceptedTerms}
              </p>
            )}
          </div>
          <Checkbox
            id="receiveNews"
            name="receiveNews"
            checked={values.receiveNews}
            onChange={(event) => {
              const receiveNews = event.currentTarget.checked;
              setValues((current) => ({ ...current, receiveNews }));
            }}
            containerClassName="gap-2.5 text-xs leading-5"
            className="mt-0.5 size-3.5"
            label="Deseo recibir novedades de LUMI."
          />
        </div>

        {formError && (
          <p role="alert" className="text-sm font-medium text-rose-700">
            {formError}
          </p>
        )}

        <div className="grid gap-2 pt-1 sm:grid-cols-2">
          <Button
            type="button"
            variant="lumi-outline"
            onClick={onLogin}
            disabled={isSubmitting}
            className="min-h-10 rounded-md px-3 py-2 text-xs"
          >
            Iniciar sesión
          </Button>
          <Button
            type="submit"
            variant="lumi-primary"
            disabled={isSubmitting}
            className="min-h-10 rounded-md px-3 py-2 text-xs"
          >
            {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
          </Button>
        </div>
      </form>
    </div>
  );
}
