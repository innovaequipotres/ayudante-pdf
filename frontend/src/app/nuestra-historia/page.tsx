
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";

import Navbar from "@/components/landing/Navbar";
import LandingFooter from "@/components/landing/LandingFooter";

export const metadata: Metadata = {
  title: "Nuestra historia | LUMI",
  description:
    "Conocé cómo nace LUMI y su compromiso con una educación más accesible e inclusiva.",
};

function SectionLabel({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="inline-flex rounded-full border border-indigo-300 bg-indigo-50/70 px-4 py-2 text-sm font-medium text-indigo-700">
      {children}
    </span>
  );
}

export default function NuestraHistoriaPage() {
  return (
    <>
      <Navbar />

      <main
        id="contenido"
        className="overflow-hidden bg-[#F5F8FF] bg-top bg-no-repeat text-[#29225C]"
        style={{
          backgroundImage:
            'url("/landing/FONDO%20LANDING%202.svg")',
          backgroundSize: "100% auto",
        }}
      >
        {/* 1. Nuestro proyecto */}

        <section
          id="nuestro-proyecto"
          aria-labelledby="project-title"
          className="flex items-center px-6 py-20 text-center lg:min-h-[min(46vw,880px)] lg:py-28"
        >
          <div className="mx-auto w-full max-w-5xl">
            <SectionLabel>
              Nuestro proyecto
            </SectionLabel>

            <h1
              id="project-title"
              className="mt-8 text-4xl font-bold leading-tight sm:text-5xl xl:text-7xl"
            >
              ¿Cómo nace
              <br />
              <span className="text-[#6366F1]">
                LUMI
              </span>
              ?
            </h1>

            <div className="mx-auto mt-8 max-w-5xl space-y-5 text-base leading-relaxed text-[#41446A] sm:text-lg xl:text-2xl">
              <p>
                LUMI surge como una iniciativa de
                Innova Lab, a partir de la necesidad
                de hacer los materiales educativos
                más accesibles para todos.
              </p>

              <p>
                Buscamos desarrollar una herramienta
                simple, intuitiva y efectiva que ayude
                a los docentes a adaptar sus documentos
                y promover una educación más inclusiva.
              </p>
            </div>
          </div>
        </section>

        {/* 2. La problemática */}

        <section
          id="problematica"
          aria-labelledby="problem-title"
          className="flex items-center py-16 lg:min-h-[min(40vw,760px)] lg:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1770px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-20 lg:px-16 xl:px-[75px]">

            <div>
              <SectionLabel>
                La problemática
              </SectionLabel>

              <h2
                id="problem-title"
                className="mt-6 text-3xl font-bold leading-tight sm:text-4xl xl:text-6xl"
              >
                Un desafío real
                <br />
                en el ámbito{" "}
                <span className="text-[#047857]">
                  educativo
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#41446A] sm:text-lg xl:text-2xl">
                Muchos docentes enfrentan dificultades
                al adaptar sus materiales para
                estudiantes con distintas necesidades,
                falta de tiempo, conocimiento técnico
                y herramientas accesibles.
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/3] w-full max-w-[650px]">
              <Image
                src="/landing/landing%202%20img%20prof.svg"
                alt="Docente preocupada frente a una computadora y materiales educativos que requieren adaptación."
                fill
                unoptimized
                sizes="(max-width: 1023px) 90vw, 45vw"
                className="object-contain"
              />
            </div>

          </div>
        </section>

        {/* 3. Nuestro objetivo */}

        <section
          id="nuestro-objetivo"
          aria-labelledby="objective-title"
          className="flex items-center px-6 py-20 text-center lg:min-h-[min(32vw,615px)] lg:py-24"
        >
          <div className="mx-auto w-full max-w-5xl">
            <SectionLabel>
              Nuestro objetivo
            </SectionLabel>

            <h2
              id="objective-title"
              className="mt-7 text-3xl font-bold leading-tight sm:text-4xl xl:text-6xl"
            >
              Facilitar la creación
              <br />
              de recursos de{" "}
              <span className="text-primary">
                inclusión
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-[#41446A] sm:text-lg xl:text-2xl">
              Queremos acompañar a los docentes
              en el proceso de adaptar sus documentos,
              optimizando su tiempo y brindando
              herramientas que impulsen una educación
              más accesible para todos.
            </p>
          </div>
        </section>

        {/* 4. La solución */}

        <section
          id="la-solucion"
          aria-labelledby="solution-title"
          className="flex items-center py-20 lg:min-h-[min(39vw,750px)] lg:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1770px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-20 lg:px-16 xl:px-[75px]">

            <div className="relative order-2 mx-auto aspect-[2/1] w-full max-w-[760px] lg:order-1">
              <Image
                src="/landing/landing%202%20img%20edicion.svg"
                alt="Interfaz de LUMI con un documento original, barreras detectadas y recomendaciones de accesibilidad."
                fill
                unoptimized
                sizes="(max-width: 1023px) 90vw, 45vw"
                className="object-contain"
              />
            </div>

            <div className="order-1 lg:order-2">
              <SectionLabel>
                La solución
              </SectionLabel>

              <h2
                id="solution-title"
                className="mt-6 text-3xl font-bold leading-tight sm:text-4xl xl:text-6xl"
              >
                ¿Qué es{" "}
                <span className="text-[#6366F1]">
                  LUMI
                </span>
                ?
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#41446A] sm:text-lg xl:text-2xl">
                LUMI es una herramienta web que analiza
                documentos PDF, detecta barreras de
                accesibilidad y propone recomendaciones
                para solucionarlas, permitiendo que
                el docente decida si las acepta,
                modifica o descarta.
              </p>
            </div>

          </div>
        </section>
      </main>

      <LandingFooter />
    </>
  );
}
