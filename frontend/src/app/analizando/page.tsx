"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  FileText,
  LoaderCircle,
  Sparkles,
} from "lucide-react";
import {
  AnalysisChecklist,
  DEFAULT_ANALYSIS_STEPS,
  type AnalysisStep,
} from "@/components/ui/AnalysisChecklist";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { useLumiStore } from "@/store/useLumiStore";

const INITIAL_STEPS: AnalysisStep[] = DEFAULT_ANALYSIS_STEPS.map((step) => ({
  ...step,
  status: "pending",
}));

function AnalizandoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const pendingUpload = useLumiStore((state) => state.pendingUpload);
  const activeDocument = useLumiStore((state) => state.activeDocument);
  const error = useLumiStore((state) => state.error);
  const currentSessionId = useLumiStore((state) => state.currentSessionId);
  const pollAnalysis = useLumiStore((state) => state.pollAnalysis);
  const clearError = useLumiStore((state) => state.clearError);
  const resetAnalysisState = useLumiStore((state) => state.resetAnalysisState);

  const [steps, setSteps] = useState<AnalysisStep[]>(INITIAL_STEPS);
  const [overallProgress, setOverallProgress] = useState(0);
  const hasStartedRef = useRef(false);

  const runAnalysis = useCallback(
    async (sid: string) => {
      setSteps(INITIAL_STEPS);
      setOverallProgress(0);

      try {
        await pollAnalysis(sid, (update) => {
          setOverallProgress(update.percent);
          setSteps((current) =>
            current.map((step, index) => ({
              ...step,
              status: update.completedSteps.includes(index)
                ? "completed"
                : update.activeSteps.includes(index)
                  ? "in_progress"
                  : "pending",
            })),
          );
        });

        if (useLumiStore.getState().error) return;

        const activeDoc = useLumiStore.getState().activeDocument;
        if (activeDoc) {
          router.push(`/diagnostico/${activeDoc.id}`);
        }
      } catch {
        setSteps((prev) => {
          return prev.map((step) =>
            step.status === "in_progress" ? { ...step, status: "error" } : step,
          );
        });
      }
    },
    [pollAnalysis, router],
  );

  useEffect(() => {
    if (!sessionId && !currentSessionId) {
      router.push("/inicio");
      return;
    }

    const targetSessionId = sessionId ?? currentSessionId;
    if (!targetSessionId || hasStartedRef.current) return;

    hasStartedRef.current = true;
    void runAnalysis(targetSessionId);
  }, [sessionId, currentSessionId, router, runAnalysis]);

  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#F4F6FC] px-4 py-6 text-[#14203C] sm:px-8 sm:py-8">
      <header className="mx-auto flex w-full max-w-5xl justify-center">
        <WorkflowStepper activeStep={1} />
      </header>

      <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center py-10 text-center">
        <div className="relative grid size-28 place-items-center rounded-2xl border border-[#D5DFF0] bg-white text-[#245DE9] shadow-sm sm:size-32">
          <div className="absolute inset-3 rounded-xl border border-dashed border-[#BFCDF3] motion-safe:animate-[spin_18s_linear_infinite] motion-reduce:animate-none" />
          <FileText aria-hidden="true" className="size-14" strokeWidth={1.6} />
          <Sparkles
            aria-hidden="true"
            className="absolute -right-2 top-2 size-5 text-[#6360ED]"
          />
          <LoaderCircle
            aria-hidden="true"
            className="absolute -bottom-2 -left-2 size-7 rounded-full bg-[#F4F6FC] p-1 text-[#6360ED] motion-safe:animate-spin motion-reduce:animate-none"
          />
        </div>

        <h1 className="mt-7 text-2xl font-medium tracking-normal">
          {error
            ? "No se pudo completar el análisis"
            : "Analizando tu material..."}
        </h1>
        <p className="mt-3 max-w-full wrap-break-word text-sm text-slate-500">
          {pendingUpload?.name ?? activeDocument?.name ?? "Documento PDF"}
        </p>

        <div className="mt-10 w-full max-w-lg">
          <div className="flex items-center gap-4 sm:gap-6">
            <div
              aria-label="Progreso del análisis"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={overallProgress}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#D5DFF0]"
              role="progressbar"
            >
              <div
                className="h-full rounded-full bg-[#302B75] transition-[width] duration-700 ease-out motion-reduce:transition-none"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <span className="w-14 text-right text-sm font-semibold tabular-nums text-[#14203C]">
              {overallProgress} %
            </span>
          </div>

          <AnalysisChecklist steps={steps} className="mx-auto mt-7 max-w-sm" />
        </div>
      </section>

      {error && (
        <div className="mx-auto mb-4 w-full max-w-xl rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-800">
          <AlertCircle aria-hidden="true" className="mx-auto size-5" />
          <p className="font-medium">No se pudo completar el análisis</p>
          <p className="mt-1 text-sm">{error}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                clearError();
                if (sessionId ?? currentSessionId) {
                  void runAnalysis(sessionId ?? currentSessionId!);
                }
              }}
              className="inline-flex min-h-9 items-center gap-2 rounded-md bg-[#6360ED] px-4 text-sm font-semibold text-white hover:bg-[#514EE8]"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => {
                resetAnalysisState();
                router.push("/inicio");
              }}
              className="inline-flex min-h-9 items-center gap-2 rounded-md border border-red-200 bg-white px-4 text-sm font-semibold text-red-800 hover:bg-red-50"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver al inicio
            </button>
          </div>
        </div>
      )}

      <p className="mx-auto max-w-xl text-center text-xs leading-5 text-slate-500">
        Este proceso puede tardar unos minutos. No cierres la ventana.
      </p>
    </main>
  );
}

export default function AnalizandoPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-svh place-items-center bg-[#f7fafc] text-sm text-slate-500">
          Preparando el análisis...
        </div>
      }
    >
      <AnalizandoContent />
    </Suspense>
  );
}
