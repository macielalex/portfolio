"use client";

import { useI18n } from "@/lib/i18n";

const FIIBO_STORE_URL = "https://play.google.com/store/apps/details?id=br.com.inter_brasil_app&hl=pt_BR";
const FIEC_STORE_URL = "https://play.google.com/store/apps/details?id=br.com.fiec&hl=pt_BR";
const ICON_REPO_URL = "https://github.com/macielalex/dynamic_app_icon";
const SCOREBOARD_REPO_URL = "https://github.com/macielalex/scoreboard";
const SCOREBOARD_LIVE_URL = "https://euphonious-meringue-41868f.netlify.app/";
const OFFICE_REPO_URL = "https://github.com/macielalex/escritorio-pessoal";
const SAAS_DEMO_URL = "https://macielalex.github.io/saas-benefits-platform/";
const SAAS_REPO_URL = "https://github.com/macielalex/saas-benefits-platform";
const SAAS_ADR_URL = "https://github.com/macielalex/saas-benefits-platform/tree/main/docs/adr";

type Link = { label: string; href: string; ariaLabel?: string };

type Project = {
  name: string;
  body: string;
  followUp?: string;
  result?: string;
  links: Link[];
  image?: { src: string; alt: string };
};

function LinkRow({ links }: { links: Link[] }) {
  if (links.length === 0) return null;
  return (
    <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.ariaLabel}
          className="border-b border-primary/60 pb-0.5 text-primary transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {link.label}
        </a>
      ))}
    </p>
  );
}

export function ProjectList() {
  const { t, locale } = useI18n();
  const isPt = locale === "pt";

  // Ordem por prioridade: backend e arquitetura primeiro.
  const projects: Project[] = [
    {
      name: t.projects.saasBenefits.title,
      body: t.projects.saasBenefits.description,
      result: t.projects.saasBenefits.result,
      image: { src: "/projects/saas-benefits-fluxo.gif", alt: t.projects.saasBenefits.gifAlt },
      links: [
        { label: t.projects.saasBenefits.demoLabel, href: SAAS_DEMO_URL, ariaLabel: t.projects.saasBenefits.demoAriaLabel },
        { label: t.projects.saasBenefits.githubLabel, href: SAAS_REPO_URL, ariaLabel: t.projects.saasBenefits.githubAriaLabel },
        { label: t.projects.saasBenefits.decisionsLabel, href: SAAS_ADR_URL, ariaLabel: t.projects.saasBenefits.decisionsAriaLabel },
      ],
    },
    {
      name: t.projects.whitelabel.title,
      body: t.projects.whitelabel.description,
      result: isPt
        ? "80 mil+ beneficiários ativos, 10+ marcas, 71% de retenção em 28 dias e mais de 1.100 testes automatizados."
        : "80,000+ active beneficiaries, 10+ brands, 71% retention at 28 days, and over 1,100 automated tests.",
      links: [
        { label: t.projects.whitelabel.fiiboLabel, href: FIIBO_STORE_URL, ariaLabel: t.projects.whitelabel.fiiboAriaLabel },
        { label: t.projects.whitelabel.fiecLabel, href: FIEC_STORE_URL, ariaLabel: t.projects.whitelabel.fiecAriaLabel },
      ],
    },
    {
      name: t.projects.ai.title,
      body: t.projects.ai.description,
      followUp: t.projects.ai.platform,
      result: `${t.projects.ai.rag.title}: ${t.projects.ai.rag.text} ${t.projects.ai.agents.title}: ${t.projects.ai.agents.text} ${t.projects.ai.analytics.title}: ${t.projects.ai.analytics.text}`,
      links: [],
    },
    {
      name: t.projects.dynamicAppIcon.title,
      body: t.projects.dynamicAppIcon.description,
      links: [{ label: t.projects.dynamicAppIcon.githubLabel, href: ICON_REPO_URL, ariaLabel: t.projects.dynamicAppIcon.githubAriaLabel }],
    },
    {
      name: t.projects.scoreboard.title,
      body: t.projects.scoreboard.description,
      links: [
        { label: t.projects.scoreboard.liveLabel, href: SCOREBOARD_LIVE_URL, ariaLabel: t.projects.scoreboard.liveAriaLabel },
        { label: t.projects.scoreboard.githubLabel, href: SCOREBOARD_REPO_URL, ariaLabel: t.projects.scoreboard.githubAriaLabel },
      ],
    },
    {
      name: t.projects.agentsOffice.title,
      body: t.projects.agentsOffice.description,
      result: t.projects.agentsOffice.architecture,
      links: [{ label: t.projects.agentsOffice.githubLabel, href: OFFICE_REPO_URL, ariaLabel: t.projects.agentsOffice.githubAriaLabel }],
    },
  ];

  return (
    <section id="projects" className="scroll-mt-24 border-y border-border bg-card/60 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          {t.projects.title}
        </h2>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
          {t.projects.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-semibold text-primary">{stat.value}</dt>
              <dd className="mt-1 font-mono text-xs text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-12">
          {projects.map((project) => (
            <li key={project.name} className="border-t border-border py-10 first:border-t-0 first:pt-0">
              <h3 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{project.name}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.body}</p>
              {project.followUp && <p className="mt-3 leading-relaxed text-muted-foreground">{project.followUp}</p>}
              {project.result && <p className="mt-3 leading-relaxed text-foreground/90">{project.result}</p>}
              {project.image && (
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  width={800}
                  height={495}
                  loading="lazy"
                  className="mt-6 w-full rounded-md border border-border"
                />
              )}
              <LinkRow links={project.links} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
