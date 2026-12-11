"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, FileText } from "lucide-react";
import { Checkbox } from "@/components/ui/Checkbox";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { useLumiStore } from "@/store/useLumiStore";

const REVIEW_ITEMS = [
  [
    "Imágenes y gráficos",
    "Estructura y títulos",
    "Tablas e idioma",
    "Color y contraste",
  ],
  [
    "Enlaces y navegación",
    "Tipografía y diseño",
    "Redacción y textos largos",
    "Ortografía",
  ],
];

export default function PrepararPage() {
  const router = useRouter();
  const pendingUpload = useLumiStore((state) => state.pendingUpload);
  const isLoading = useLumiStore((state) => state.isLoading);
  const error = useLumiStore((state) => state.error);
  const uploadAndAnalyze = useLumiStore((state) => state.uploadAndAnalyze);
  const clearError = useLumiStore((state) => state.clearError);
  const resetAnalysisState = useLumiStore((state) => state.resetAnalysisState);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!pendingUpload) router.replace("/inicio");
  }, [pendingUpload, router]);

  async function handleAnalyze() {
    if (!pendingUpload || !confirmed || isLoading) return;

    clearError();
    try {
      await uploadAndAnalyze(pendingUpload);
      const sessionId = useLumiStore.getState().currentSessionId;
      if (sessionId) {
        router.push(`/analizando?sessionId=${encodeURIComponent(sessionId)}`);
      }
    } catch {
      // The store exposes the upload error here so the user can retry.
    }
  }

  function handleCancel() {
    resetAnalysisState();
    router.push("/inicio");
  }

  if (!pendingUpload) {
    return <main className="min-h-[70vh] bg-[#F4F6FC]" aria-busy="true" />;
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F4F6FC] px-4 py-6 text-[#14203C] sm:px-6 sm:py-8">
      <header className="mx-auto flex w-full max-w-5xl justify-center">
        <WorkflowStepper activeStep={0} />
      </header>

      <section className="mx-auto mt-8 w-full max-w-100 sm:mt-10">
        <h1 className="text-2xl font-medium tracking-normal">
          Prepará el análisis
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Revisá el archivo antes de comenzar.
        </p>

        <article className="mt-5 flex min-w-0 items-center gap-3 rounded-lg border border-[#D5DFF0] bg-white p-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#E8EDFC] text-[#245DE9]">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p
              className="truncate text-sm font-medium"
              title={pendingUpload.name}
            >
              {pendingUpload.name}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              PDF · listo para analizar
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-[#14203C] sm:text-xs">
            <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
            Archivo válido
          </span>
        </article>

        <article className="mt-3 rounded-lg border border-[#D5DFF0] bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold">¿Qué va a revisar Lumi?</h2>
          <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 text-xs text-slate-500 sm:grid-cols-2">
            {REVIEW_ITEMS.map((column, columnIndex) => (
              <ul key={columnIndex} className="space-y-3">
                {column.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-slate-500"
                      strokeWidth={2}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="mt-5 border-t border-[#D5DFF0] pt-4">
            <Checkbox
              checked={confirmed}
              onChange={(event) => setConfirmed(event.currentTarget.checked)}
              label="Confirmo que el archivo es correcto y puedo procesarlo con fines de revisión educativa."
              containerClassName="text-xs leading-5 text-slate-500"
              className="mt-0.5 size-3.5"
            />
          </div>
        </article>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800"
          >
            <p className="font-semibold">No se pudo preparar el análisis</p>
            <p className="mt-1">{error}</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="min-h-10 rounded-md border border-[#D5DFF0] bg-white px-4 text-sm font-medium text-[#14203C] transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => void handleAnalyze()}
            disabled={!confirmed || isLoading}
            className="min-h-10 rounded-md bg-[#6360ED] px-4 text-sm font-semibold text-white transition hover:bg-[#514EE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514EE8] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {isLoading ? "Subiendo archivo..." : "Analizar accesibilidad"}
          </button>
        </div>
      </section>
    </main>
  );
}
