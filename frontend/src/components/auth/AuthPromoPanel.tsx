import Image from "next/image";
import { ScanSearch, UsersRound, WandSparkles } from "lucide-react";

const benefits = [
  {
    icon: ScanSearch,
    title: "Análisis inteligente",
    description: "Detectá y corregí barreras de accesibilidad.",
  },
  {
    icon: WandSparkles,
    title: "Sugerencias personalizadas",
    description: "Mejorá tus documentos con un solo clic.",
  },
  {
    icon: UsersRound,
    title: "Documentos más inclusivos",
    description: "Creá contenido accesible para todos.",
  },
];

export default function AuthPromoPanel() {
  return (
    <aside className="relative hidden min-h-svh overflow-hidden bg-[#F3F6FD] px-8 pb-8 pt-8 lg:flex lg:flex-col xl:px-12">
      <Image
        src="/Modal/nombre%20del%20logo%201.svg"
        alt="LUMI, Accesibilidad y educación"
        width={2193}
        height={1008}
        priority
        className="relative z-10 h-auto w-28 sm:w-32"
      />

      <Image
        src="/Login%20y%20Register/FondoImagenLogin.svg"
        alt=""
        aria-hidden="true"
        width={629}
        height={722}
        priority
        className="pointer-events-none absolute right-0 top-[7%] z-0 h-[76%] w-[54%] object-contain object-right"
      />
      <Image
        src="/Login%20y%20Register/ImagenLogin.svg"
        alt=""
        aria-hidden="true"
        width={552}
        height={488}
        priority
        className="pointer-events-none absolute right-0 top-[21%] z-0 h-auto w-[45%] max-w-[480px] object-contain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[12%] min-h-16 overflow-hidden"
      >
        <Image
          src="/Login%20y%20Register/fondoBaseLogin.svg"
          alt=""
          width={1170}
          height={282}
          className="absolute bottom-0 left-0 h-auto w-full max-w-none"
        />
      </div>

      <div className="relative z-10 mt-7 flex flex-1 flex-col">
        <h1 className="max-w-[390px] text-[2.25rem] font-bold leading-[1.08] text-[#101B70] xl:text-[2.625rem]">
          Aprendé, analizá
          <br />
          y mejorá tus
          <br />
          <span className="text-[#465BFF]">documentos.</span>
        </h1>
        <p className="mt-4 max-w-[320px] text-[1rem] leading-6 text-[#303B8E]">
          Con la ayuda de la IA, detectá barreras, recibí sugerencias y hacé tus
          textos más accesibles para todos.
        </p>

        <ul className="mt-6 grid max-w-[340px] gap-3.5">
          {benefits.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E3E9FC] text-[#101B70]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-[#101B70]">
                  {title}
                </span>
                <span className="block text-xs leading-5 text-[#303B8E]">
                  {description}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-auto pt-5 text-sm italic text-[#465BFF]">
          Tecnología que conecta personas.
        </p>
      </div>
    </aside>
  );
}
