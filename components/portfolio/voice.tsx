"use client";

import { useI18n } from "@/lib/i18n";

export function Voice() {
  const { t } = useI18n();

  return (
    <section id="sobre" className="px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {t.voice.title}
        </h2>
        <div className="mt-6 space-y-5">
          {t.voice.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
