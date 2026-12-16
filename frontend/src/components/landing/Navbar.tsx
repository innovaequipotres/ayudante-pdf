"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { applyPreferences, loadPreferences } from "@/lib/preferences";

const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/nuestra-historia", label: "Nuestra historia" },
  { href: "/equipo", label: "Equipo" },
];

function Brand() {
  return (
    <Link
      href="/"
      aria-label="LUMI - Ir al inicio"
      className="inline-flex shrink-0 items-center rounded-md transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:opacity-60"
    >
      <Image
        src="/Modal/nombre%20del%20logo%201%20tama%C3%B1o%20del%20navbar.svg"
        alt="LUMI - Accesibilidad y educación"
        width={109}
        height={50}
        unoptimized
      />
    </Link>
  );
}

function AuthLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link
        href="/login"
        onClick={onNavigate}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#C9D5E8] bg-white px-4 py-3 text-sm font-semibold text-[#101B3D] transition-colors duration-200 ease-out hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100"
      >
        Iniciar sesión
      </Link>

      <Link
        href="/registro"
        onClick={onNavigate}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#6366F1] bg-[#6366F1] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-800"
      >
        Registrarse
      </Link>
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    applyPreferences(loadPreferences());
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_2px_6px_#1F29371A] backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex min-h-20 w-full max-w-[1920px] items-center justify-between gap-6 px-4 py-3 sm:px-8 xl:px-18.75"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsMenuOpen(false);
          }
        }}
      >
        <div className="lg:flex-1">
          <Brand />
        </div>

        <ul className="hidden items-center justify-center gap-4 lg:flex xl:gap-7">
          {navigation.map(({ href, label }) => {
            const active = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap border-b-2 px-3 py-3 text-base transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:text-indigo-800 xl:text-lg ${
                    active
                      ? "border-[#6366F1] font-semibold text-[#6366F1]"
                      : "border-transparent text-[#101B3D] hover:border-indigo-500 hover:text-indigo-700"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden flex-1 items-center justify-end gap-4 lg:flex">
          <AuthLinks />
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
          aria-controls="landing-mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-lg border border-[#C9D5E8] text-[#101B3D] transition-colors duration-200 ease-out hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100 lg:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>

        <div
          id="landing-mobile-menu"
          hidden={!isMenuOpen}
          className="absolute inset-x-4 top-full rounded-xl border border-[#C9D5E8] bg-white p-4 shadow-lg lg:hidden"
        >
          <ul className="grid gap-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block rounded-lg px-4 py-3 transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100 ${
                    pathname === href
                      ? "bg-indigo-50 font-semibold text-indigo-700"
                      : "text-[#101B3D] hover:bg-slate-50"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-3 border-t border-slate-200 pt-4">
            <AuthLinks onNavigate={() => setIsMenuOpen(false)} />
          </div>
        </div>
      </nav>
    </header>
  );
}
