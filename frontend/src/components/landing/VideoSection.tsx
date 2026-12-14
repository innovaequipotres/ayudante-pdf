
import { PlayCircle } from "lucide-react";

export default function VideoSection() {
  return (
    <section
      id="demostracion"
      aria-labelledby="video-title"
      className="scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1770px] px-6 lg:px-16 xl:px-[75px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">

          <div className="flex aspect-video flex-col items-center justify-center gap-4 rounded-xl border border-indigo-200 bg-[#E1E5FA]">
            <PlayCircle
              aria-hidden="true"
              className="size-16 text-[#6366F1]"
              strokeWidth={1.5}
            />

            <p className="text-lg font-semibold text-[#101B3D]">
              Video de presentación
            </p>

            <p className="px-4 text-center text-sm text-slate-600">
              Próximamente disponible
            </p>
          </div>

          <div>
            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              Nuestro potencial
            </span>

            <h2
              id="video-title"
              className="mt-5 text-3xl font-bold leading-tight text-[#101B3D] sm:text-4xl xl:text-5xl"
            >
              Del material original a un documento
              listo para{" "}
              <span className="text-primary">
                todos.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#101B3D] lg:text-lg">
              Observá cómo LUMI analiza tu archivo,
              detecta barreras, explica cada recomendación
              y te permite editar y guardar el resultado.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
