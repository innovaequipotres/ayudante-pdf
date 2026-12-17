"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const githubUrl = "https://github.com/innovaequipotres/ayudante-pdf";

const figmaUrl =
  "https://www.figma.com/design/96NY4KWkFaIoAYNUz1CQyP/Free----InnovaLab---LUMI";

type InfoPanel = "terminos" | "privacidad" | null;

export default function LandingFooter() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<InfoPanel>(null);

  function handleContactClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      pathname !== "/" ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const contactSection = document.getElementById("contacto");
    if (!contactSection) return;

    event.preventDefault();
    if (window.location.hash !== "#contacto") {
      window.history.pushState(null, "", "/#contacto");
    }

    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("reduce-motion");

    contactSection.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  }

  function togglePanel(value: InfoPanel) {
    setPanel((current) => (current === value ? null : value));
  }

  const overlayClass =
    "absolute rounded-md bg-transparent transition-colors duration-200 ease-out hover:bg-indigo-100/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 active:bg-indigo-200/30";

  return (
    <footer className="bg-[#F5F8FF] text-[#101B3D]">
      {/* Footer original para escritorio */}
      <div className="relative hidden xl:block">
        <Image
          src="/landing/Fotter.svg"
          alt="LUMI. Tecnología al servicio de una educación más inclusiva. 2026, Equipo 3, InnovaLab. Todos los derechos reservados."
          width={1932}
          height={395}
          unoptimized
          className="h-auto w-full"
        />

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Repositorio de LUMI en GitHub"
          className={overlayClass}
          style={{
            left: "82.8%",
            top: "42%",
            width: "5.5%",
            height: "27%",
          }}
        />

        <a
          href={figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Diseño de LUMI en Figma"
          className={overlayClass}
          style={{
            left: "90.5%",
            top: "42%",
            width: "5.5%",
            height: "27%",
          }}
        />

        <button
          type="button"
          aria-label="Términos y condiciones"
          aria-expanded={panel === "terminos"}
          aria-controls="footer-information"
          onClick={() => togglePanel("terminos")}
          className={overlayClass}
          style={{
            left: "77.8%",
            top: "77%",
            width: "9.5%",
            height: "13%",
          }}
        />

        <button
          type="button"
          aria-label="Privacidad"
          aria-expanded={panel === "privacidad"}
          aria-controls="footer-information"
          onClick={() => togglePanel("privacidad")}
          className={overlayClass}
          style={{
            left: "87.3%",
            top: "77%",
            width: "4.5%",
            height: "13%",
          }}
        />

        <Link
          href="/#contacto"
          onClick={handleContactClick}
          aria-label="Contacto"
          className={overlayClass}
          style={{
            left: "92%",
            top: "77%",
            width: "4.5%",
            height: "13%",
          }}
        />
      </div>

      {/* Footer adaptable para celulares y tablets */}
      <div className="rounded-t-3xl bg-[#DCE2FA] px-6 py-10 xl:hidden">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            aria-label="LUMI, ir al inicio"
            className="inline-flex rounded-md transition-opacity duration-200 ease-out hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:opacity-60"
          >
            <Image
              src="/Modal/nombre%20del%20logo%201%20tama%C3%B1o%20del%20navbar.svg"
              alt="LUMI"
              width={109}
              height={50}
              unoptimized
            />
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Tecnología al servicio de una educación más inclusiva.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de LUMI"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-indigo-200 bg-white px-5 text-indigo-900 transition-colors duration-200 ease-out hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100"
            >
              <span className="text-sm font-semibold">GitHub</span>
            </a>

            <a
              href={figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Figma de LUMI"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-indigo-200 bg-white px-5 text-indigo-900 transition-colors duration-200 ease-out hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100"
            >
              <span className="text-sm font-semibold">Figma</span>
            </a>
          </div>

          <nav
            aria-label="Información de LUMI"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm"
          >
            <button
              type="button"
              aria-expanded={panel === "terminos"}
              aria-controls="footer-information"
              onClick={() => togglePanel("terminos")}
              className="min-h-11 transition-colors duration-200 ease-out hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:text-indigo-700"
            >
              Términos y condiciones
            </button>

            <button
              type="button"
              aria-expanded={panel === "privacidad"}
              aria-controls="footer-information"
              onClick={() => togglePanel("privacidad")}
              className="min-h-11 transition-colors duration-200 ease-out hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:text-indigo-700"
            >
              Privacidad
            </button>

            <Link
              href="/#contacto"
              onClick={handleContactClick}
              className="inline-flex min-h-11 items-center transition-colors duration-200 ease-out hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 active:text-indigo-700"
            >
              Contacto
            </Link>
          </nav>

          <p className="mt-6 border-t border-indigo-200 pt-5 text-xs leading-relaxed">
            © 2026 — LUMI — Equipo 3 — Mañana — InnovaLab — Todos los derechos
            reservados.
          </p>
        </div>
      </div>

      <div
        id="footer-information"
        hidden={panel === null}
        className="bg-[#D1DAFD] px-6 py-6"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-lg font-semibold">
            {panel === "terminos" ? "Términos y condiciones" : "Privacidad"}
          </h2>

          <p className="mt-3 text-sm leading-relaxed">
            {panel === "terminos"
              ? "Las sugerencias de LUMI son orientativas y no sustituyen una auditoría de accesibilidad. Los términos completos están pendientes de publicación."
              : "El formulario de contacto de esta demostración no envía ni almacena los datos ingresados. La política de privacidad completa está pendiente de publicación."}
          </p>

          <button
            type="button"
            onClick={() => setPanel(null)}
            className="mt-4 min-h-11 rounded-lg border border-indigo-300 bg-white px-5 py-2 text-sm font-semibold transition-colors duration-200 ease-out hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100"
          >
            Cerrar
          </button>
        </div>
      </div>
    </footer>
  );
}
