"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Bell,
  CircleHelp,
  FileText,
  House,
  History,
  LogOut,
  Settings,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { applyPreferences, loadPreferences } from "@/lib/preferences";

const navigation = [
  { label: "Inicio", href: "/inicio", icon: House },
  { label: "Mis documentos", href: "/archivos", icon: FileText },
  { label: "Historial", href: "/historial", icon: History },
];

const utilities = [
  { label: "Ayuda", href: "/mantenimiento/ayuda", icon: CircleHelp },
  {
    label: "Configuración",
    href: "/configuracion",
    icon: Settings,
  },
  {
    label: "Notificaciones",
    href: "/mantenimiento/notificaciones",
    icon: Bell,
  },
];

function getInitials(fullName: string | null | undefined): string {
  const words = fullName?.trim().split(/\s+/).filter(Boolean) ?? [];
  const initials = words
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toLocaleUpperCase("es");

  return initials || "U";
}

function isActiveNavigationItem(href: string, pathname: string): boolean {
  if (href === "/archivos") {
    return ["/archivos", "/diagnostico", "/revision", "/editar"].some(
      (section) => pathname === section || pathname.startsWith(`${section}/`),
    );
  }

  return pathname === href;
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  useEffect(() => {
    applyPreferences(loadPreferences());
  }, []);

  function handleSignOut() {
    signOut();
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e5e8ef] bg-white">
      <div className="mx-auto grid min-h-[92px] w-full grid-cols-[1fr_auto] grid-rows-[48px_44px] px-4 md:h-12 md:min-h-0 md:max-w-[1440px] md:grid-cols-[1fr_auto_1fr] md:grid-rows-1 md:px-10">
        <Link
          href="/inicio"
          className="col-start-1 row-start-1 flex w-fit items-center"
          aria-label="LUMI - Accesibilidad y Educación. Ir al inicio"
        >
          <Image
            src="/Modal/nombre del logo 1 tamaño del navbar.svg"
            alt="LUMI - Accesibilidad y Educación"
            width={64}
            height={30}
            priority
          />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="col-span-2 row-start-2 -mx-4 flex min-w-0 items-stretch gap-1 overflow-x-auto px-4 md:col-span-1 md:col-start-2 md:row-start-1 md:mx-0 md:px-0"
        >
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = isActiveNavigationItem(href, pathname);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`-mb-px flex h-full shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600 ${
                  active
                    ? "border-indigo-600 text-indigo-700"
                    : "border-transparent text-[#343b4b] hover:text-indigo-700"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="col-start-2 row-start-1 flex items-stretch justify-self-end md:col-start-3">
          {utilities.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                title={label}
                className={`relative -mb-px flex h-full w-9 items-center justify-center border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600 ${
                  active
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-[#343b4b] hover:text-indigo-600"
                }`}
              >
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                {label === "Notificaciones" && (
                  <span className="absolute right-2 top-3 h-1.5 w-1.5 rounded-full bg-red-500">
                    <span className="sr-only">Hay notificaciones</span>
                  </span>
                )}
              </Link>
            );
          })}

          <details className="group relative">
            <summary
              aria-label="Menú de usuario"
              title={user?.full_name || "Cuenta"}
              className="-mb-px flex h-full cursor-pointer list-none items-center border-b-2 border-transparent pl-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-600 [&::-webkit-details-marker]:hidden"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-semibold text-white">
                {getInitials(user?.full_name)}
              </span>
            </summary>
            <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-56 rounded border border-slate-200 bg-white p-2 shadow-lg">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="truncate text-sm font-medium text-slate-900">
                  {user?.full_name || "Cuenta"}
                </p>
                {user?.email && (
                  <p className="truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                )}
              </div>
              <Link
                href="/perfil"
                onClick={(event) => {
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open");
                }}
                className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                Mi perfil
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <LogOut size={16} aria-hidden="true" />
                Cerrar sesión
              </button>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
