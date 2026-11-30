"use client";

import { useI18n } from "@/lib/i18n";

export function Education() {
  const { t } = useI18n();

  // Cloud em andamento (matrícula em 26/11/2026); pós-graduação concluída.
  const degrees = [
    { ...t.education.cloud, status: t.education.inProgress },
    { ...t.education.spec, status: t.education.completed },
    { ...t.education.ai, status: undefined },
    { ...t.education.si, status: undefined },
    { ...t.education.adm, status: undefined },
  ];

  return (
    <section id="education" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {t.education.title}
        </h2>

        <ul className="mt-12 space-y-6">
          {degrees.map((item) => (
            <li key={item.degree}>
              <p className="font-medium text-foreground">
                {item.degree}
                {item.status && (
                  <span className="ml-3 font-mono text-xs font-normal text-muted-foreground">{item.status}</span>
                )}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
            </li>
          ))}
        </ul>

        {t.education.footnote ? <p className="mt-8 text-sm italic text-muted-foreground">{t.education.footnote}</p> : null}
      </div>
    </section>
  );
}
