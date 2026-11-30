"use client";

import { useI18n } from "@/lib/i18n";

export function TechStack() {
  const { t } = useI18n();

  // Ordem por prioridade: arquitetura e backend primeiro, mobile depois.
  const groups = [
    t.stack.architecture,
    t.stack.backend,
    t.stack.cloud,
    t.stack.delivery,
    t.stack.ai,
    t.stack.mobile,
    t.stack.observability,
    t.stack.enterprise,
  ];

  return (
    <section id="stack" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {t.stack.title}
        </h2>

        <dl className="mt-12 grid gap-8 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title}>
              <dt className="font-medium text-foreground">{group.title}</dt>
              <dd className="mt-2 font-mono text-sm leading-relaxed text-muted-foreground">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
