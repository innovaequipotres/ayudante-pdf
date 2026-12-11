"use client";

import { useState, useSyncExternalStore } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, TriangleAlert } from "lucide-react";
import { api } from "@/services";
import { useAuthStore } from "@/store/useAuthStore";
import { Switch } from "@/components/ui/Switch";
import {
  clearPreferences,
  savePreferences,
  getPreferencesSnapshot,
  getServerPreferencesSnapshot,
  subscribeToPreferences,
  type LumiPreferences,
} from "@/lib/preferences";
import { useRouter } from "next/navigation";

export default function ConfigurationPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const preferences = useSyncExternalStore(
    subscribeToPreferences,
    getPreferencesSnapshot,
    getServerPreferencesSnapshot,
  );
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState("");

  function updatePreference<K extends keyof LumiPreferences>(
    key: K,
    value: LumiPreferences[K],
  ) {
    const nextPreferences = { ...preferences, [key]: value };
    try {
      savePreferences(nextPreferences);
      setMessage("Preferencias guardadas en este dispositivo.");
    } catch {
      setMessage("No pudimos guardar las preferencias en este dispositivo.");
    }
  }

  async function handleLocalAccountRemoval() {
    setIsDeleting(true);
    setMessage("");
    try {
      if (user) await api.deleteAccountLocally(user.id);
      clearPreferences();
      signOut();
      router.replace("/login");
    } catch {
      setMessage("No pudimos limpiar los datos locales. Intentá nuevamente.");
      setIsDeleting(false);
    }
  }

  const preferenceRows = [
    {
      key: "highContrast",
      title: "Contraste reforzado",
      description: "Mejora la separación entre texto y superficies.",
    },
    {
      key: "pendingReviewReminders",
      title: "Recordatorios de revisiones pendientes",
      description: "Recibí avisos sobre documentos sin finalizar.",
    },
    {
      key: "reduceMotion",
      title: "Reducir movimiento",
      description: "Evita animaciones que no son esenciales.",
    },
  ] as const;

  return (
    <section className="min-h-full bg-[#f8faff] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-[#14203c]">
            Configuración
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Personalizá tu experiencia en Lumi.
          </p>
        </header>

        <section
          aria-labelledby="preferences-title"
          className="rounded-lg border border-[#dce4f2] bg-white p-5 shadow-sm sm:p-6"
        >
          <h2
            id="preferences-title"
            className="border-b border-[#e5eaf3] pb-3 text-sm font-semibold text-[#14203c]"
          >
            Accesibilidad y preferencias
          </h2>
          <div>
            {preferenceRows.map(({ key, title, description }) => (
              <div
                key={key}
                className="flex min-h-15.5 items-center justify-between gap-5 border-b border-[#e5eaf3] py-3 last:border-b-0"
              >
                <div>
                  <p className="text-xs font-semibold text-[#14203c]">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{description}</p>
                </div>
                <Switch
                  label={title}
                  checked={preferences[key] as boolean}
                  onCheckedChange={(checked) => updatePreference(key, checked)}
                  className={preferences[key] ? "" : "bg-slate-200!"}
                />
              </div>
            ))}
          </div>

          <div className="border-t border-[#e5eaf3] pt-4">
            <label
              htmlFor="language"
              className="mb-2 block text-xs font-semibold text-[#14203c]"
            >
              Idioma
            </label>
            <div className="relative">
              <select
                id="language"
                value={preferences.language}
                onChange={(event) =>
                  updatePreference("language", event.target.value)
                }
                className="h-10 w-full appearance-none rounded border border-[#dce4f2] bg-white px-3 pr-9 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="es-AR">Español (Argentina)</option>
                <option value="es-ES">Español (España)</option>
                <option value="en-US">English (United States)</option>
              </select>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
            </div>
          </div>
          <p
            aria-live="polite"
            className="mt-3 min-h-5 text-xs text-emerald-700"
          >
            {message}
          </p>
        </section>

        <section
          aria-labelledby="delete-account-title"
          className="mt-4 flex flex-col gap-4 rounded-lg border border-[#dce4f2] bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div>
            <h2
              id="delete-account-title"
              className="text-sm font-semibold text-[#14203c]"
            >
              Eliminar cuenta
            </h2>
            <p className="mt-1 max-w-lg text-xs leading-5 text-slate-500">
              Esta acción es permanente y eliminará todos tus documentos,
              carpetas y diagnósticos guardados en Lumi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-red-700"
          >
            <TriangleAlert size={15} aria-hidden="true" />
            Eliminar cuenta
          </button>
        </section>
      </div>

      <Dialog.Root open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/45" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#dce4f2] bg-white p-5 text-[#14203c] shadow-xl focus:outline-none sm:p-6">
            <Dialog.Title className="text-lg font-semibold">
              Eliminar cuenta
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-6 text-slate-600">
              El backend todavía no permite eliminar cuentas. Si continuás,
              cerraremos tu sesión y borraremos el perfil y las preferencias
              locales de este navegador. Tus documentos, carpetas y diagnósticos
              guardados en el servidor no se eliminarán.
            </Dialog.Description>
            {message && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {message}
              </p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setIsDeleteOpen(false)}
                className="h-10 rounded border border-[#dce4f2] px-4 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => void handleLocalAccountRemoval()}
                className="h-10 rounded bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting
                  ? "Cerrando sesión..."
                  : "Cerrar sesión y continuar"}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
