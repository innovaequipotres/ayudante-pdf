"use client";

import { useState, type FormEvent } from "react";

import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

const questions = [
  {
    question: "¿Qué tipos de PDF puedo revisar?",
    answer:
      "La experiencia está pensada para documentos educativos en PDF. Los archivos con texto seleccionable suelen ofrecer más información que un escaneo; un documento escaneado puede requerir reconocimiento óptico de caracteres (OCR), y los resultados pueden variar.",
  },
  {
    question: "¿La inteligencia artificial hace los cambios por mí?",
    answer:
      "No. La IA funciona como asistente: señala posibles barreras y propone alternativas. La persona docente revisa cada hallazgo y decide qué cambio tiene sentido para su material y su grupo.",
  },
  {
    question: "¿LUMI garantiza que mi PDF cumple WCAG 2.1 AA?",
    answer:
      "No. Las pautas WCAG 2.1 AA son una referencia para orientar la revisión, pero una sugerencia automática no equivale a una auditoría ni a una certificación. La accesibilidad requiere evaluación humana y pruebas con tecnologías de apoyo.",
  },
  {
    question: "¿Qué debería revisar antes de usar un documento?",
    answer:
      "Considerá si el texto se puede seleccionar, si las imágenes importantes tienen una descripción útil, si el orden de lectura es claro y si el contraste facilita la lectura. No subas información sensible sin verificar antes las políticas aplicables a tu institución.",
  },
];

export default function FaqAndContactSection() {
  const [formMessage, setFormMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setFormMessage("Revisá los campos indicados antes de continuar.");
      return;
    }

    setFormMessage(
      "La validación fue correcta. Esta demostración no envió ni guardó tus datos.",
    );
  }

  return (
    <>
      <section
        id="preguntas"
        aria-labelledby="faq-title"
        className="scroll-mt-24 py-16 lg:py-24"
      >
        <div className="mx-auto w-full max-w-5xl px-6">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              Preguntas frecuentes
            </span>

            <h2
              id="faq-title"
              className="mt-5 text-3xl font-bold text-[#101B3D] sm:text-4xl xl:text-5xl"
            >
              Todo lo que necesitás saber
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-lg border border-[#C9D5E8] bg-white">
            {questions.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[#C9D5E8] last:border-b-0"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 px-5 py-4 text-left text-base font-medium text-[#101B3D] transition-colors duration-200 ease-out hover:bg-indigo-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600 active:bg-indigo-100 [&::-webkit-details-marker]:hidden">
                  {item.question}

                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 text-indigo-600 transition-transform duration-200 ease-out group-open:rotate-180"
                  />
                </summary>

                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="scroll-mt-24 bg-slate-50 py-20 lg:py-24"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="max-w-lg">
            <p className="text-sm font-bold uppercase text-blue-700">
              Hablemos
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Contacto
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              ¿Querés conocer más sobre LUMI o acercarnos una idea para tu
              institución? Dejanos un mensaje.
            </p>
            <div className="mt-8 rounded-xl border border-blue-100 bg-white p-5">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700">
                  <Sparkles aria-hidden="true" className="size-5" />
                </span>
                <p className="text-sm leading-6 text-slate-700">
                  Tu experiencia ayuda a imaginar herramientas que acompañen
                  mejor la enseñanza inclusiva.
                </p>
              </div>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="grid gap-x-5 gap-y-4 sm:grid-cols-2"
            aria-describedby="form-note form-status"
          >
            <p id="form-note" className="sm:col-span-2 text-sm text-slate-600">
              Los campos con{" "}
              <span className="font-semibold text-rose-700">*</span> son
              obligatorios.
            </p>
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Nombre{" "}
                <span aria-hidden="true" className="text-rose-700">
                  *
                </span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                onChange={() => setFormMessage("")}
                className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Email{" "}
                <span aria-hidden="true" className="text-rose-700">
                  *
                </span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                onChange={() => setFormMessage("")}
                className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="contact-institution"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Institución
              </label>
              <input
                id="contact-institution"
                name="institution"
                type="text"
                autoComplete="organization"
                maxLength={150}
                className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-blue-600"
              />
            </div>
            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Asunto{" "}
                <span aria-hidden="true" className="text-rose-700">
                  *
                </span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                onChange={() => setFormMessage("")}
                className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-blue-600"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Mensaje{" "}
                <span aria-hidden="true" className="text-rose-700">
                  *
                </span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={10}
                maxLength={2000}
                onChange={() => setFormMessage("")}
                className="w-full resize-y rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-blue-600"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors duration-200 ease-out hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 active:bg-blue-800"
              >
                Enviar consulta
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
              <p
                id="form-status"
                role="status"
                aria-live="polite"
                className="mt-3 min-h-6 text-sm font-medium text-slate-700"
              >
                {formMessage}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export { default as LandingFooter } from "./LandingFooter";
