import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bell, CircleHelp, Settings } from "lucide-react";

const sections = {
  ayuda: {
    title: "Ayuda",
    description: "El centro de ayuda estará disponible próximamente.",
    icon: CircleHelp,
  },
  configuracion: {
    title: "Configuración",
    description:
      "Las opciones de configuración estarán disponibles próximamente.",
    icon: Settings,
  },
  notificaciones: {
    title: "Notificaciones",
    description: "Las notificaciones estarán disponibles próximamente.",
    icon: Bell,
  },
} as const;

type Section = keyof typeof sections;

function isSection(value: string): value is Section {
  return Object.prototype.hasOwnProperty.call(sections, value);
}

export default async function MantenimientoSectionPage({
  params,
}: {
  params: Promise<{ seccion: string }>;
}) {
  const { seccion } = await params;

  if (!isSection(seccion)) {
    notFound();
  }

  const { title, description, icon: Icon } = sections[seccion];

  return (
    <div className="min-h-[calc(100svh-3rem)] bg-[#f7fafc] px-4 py-10 text-slate-900 sm:px-8 sm:py-14">
      <section className="mx-auto max-w-3xl">
        <Link
          href="/inicio"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al inicio
        </Link>
        <div className="mt-10 border-t border-slate-200 pt-8">
          <Icon
            size={24}
            strokeWidth={1.8}
            className="text-indigo-600"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-2xl font-semibold text-[#101b3d]">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          <p className="mt-6 inline-flex border-l-2 border-indigo-600 pl-3 text-sm text-slate-700">
            Estamos preparando esta sección.
          </p>
        </div>
      </section>
    </div>
  );
}
