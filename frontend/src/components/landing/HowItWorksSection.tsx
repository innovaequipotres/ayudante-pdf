
import {
  Download,
  FileUp,
  PencilRuler,
  ScanSearch,
  TriangleAlert,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    title: "Subí tu PDF",
    description:
      "Seleccioná el material educativo que querés revisar.",
    icon: FileUp,
  },
  {
    title: "La IA lo analiza",
    description:
      "LUMI analiza la estructura, el contenido y los elementos visuales.",
    icon: ScanSearch,
  },
  {
    title: "Detectá barreras",
    description:
      "Identificá las barreras de accesibilidad del documento.",
    icon: TriangleAlert,
  },
  {
    title: "Editá y adaptá",
    description:
      "Revisá las sugerencias y aplicá las mejoras que necesites.",
    icon: PencilRuler,
  },
  {
    title: "Guardá y descargá",
    description:
      "Obtené un documento más accesible para compartir.",
    icon: Download,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1770px] px-6 lg:px-16 xl:px-18.75">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-indigo-200 bg-[#EFF3FF] px-4 py-2 text-sm font-medium text-indigo-700">
            Cómo funciona
          </span>

          <h2
            id="how-it-works-title"
            className="mt-5 text-3xl font-bold leading-tight text-[#101B3D] sm:text-4xl xl:text-5xl"
          >
            Un proceso simple,{" "}
            <span className="text-primary">
              paso a paso
            </span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 lg:text-lg">
            Tu PDF pasa de ser un desafío a un
            documento más accesible y confiable.
          </p>
        </div>

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <li
                key={step.title}
                className="relative flex flex-col items-center text-center"
              >
                <div className="grid size-20 place-items-center rounded-full bg-[#E9EBFC] text-[#43378B]">
                  <Icon
                    aria-hidden="true"
                    className="size-9"
                    strokeWidth={1.8}
                  />
                </div>

                {index < steps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="absolute -right-6 top-7 hidden size-6 text-indigo-300 lg:block"
                  />
                )}

                <h3 className="mt-6 text-base font-semibold text-[#101B3D] lg:text-lg">
                  {index + 1}. {step.title}
                </h3>

                <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
          La IA puede equivocarse: cada adaptación se
          revisa y se decide con criterio docente.
        </p>
      </div>
    </section>
  );
}
