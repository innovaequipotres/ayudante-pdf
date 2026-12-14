
import {
  Accessibility,
  Clock3,
  Eye,
  ShieldCheck,
  Target,
  TrendingUp,
} from "lucide-react";

const benefits = [
  {
    title: "Ahorro de tiempo",
    description:
      "Reducí el tiempo dedicado a revisar y adaptar tus materiales.",
    icon: Clock3,
  },
  {
    title: "Mayor precisión",
    description:
      "Identificá barreras y recibí sugerencias claras de mejora.",
    icon: Target,
  },
  {
    title: "Inclusión real",
    description:
      "Creá materiales que contemplen distintas formas de aprender.",
    icon: Accessibility,
  },
  {
    title: "Seguridad",
    description:
      "Mantené el control de cada cambio realizado en tus documentos.",
    icon: ShieldCheck,
  },
  {
    title: "Diseño accesible",
    description:
      "Facilitá la lectura y comprensión de los materiales educativos.",
    icon: Eye,
  },
  {
    title: "Mejora continua",
    description:
      "Evolucioná tus recursos según las necesidades de cada estudiante.",
    icon: TrendingUp,
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="beneficios"
      aria-labelledby="benefits-title"
      className="scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1770px] px-6 lg:px-16 xl:px-18.75">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2
              id="benefits-title"
              className="max-w-lg text-3xl font-bold leading-tight text-[#101B3D] sm:text-4xl xl:text-5xl"
            >
              Más que una herramienta, un aliado para la{" "}
              <span className="text-[#047857]">
                inclusión.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#101B3D] lg:text-lg">
              Combinamos inteligencia artificial y criterios
              de accesibilidad para que más personas puedan
              comprender y aprovechar la información.
            </p>
          </div>

          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <li
                  key={benefit.title}
                  className="flex items-start gap-4"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/60 text-[#43378B]">
                    <Icon
                      aria-hidden="true"
                      className="size-7"
                      strokeWidth={1.8}
                    />
                  </span>

                  <div>
                    <h3 className="text-base font-semibold text-[#101B3D] lg:text-lg">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
