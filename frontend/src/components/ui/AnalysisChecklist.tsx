import { Check } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export type AnalysisStepStatus =
  "pending" | "in_progress" | "completed" | "error";

export interface AnalysisStep {
  id: string;
  label: string;
  status: AnalysisStepStatus;
}

export interface AnalysisChecklistProps {
  steps?: AnalysisStep[];
  className?: string;
}

export const DEFAULT_ANALYSIS_STEPS: AnalysisStep[] = [
  {
    id: "contenido",
    label: "Extrayendo el contenido del PDF",
    status: "completed",
  },
  {
    id: "estructura",
    label: "Analizando estructura y formato",
    status: "in_progress",
  },
  {
    id: "accesibilidad",
    label: "Detectando barreras de accesibilidad",
    status: "pending",
  },
  {
    id: "diagnostico",
    label: "Preparando diagnóstico preliminar",
    status: "pending",
  },
];

export function AnalysisChecklist({
  steps = DEFAULT_ANALYSIS_STEPS,
  className,
}: AnalysisChecklistProps) {
  const activeStep = steps.findIndex((step) => step.status === "in_progress");

  return (
    <ul
      aria-label="Progreso del análisis"
      className={twMerge(clsx("space-y-4 text-left text-sm", className))}
    >
      {steps.map((step, index) => {
        const completed = step.status === "completed";
        const inProgress = step.status === "in_progress";
        const failed = step.status === "error";

        return (
          <li
            key={step.id}
            aria-current={
              inProgress && activeStep === index ? "step" : undefined
            }
            className={clsx(
              "flex min-h-5 items-center gap-3",
              completed && "text-slate-700",
              inProgress && "font-medium text-[#14203C]",
              failed && "font-medium text-red-700",
              !completed && !inProgress && !failed && "text-slate-500",
            )}
          >
            <span
              aria-hidden="true"
              className={clsx(
                "grid size-4 shrink-0 place-items-center rounded-full border",
                completed &&
                  "border-emerald-500 bg-emerald-50 text-emerald-700",
                inProgress && "border-[#6360ED] bg-white",
                failed && "border-red-500 bg-red-50 text-red-700",
                !completed &&
                  !inProgress &&
                  !failed &&
                  "border-[#C5D2E7] bg-white",
              )}
            >
              {completed ? (
                <Check className="size-3" strokeWidth={3} />
              ) : inProgress ? (
                <span className="size-1.5 rounded-full bg-[#6360ED]" />
              ) : null}
            </span>

            <span>{step.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
