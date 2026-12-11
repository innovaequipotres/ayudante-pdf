"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Info, X } from "lucide-react";

const PRIORITIES = [
  {
    label: "Alta",
    className: "border-red-300 bg-red-50 text-red-800",
    description:
      "Puede impedir que algunos estudiantes accedan o comprendan una parte central del material.",
  },
  {
    label: "Media",
    className: "border-amber-300 bg-amber-50 text-amber-800",
    description:
      "Dificulta la lectura, la organización o el seguimiento de consignas, aunque el contenido todavía puede utilizarse.",
  },
  {
    label: "Baja",
    className: "border-violet-300 bg-violet-50 text-violet-800",
    description:
      "Es una mejora recomendada que aporta claridad y fluidez, pero no bloquea el acceso al contenido.",
  },
];

const CATEGORIES = [
  {
    title: "Comprensión y densidad textual (3)",
    items: [
      "1. Párrafos extensos sin pausas visuales",
      "2. Oraciones complejas o excesivamente largas",
      "3. Vocabulario técnico o abstracto sin aclarar",
    ],
  },
  {
    title: "Estructura y consignas (3)",
    items: [
      "4. Consignas con múltiples acciones simultáneas",
      "5. Falta de jerarquía en títulos y subtítulos",
      "6. Ausencia de listas o pasos numerados",
    ],
  },
  {
    title: "Diseño visual y legibilidad (3)",
    items: [
      "7. Bajo contraste entre texto y fondo",
      "8. Tipografía pequeña, condensada o poco legible",
      "9. Saturación visual o falta de márgenes/aire",
    ],
  },
  {
    title: "Elementos no textuales y datos (3)",
    items: [
      "10. Imágenes o gráficos sin descripción alternativa",
      "11. Tablas complejas sin encabezados claros",
      "12. Información transmitida solo mediante color",
    ],
  },
  {
    title: "Lenguaje inclusivo y tono (2)",
    items: [
      "13. Uso excluyente de genérico masculino",
      "14. Expresiones ambiguas, modismos o metáforas difíciles",
    ],
  },
];

interface ReportGuideDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReportGuideDialog({
  open,
  onOpenChange,
}: ReportGuideDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#14203C]/45" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-140 -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-lg border border-[#D5DFF0] bg-white text-[#14203C] shadow-2xl focus:outline-none sm:max-h-[calc(100dvh-3rem)]">
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 pt-4 sm:px-6">
            <span className="rounded-md border border-blue-300 bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-800">
              Guía de informe
            </span>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Cerrar guía de informe"
                className="grid size-8 shrink-0 place-items-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-[#14203C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6360ED]"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </Dialog.Close>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-2 sm:px-6">
            <Dialog.Title className="text-base font-medium">
              ¿Cómo interpretar este informe?
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-xs leading-5 text-slate-500">
              Conocé cómo Lumi organiza las barreras detectadas para que decidas
              qué puntos trabajar en la edición.
            </Dialog.Description>

            <div className="mt-3 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-3 text-xs">
              <Info
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-blue-900"
              />
              <div>
                <p className="font-semibold text-blue-950">
                  Este diagnóstico es orientativo
                </p>
                <p className="mt-1 leading-4 text-slate-600">
                  No reemplaza tu criterio docente. Vos decidís qué barreras
                  enviar a revisión con IA y qué cambios aplicar según tu grupo
                  y objetivos.
                </p>
              </div>
            </div>

            <section className="mt-4" aria-labelledby="guide-priorities-title">
              <h2 id="guide-priorities-title" className="text-sm font-medium">
                Niveles de prioridad: Alta, Media, Baja
              </h2>
              <ul className="mt-3 divide-y divide-[#D5DFF0] border-y border-[#D5DFF0]">
                {PRIORITIES.map((priority) => (
                  <li
                    key={priority.label}
                    className="grid grid-cols-[52px_minmax(0,1fr)] items-start gap-3 py-2.5 text-[11px] leading-[1.35]"
                  >
                    <span
                      className={`inline-flex min-h-6 items-center justify-center rounded-md border px-2 text-[10px] font-medium ${priority.className}`}
                    >
                      {priority.label}
                    </span>
                    <p className="pt-0.5 text-slate-600">
                      {priority.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-4" aria-labelledby="guide-categories-title">
              <h2 id="guide-categories-title" className="text-sm font-medium">
                Categorías y subcategorías evaluadas
              </h2>
              <ul className="mt-3">
                {CATEGORIES.map((category) => (
                  <li
                    key={category.title}
                    className="border-t border-[#D5DFF0] py-3 first:border-t-0"
                  >
                    <h3 className="flex items-start gap-2 text-[11px] font-semibold">
                      <span
                        aria-hidden="true"
                        className="mt-1 size-2 shrink-0 rounded-full bg-[#6360ED]"
                      />
                      {category.title}
                    </h3>
                    <ol className="mt-1 space-y-0.5 pl-4 text-[11px] leading-[1.3] text-slate-500">
                      {category.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="flex shrink-0 justify-end border-t border-[#D5DFF0] bg-white px-5 py-3 sm:px-6">
            <Dialog.Close asChild>
              <button
                type="button"
                className="min-h-10 rounded-md bg-[#6360ED] px-4 text-sm font-semibold text-white transition hover:bg-[#514EE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514EE8]"
              >
                Entendido
              </button>
            </Dialog.Close>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
