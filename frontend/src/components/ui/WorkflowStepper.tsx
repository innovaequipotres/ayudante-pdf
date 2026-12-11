const WORKFLOW_STEPS = [
  "Preparación",
  "Análisis",
  "Diagnóstico",
  "Edición",
  "Descarga",
] as const;

interface WorkflowStepperProps {
  activeStep: number;
}

export function WorkflowStepper({ activeStep }: WorkflowStepperProps) {
  return (
    <nav aria-label="Etapas del proceso" className="w-full max-w-[560px]">
      <ol className="grid grid-cols-5">
        {WORKFLOW_STEPS.map((step, index) => {
          const active = index === activeStep;

          return (
            <li
              key={step}
              aria-current={active ? "step" : undefined}
              className={`border-b-2 px-1 pb-2 text-center text-[10px] font-medium sm:px-3 sm:text-xs ${
                active
                  ? "border-[#6360ED] text-[#514EE8]"
                  : "border-slate-200 text-slate-400"
              }`}
            >
              {step}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
