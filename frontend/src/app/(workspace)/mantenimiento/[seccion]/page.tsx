import { notFound, redirect } from "next/navigation";
import SectionInDevelopment from "@/components/SectionInDevelopment";

const sections = ["ayuda", "configuracion", "notificaciones"] as const;
type Section = (typeof sections)[number];

function isSection(value: string): value is Section {
  return sections.includes(value as Section);
}

export default async function MantenimientoSectionPage({
  params,
}: {
  params: Promise<{ seccion: string }>;
}) {
  const { seccion } = await params;

  if (seccion === "configuracion") {
    redirect("/configuracion");
  }

  if (!isSection(seccion)) {
    notFound();
  }

  return <SectionInDevelopment />;
}
