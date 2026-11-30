"use client";

import { useI18n } from "@/lib/i18n";

export function Experience() {
  const { t } = useI18n();

  const jobs = [
    t.experience.fiibo,
    t.experience.avenida,
    t.experience.wms,
    t.experience.wmsCoord,
    t.experience.wmsConsult,
    t.experience.lux,
    t.experience.shalom,
  ];

  return (
    <section id="experience" className="scroll-mt-24 bg-card px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {t.experience.title}
        </h2>

        <ol className="mt-12">
          {jobs.map((job) => (
            <li key={job.company} className="border-t border-border py-8 first:border-t-0 first:pt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-semibold text-foreground">{job.role}</h3>
                <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
              </div>
              <p className="mt-1 text-primary">{job.company}</p>
              {job.description && <p className="mt-3 text-muted-foreground">{job.description}</p>}
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
