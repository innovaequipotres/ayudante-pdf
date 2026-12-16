"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

type SectionInDevelopmentProps = {
  title?: string;
  description?: string;
  backHref?: string;
};

export default function SectionInDevelopment({
  title = "Esta sección está en desarrollo",
  description = "Estamos trabajando para habilitar esta funcionalidad y mejorar tu experiencia en la plataforma.",
  backHref = "/inicio",
}: SectionInDevelopmentProps) {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.replace(backHref);
  }

  return (
    <section className="relative isolate flex min-h-[calc(100svh-92px)] w-full max-w-none flex-col items-center justify-center overflow-hidden bg-[#f8faff] px-4 py-8 text-slate-900 md:min-h-[calc(100svh-48px)]">
      <Image
        src="/Mantenimiento/FONDO%20SOLO%20MANTENIMIENTO.svg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none z-0 object-fill"
      />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <h1 className="text-xl font-medium text-[#101b3d] sm:text-2xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600 sm:text-sm">
          {description}
        </p>
        <Image
          src="/Mantenimiento/FONDO%20IMG%20MANTENIMIENTO.svg"
          alt="Ilustración de sección en desarrollo"
          width={882}
          height={425}
          priority
          sizes="(max-width: 532px) calc(100vw - 32px), 500px"
          className="mt-6 h-auto w-full max-w-125"
        />
        <button
          type="button"
          onClick={handleBack}
          className="mt-6 inline-flex min-h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Volver atrás
        </button>
      </div>
    </section>
  );
}
