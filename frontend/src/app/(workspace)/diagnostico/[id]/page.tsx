"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronDown, Info } from "lucide-react";
import { ReportGuideDialog } from "@/components/diagnosis/ReportGuideDialog";
import { WorkflowStepper } from "@/components/ui/WorkflowStepper";
import { USE_MOCKS } from "@/services";
import type { Barrier } from "@/types";
import { useLumiStore } from "@/store/useLumiStore";

const PRIORITIES: {
  severity: Barrier["severity"];
  label: string;
  description: string;
  badgeClass: string;
}[] = [
  {
    severity: "Alta",
    label: "Prioridad alta",
    description:
      "Impiden que algunos estudiantes accedan al contenido o comprendan qué deben hacer.",
    badgeClass: "border-red-300 bg-red-50 text-red-800",
  },
  {
    severity: "Media",
    label: "Prioridad media",
    description:
      "Dificultan la lectura, la organización o la interpretación, aunque el material sigue siendo utilizable.",
    badgeClass: "border-amber-300 bg-amber-50 text-amber-800",
  },
  {
    severity: "Baja",
    label: "Prioridad baja",
    description:
      "Mejora recomendada que aporta claridad y fluidez, pero no bloquea el acceso ni la comprensión.",
    badgeClass: "border-violet-300 bg-violet-50 text-violet-800",
  },
];

const LEVEL_LABELS = {
  ok: "Alto",
  review: "Medio",
  barrier: "Bajo",
} as const;

const LEVEL_COLORS = {
  ok: "#1F9D72",
  review: "#E47B21",
  barrier: "#D84343",
} as const;

function formatBarrierCount(count: number) {
  return `${count} ${count === 1 ? "barrera" : "barreras"}`;
}

function isUuid(value: string) {
  return /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(value);
}

export default function DiagnosticoGeneralPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [guideOpen, setGuideOpen] = useState(false);
  const activeDocument = useLumiStore((state) => state.activeDocument);
  const activeDiagnostic = useLumiStore((state) => state.activeDiagnostic);
  const routeDocumentFromStore = useLumiStore((state) =>
    state.documents.find((document) => document.id === id),
  );
  const routeDiagnosticFromStore = useLumiStore((state) =>
    state.diagnostics.find((diagnostic) => diagnostic.documentId === id),
  );
  const setActiveDocument = useLumiStore((state) => state.setActiveDocument);
  const fetchDiagnosis = useLumiStore((state) => state.fetchDiagnosis);
  const [lookupFailed, setLookupFailed] = useState(false);

  useEffect(() => {
    setActiveDocument(id);
  }, [id, setActiveDocument]);

  const routeDocument =
    routeDocumentFromStore ??
    (activeDocument?.id === id ? activeDocument : null);
  const shouldHydrate = !routeDocument && !USE_MOCKS && isUuid(id);

  useEffect(() => {
    if (!shouldHydrate) return;

    let isCurrent = true;
    void fetchDiagnosis(id).catch(() => {
      if (isCurrent) setLookupFailed(true);
    });

    return () => {
      isCurrent = false;
    };
  }, [fetchDiagnosis, id, shouldHydrate]);

  const diagnostic = routeDocument
    ? activeDiagnostic?.documentId === id
      ? activeDiagnostic
      : (routeDiagnosticFromStore ?? null)
    : null;
  const barriers = diagnostic?.barriers ?? [];
  const score = diagnostic
    ? Math.max(0, Math.min(100, diagnostic.globalScore))
    : 0;
  const level =
    diagnostic?.level ??
    (barriers.some((barrier) => barrier.severity === "Alta")
      ? "barrier"
      : barriers.length > 0
        ? "review"
        : "ok");
  const categories = Array.from(
    barriers.reduce<Map<string, number>>((counts, barrier) => {
      counts.set(barrier.type, (counts.get(barrier.type) ?? 0) + 1);
      return counts;
    }, new Map()),
  );

  if (!routeDocument && shouldHydrate && !lookupFailed) {
    return (
      <main className="grid min-h-[60vh] place-items-center bg-[#F4F6FC] px-4 text-sm text-slate-500">
        Cargando diagnóstico...
      </main>
    );
  }

  if (!routeDocument) {
    return (
      <main className="min-h-screen bg-[#F4F6FC] px-4 py-10 text-[#14203C] sm:px-6">
        <section className="mx-auto max-w-2xl rounded-lg border border-[#D5DFF0] bg-white p-8 text-center">
          <h1 className="text-xl font-medium">No encontramos este documento</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Revisá el enlace o volvé a tus archivos para elegir otro material.
          </p>
          <Link
            href="/archivos"
            className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-[#6360ED] px-4 text-sm font-semibold text-white hover:bg-[#514EE8]"
          >
            Volver a mis documentos
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6FC] px-4 py-5 text-[#14203C] sm:px-6 sm:py-7">
      <div className="mx-auto w-full max-w-7xl">
        <header className="grid grid-cols-[2rem_minmax(0,1fr)_2rem] items-center gap-2">
          <button
            type="button"
            aria-label="Volver a la página anterior"
            onClick={() => router.back()}
            className="grid size-8 place-items-center rounded-md text-[#14203C] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED]"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <div className="flex justify-center">
            <WorkflowStepper activeStep={2} />
          </div>
          <span aria-hidden="true" />
        </header>

        <div className="mb-5 mt-7 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-medium tracking-normal">
              Diagnóstico del material
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-5 text-slate-500">
              Revisá las barreras de accesibilidad detectadas en tu documento y
              elegí cuáles querés trabajar en la etapa de revisión.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setGuideOpen(true)}
            className="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-md border border-[#D5DFF0] bg-white px-3 text-xs font-semibold text-[#14203C] transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED]"
          >
            <Info aria-hidden="true" className="size-3.5" />
            Guía del informe
          </button>
        </div>

        <section
          aria-label="Resumen del diagnóstico"
          className="grid gap-4 lg:grid-cols-2"
        >
          <article className="rounded-lg border border-[#D5DFF0] bg-white p-4 sm:p-5">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] sm:items-center">
              <div className="flex items-center gap-4">
                <div
                  role="img"
                  aria-label={`Puntaje de accesibilidad: ${score} de 100`}
                  className="grid size-26 shrink-0 place-items-center rounded-full p-1.75"
                  style={{
                    background: `conic-gradient(${LEVEL_COLORS[level]} ${score}%, #D8DEE8 ${score}% 100%)`,
                  }}
                >
                  <div className="grid size-full place-content-center rounded-full bg-white text-center">
                    <span className="text-3xl font-semibold tabular-nums">
                      {score}
                    </span>
                    <span className="text-[11px] text-slate-500">/100</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">Resumen general</h2>
                  <p className="mt-1 text-xs font-medium text-slate-700">
                    Nivel de accesibilidad: {LEVEL_LABELS[level]}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <span className="size-2 shrink-0 rounded-full bg-[#6360ED]" />
                      {diagnostic?.pageCount ?? "—"} páginas analizadas
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="size-2 shrink-0 rounded-full bg-[#6360ED]" />
                      {barriers.length} barreras detectadas
                    </li>
                  </ul>
                </div>
              </div>
              <p className="self-end text-[10px] leading-4 text-slate-500 sm:pl-2">
                Este puntaje es orientativo y sube a medida que aplicás mejoras
                en la edición.
              </p>
            </div>
          </article>

          <article className="rounded-lg border border-[#D5DFF0] bg-white p-4 sm:p-5">
            <h2 className="text-sm font-semibold">Categorías detectadas</h2>
            {categories.length > 0 ? (
              <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                {categories.map(([category, count]) => (
                  <li
                    key={category}
                    className="flex min-w-0 items-start gap-2 text-xs"
                  >
                    <span className="mt-1 size-2 shrink-0 rounded-full bg-[#6360ED]" />
                    <span className="min-w-0">
                      <span className="block leading-4">{category}</span>
                      <span className="mt-0.5 block text-[10px] text-slate-500">
                        {count} {count === 1 ? "caso" : "casos"}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-xs text-slate-500">
                No se detectaron categorías con casos.
              </p>
            )}
          </article>
        </section>

        <section className="mt-4 rounded-lg border border-[#D5DFF0] bg-white p-4 sm:p-5">
          <h2 className="text-sm font-semibold">
            Informe de barreras detectadas
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Desplegá cada nivel de prioridad para conocer las barreras y su
            ubicación.
          </p>

          <div className="mt-3 space-y-2">
            {PRIORITIES.map((priority) => {
              const priorityBarriers = barriers.filter(
                (barrier) => barrier.severity === priority.severity,
              );

              return (
                <details
                  key={priority.severity}
                  className="group rounded-lg border border-[#D5DFF0] bg-white"
                >
                  <summary className="flex min-h-14.5 cursor-pointer list-none items-center gap-3 px-3 py-2.5 marker:hidden sm:px-4">
                    <span
                      className={`inline-flex min-w-10 shrink-0 justify-center rounded-md border px-2 py-1 text-[10px] font-medium ${priority.badgeClass}`}
                    >
                      {priority.severity}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold">
                        {priority.label}
                      </span>
                      <span className="mt-0.5 block text-[10px] leading-4 text-slate-500">
                        {priority.description}
                      </span>
                      <span className="mt-1 block text-[10px] text-slate-500">
                        {formatBarrierCount(priorityBarriers.length)}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[#14203C] transition-transform group-open:rotate-180"
                    />
                  </summary>

                  {priorityBarriers.length > 0 && (
                    <ul className="divide-y divide-[#E4EAF4] border-t border-[#D5DFF0]">
                      {priorityBarriers.map((barrier) => (
                        <li
                          key={barrier.id}
                          className="grid grid-cols-[48px_minmax(0,1fr)] gap-3 px-3 py-3 sm:grid-cols-[64px_minmax(0,1fr)] sm:px-4"
                        >
                          <span className="pt-0.5 text-[10px] font-semibold text-blue-700">
                            {barrier.page
                              ? `Pág. ${barrier.page}`
                              : "Documento"}
                          </span>
                          <div className="min-w-0">
                            <span className="inline-flex max-w-full rounded-sm bg-slate-100 px-2 py-0.5 text-[9px] leading-4 text-slate-600">
                              {barrier.type}
                            </span>
                            <h3 className="mt-1 text-xs font-semibold leading-4">
                              {barrier.title ?? barrier.type}
                            </h3>
                            <p className="mt-1 text-[10px] leading-4 text-slate-500">
                              {barrier.detail ??
                                barrier.whyItMatters ??
                                barrier.recommendation ??
                                barrier.detectedFragment}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  {priorityBarriers.length === 0 && (
                    <p className="border-t border-[#D5DFF0] px-4 py-3 text-xs text-slate-500">
                      No se detectaron barreras con esta prioridad.
                    </p>
                  )}
                </details>
              );
            })}
          </div>
        </section>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D5DFF0] bg-white px-4 py-3">
          <p className="flex items-start gap-2 text-xs leading-5 text-slate-600">
            <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
            La IA detecta posibles barreras, pero vos decidís qué
            recomendaciones aplicar.
          </p>
          <Link
            href={`/editar/${encodeURIComponent(routeDocument.id)}`}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md bg-[#6360ED] px-4 text-xs font-semibold text-white transition hover:bg-[#514EE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514EE8]"
          >
            Ir a edición
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </footer>
      </div>

      <ReportGuideDialog open={guideOpen} onOpenChange={setGuideOpen} />
    </main>
  );
}
