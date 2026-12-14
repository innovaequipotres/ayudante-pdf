
import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "@/components/landing/Navbar";
import LandingFooter from "@/components/landing/LandingFooter";

export const metadata: Metadata = {
  title: "Equipo | LUMI",
  description:
    "Conocé al equipo de diseñadores y desarrolladores detrás de LUMI.",
};

type TeamMember = {
  name: string;
  role: string;
  photo?: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  behance?: string;
};

const members: TeamMember[] = [
  {
    name: "Agustín Alamino",
    photo: "/landing/equipo/agustin-alamino.webp",    role: "Product Manager",
    linkedin: "https://www.linkedin.com/in/agustin-alamino-715182125/",
  },
  {
    name: "Evangelina Arce",
    photo: "/landing/equipo/evangelina-arce.webp",    role: "Quality Assurance",
    linkedin: "https://www.linkedin.com/in/evangelina-sol-arce-335700423/",
  },
  {
    name: "Matias Peralta",
    photo: "/landing/equipo/matias-peralta.webp",
    role: "UX/UI Designer",
    github: "https://github.com/maatiasperalta",
    linkedin: "https://www.linkedin.com/in/matiasperalta-it/",
    behance: "https://www.behance.net/matiasperalta23",
  },
  {
    name: "Aylén Martel",
    photo: "/landing/equipo/aylen-martel.webp",
    role: "UX/UI Designer",
    github: "https://github.com/MAAY7001",
    linkedin: "https://www.linkedin.com/in/aylen-sol-martel",
    behance: "https://www.behance.net/aylen-sol-martel",
  },
  {
    name: "Cristian Bejarano",
    photo: "/landing/equipo/cristian-bejarano.webp",
    role: "Frontend",
    github: "https://github.com/kyruodioso",
    linkedin: "https://www.linkedin.com/in/cristian-bejarano-dev",
  },
  {
    name: "Cristina Carrizo",
    photo: "/landing/equipo/cristina-carrizo.webp",
    role: "Frontend",    github: "https://github.com/crysty72",
    linkedin: "https://www.linkedin.com/in/cristina-noem%C3%AD-carrizo-4aa29249",
  },
  {
    name: "Edison Fernandez",
    photo: "/landing/equipo/edison-fernandez.webp",
    role: "Data Analytics - IA",
    github: "https://github.com/edisonfernandezjef",
    linkedin: "https://www.linkedin.com/in/edison-fernandez",
  },
  {
    name: "Matías Zelarayán",
    photo: "/landing/equipo/matias-zelarayan.webp",
    role: "Backend",
    github: "https://github.com/R-Mutt22",
    linkedin: "https://www.linkedin.com/in/matiaszelarayan22/",
    behance: "https://www.behance.net/matiaszelarayan",
  },
  {
    name: "Agustín Commisso",
    photo: "/landing/equipo/agustin-commisso.webp",
    role: "Backend",
    github: "https://github.com/CuadraDev",
    linkedin: "https://www.linkedin.com/in/agustin-cuadrado-commisso/",
  },
  {
    name: "Mauricio Velazquez",
    photo: "/landing/equipo/mauricio-velazquez.webp",
    role: "Backend",
    github: "https://github.com/maurii9070",
    linkedin: "https://www.linkedin.com/in/mauricio-velazquez-dev/",
  },
];

function TeamCard({
  member,
}: {
  member: TeamMember;
}) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  const links = [
    { label: "GitHub", url: member.github },
    { label: "LinkedIn", url: member.linkedin },
    { label: "Portfolio", url: member.portfolio },
    { label: "Behance", url: member.behance },
  ];

  return (
    <article className="relative isolate overflow-hidden rounded-2xl bg-[#F5F8FF] px-6 pb-8 pt-5 text-center shadow-[0_5px_14px_#29225C15]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[35%] bg-[#D6DAF8]"
      />

      <div className="relative mx-auto grid size-[clamp(8rem,14.5vw,17.5rem)] place-items-center overflow-hidden rounded-full border-2 border-white bg-indigo-100">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`Fotografía de ${member.name}`}
            fill
            sizes="280px"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="text-4xl font-semibold text-indigo-700"
          >
            {initials}
          </span>
        )}
      </div>

      <h2 className="mt-5 text-xl font-bold text-[#29225C] lg:text-2xl">
        {member.name}
      </h2>

      <p className="mx-auto mt-3 inline-flex rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 lg:text-base">
        {member.role}
      </p>

      <div className="mt-6 flex min-h-11 flex-wrap items-center justify-center gap-3">
        {links.map(
          ({ label, url }) =>
            url && (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} de ${member.name}`}
                className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
              >
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-slate-600 text-white">
                  {label === "GitHub" ? (
                    <svg viewBox="0 0 16 16" fill="currentColor" className="size-5">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.16-.89-1.16-.73-.5.06-.49.06-.49.81.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.87c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.19c0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/>
                    </svg>
                  ) : label === "LinkedIn" ? (
                    <span className="text-lg font-bold">in</span>
                  ) : label === "Behance" ? (
                    <span className="text-sm font-bold">Bē</span>
                  ) : (
                    <span className="text-lg">↗</span>
                  )}
                </span>
              </a>
            )
        )}
      </div>
    </article>
  );
}

export default function EquipoPage() {
  return (
    <>
      <Navbar />

      <main
        id="contenido"
        className="bg-[#F5F8FF] bg-top bg-no-repeat text-[#29225C]"
        style={{
          backgroundImage:
            'url("/landing/FONDO%20LANDING%203.svg")',
          backgroundSize: "100% auto",
        }}
      >
        <section
          aria-labelledby="team-title"
          className="px-6 py-20 text-center lg:py-28"
        >
          <div className="mx-auto max-w-5xl">
            <span className="inline-flex rounded-full border border-indigo-300 bg-indigo-50/70 px-4 py-2 text-sm font-medium text-indigo-700">
              Nuestro equipo
            </span>

            <h1
              id="team-title"
              className="mt-8 text-4xl font-bold leading-tight sm:text-5xl xl:text-6xl"
            >
              Detrás de LUMI,
              <br />
              hay un{" "}
              <span className="text-[#6366F1]">
                gran equipo
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-[#41446A] sm:text-lg xl:text-xl">
              Somos un grupo de diseñadores y
              desarrolladores comprometidos con una
              educación más accesible e inclusiva.
            </p>
          </div>
        </section>

        <section
          aria-label="Integrantes del equipo LUMI"
          className="mx-auto w-full max-w-[1488px] px-6 pb-24 sm:px-12 lg:w-[84%] lg:pb-32"
        >
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-28 lg:gap-y-20">
            {members.map((member) => (
              <TeamCard
                key={member.name}
                member={member}
              />
            ))}
          </div>
        </section>
      </main>

      <LandingFooter />
    </>
  );
}
