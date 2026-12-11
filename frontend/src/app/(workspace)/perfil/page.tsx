"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { api, type AuthUser, type ProfileUpdatePayload } from "@/services";
import { useAuthStore } from "@/store/useAuthStore";

interface ProfileFields {
  first_name: string;
  last_name: string;
  phone: string;
}

function fieldsFromUser(user: AuthUser | null): ProfileFields {
  const [firstName = "", ...lastName] =
    user?.full_name.trim().split(/\s+/) ?? [];
  return {
    first_name: firstName,
    last_name: lastName.join(" "),
    phone: user?.phone ?? "",
  };
}

function sameFields(left: ProfileFields, right: ProfileFields): boolean {
  return (
    left.first_name === right.first_name &&
    left.last_name === right.last_name &&
    left.phone === right.phone
  );
}

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  return <ProfileForm key={user?.id ?? "loading"} user={user} />;
}

function ProfileForm({ user }: { user: AuthUser | null }) {
  const updateUser = useAuthStore((state) => state.updateUser);
  const [fields, setFields] = useState(() => fieldsFromUser(user));
  const [originalFields, setOriginalFields] = useState(() =>
    fieldsFromUser(user),
  );
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const hasChanges = !sameFields(fields, originalFields);
  const fullName = [fields.first_name, fields.last_name]
    .filter(Boolean)
    .join(" ");

  function updateField(field: keyof ProfileFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    setErrorMessage("");
    setSuccessMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstName = fields.first_name.trim();
    const lastName = fields.last_name.trim();

    if (!firstName || !lastName) {
      setErrorMessage("Completá tu nombre y apellido para guardar.");
      setSuccessMessage("");
      return;
    }
    if (!user) return;

    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const payload: ProfileUpdatePayload = {
        first_name: firstName,
        last_name: lastName,
        phone: fields.phone.trim() || null,
      };
      const updatedUser = await api.updateProfile(user, payload);
      updateUser(updatedUser);
      const savedFields = fieldsFromUser(updatedUser);
      setFields(savedFields);
      setOriginalFields(savedFields);
      setSuccessMessage("Tus cambios se guardaron en este dispositivo.");
    } catch {
      setErrorMessage("No pudimos guardar los cambios en este dispositivo.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="min-h-full bg-[#f8faff] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-[#14203c]">Mi perfil</h1>
          <p className="mt-1 text-sm text-slate-500">
            Administrá tu información personal y los datos de tu cuenta.
          </p>
        </header>

        <form
          onSubmit={(event) => void handleSubmit(event)}
          className="rounded-lg border border-[#dce4f2] bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex items-center gap-4 pb-5">
            <div
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-base font-semibold text-white"
            >
              {fields.first_name.slice(0, 1).toLocaleUpperCase("es")}
              {fields.last_name.slice(0, 1).toLocaleUpperCase("es")}
            </div>
            <p className="truncate text-sm font-medium text-[#14203c]">
              {fullName || user?.full_name || "Tu nombre"}
            </p>
          </div>

          <div className="grid gap-4 border-t border-[#e5eaf3] pt-5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs font-medium text-[#14203c]">
              Nombre
              <input
                autoComplete="given-name"
                required
                value={fields.first_name}
                onChange={(event) =>
                  updateField("first_name", event.target.value)
                }
                className="h-10 rounded border border-[#cfd8e8] px-3 text-sm font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-medium text-[#14203c]">
              Apellido
              <input
                autoComplete="family-name"
                required
                value={fields.last_name}
                onChange={(event) =>
                  updateField("last_name", event.target.value)
                }
                className="h-10 rounded border border-[#cfd8e8] px-3 text-sm font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-medium text-[#14203c]">
              Teléfono
              <input
                autoComplete="tel"
                type="tel"
                placeholder="+54 9 11 4567 8900"
                value={fields.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className="h-10 rounded border border-[#cfd8e8] px-3 text-sm font-normal outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-medium text-[#14203c]">
              Correo electrónico
              <input
                autoComplete="email"
                type="email"
                value={user?.email ?? ""}
                readOnly
                aria-describedby="email-readonly-note"
                className="h-10 cursor-not-allowed rounded border border-slate-200 bg-slate-50 px-3 text-sm font-normal text-slate-400 outline-none"
              />
              <span id="email-readonly-note" className="sr-only">
                El correo electrónico no se puede editar.
              </span>
            </label>
          </div>

          <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div aria-live="polite" className="min-h-5 text-sm">
              {errorMessage && (
                <p role="alert" className="text-red-700">
                  {errorMessage}
                </p>
              )}
              {successMessage && (
                <p className="text-emerald-700">{successMessage}</p>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={!hasChanges || isSaving}
                onClick={() => {
                  setFields(originalFields);
                  setErrorMessage("");
                  setSuccessMessage("");
                }}
                className="h-10 rounded border border-[#dce4f2] px-4 text-sm font-medium text-[#14203c] hover:bg-slate-50 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!hasChanges || isSaving}
                className="inline-flex h-10 items-center justify-center gap-2 rounded bg-[#6360ed] px-4 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={15} aria-hidden="true" />
                {isSaving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
