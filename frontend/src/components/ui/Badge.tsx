import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

export type BadgeVariant =
  | "Alta"
  | "Media"
  | "Baja"
  | "Aplicada"
  | "En edición"
  | "Analizado"
  | "Adaptado"
  | "Guardado"
  | "Sin guardar"
  | "Finalizado"
  | "Revisado"
  | "Procesando"
  | "alta"
  | "media"
  | "baja"
  | "info"
  | "categoria"
  | "adaptado"
  | "analizado"
  | "en-edicion";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant: BadgeVariant;
  children?: ReactNode;
}

const legacyShape = "rounded-full py-0.5 font-medium";

const variantClasses: Record<BadgeVariant, string> = {
  Alta: `${legacyShape} border-severity-high/25 bg-severity-high/10 text-red-800`,
  Media: `${legacyShape} border-severity-medium/25 bg-severity-medium/10 text-amber-900`,
  Baja: `${legacyShape} border-severity-low/25 bg-severity-low/10 text-blue-800`,
  Aplicada: `${legacyShape} border-emerald-200 bg-emerald-50 text-emerald-800`,
  "En edición": `${legacyShape} border-blue-200 bg-blue-50 text-blue-800`,
  Analizado: `${legacyShape} border-cyan-200 bg-cyan-50 text-cyan-800`,
  Adaptado: `${legacyShape} border-[#D8CBFF] bg-[#F3EEFF] text-[#6D28D9]`,
  Guardado: `${legacyShape} border-emerald-200 bg-emerald-50 text-emerald-800`,
  "Sin guardar": `${legacyShape} border-amber-200 bg-amber-50 text-amber-800`,
  Finalizado: `${legacyShape} border-slate-200 bg-slate-100 text-slate-800`,
  Revisado: `${legacyShape} border-teal-200 bg-teal-50 text-teal-800`,
  Procesando: `${legacyShape} border-sky-200 bg-sky-50 text-sky-800`,
  alta: "border-[#F4A9B7] bg-[#FDE9EE] text-[#C2185B]",
  media: "border-[#F7C684] bg-[#FFF2DF] text-[#B45309]",
  baja: "border-[#C9B8F5] bg-[#F0EBFF] text-[#6D28D9]",
  info: "border-[#9EC5FE] bg-[#E6F2FF] text-[#1D4ED8]",
  categoria: "rounded-full border-0 bg-[#F1F5F9] text-[#475569]",
  adaptado: "border-[#D8CBFF] bg-[#F3EEFF] text-[#6D28D9]",
  analizado: "border-[#A7DFC6] bg-[#E7F7F0] text-[#047857]",
  "en-edicion": "border-[#B7C7F7] bg-[#E8EDFC] text-[#4338CA]",
};

export function Badge({ variant, className, children, ...props }: BadgeProps) {
  const classes = twMerge(
    clsx(
      "inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold",
      variantClasses[variant],
      className,
    ),
  );

  return (
    <span {...props} className={classes}>
      {children ?? variant}
    </span>
  );
}
