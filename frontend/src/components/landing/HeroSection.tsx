
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Detectá barreras de accesibilidad",
  "Recibí sugerencias de mejora",
  "Editá y adaptá tus documentos",
  "Prepará materiales más inclusivos",
];

export default function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-[1770px] items-center gap-10 px-6 py-16 md:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24 xl:px-18.75">
        <div>
          <h1
            id="hero-title"
            className="text-4xl font-bold leading-tight text-[#101B3D] sm:text-5xl xl:text-6xl"
          >
            Tu PDF, más{" "}
            <span className="text-primary">
              accesible
            </span>
            ,{" "}
            <span className="text-[#6366F1]">
              preciso
            </span>{" "}
            e{" "}
            <span className="text-[#047857]">
              inclusivo
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#101B3D] xl:text-xl">
            LUMI analiza, detecta errores, sugiere mejoras
            y te ayuda a crear documentos accesibles para
            todos.
          </p>

          <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-base text-[#101B3D]"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="size-5 shrink-0 text-emerald-600"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/registro"
            className="mt-8 inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[#6366F1] px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Comenzar ahora
            <ArrowRight
              aria-hidden="true"
              className="size-5"
            />
          </Link>
        </div>

        <div className="flex items-center justify-center">
          <Image
            src="/logoLumi.svg"
            alt="Ilustración de LUMI: documento accesible con una órbita verde y estrellas"
            width={1056}
            height={1043}
            priority
            unoptimized
            className="h-auto w-full max-w-145"
          />
        </div>
      </div>
    </section>
  );
}
