"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";

// Um código, muitas marcas: os logos das quatro marcas nomeadas no site, na mesma moldura.
const brands = [
  { src: "/logos/fiibo.png", alt: "Fiibo" },
  { src: "/logos/fiec.png", alt: "FIEC" },
  { src: "/logos/xp.png", alt: "XP" },
  { src: "/logos/doctorclin.png", alt: "Doctorclin" },
];

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="px-6 pt-36 pb-28 md:pt-44">
      <div className="mx-auto grid max-w-5xl items-end gap-16 md:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span aria-hidden="true" className="text-matrix">●</span>
            {t.hero.availability}
          </p>

          <h1 className="mt-6 font-display text-6xl leading-[0.95] font-semibold tracking-tight text-foreground md:text-8xl">
            Alex Maciel
          </h1>

          <p className="mt-8 font-display text-2xl leading-snug text-primary md:text-3xl">{t.hero.title}</p>
          <p className="mt-3 font-mono text-sm text-foreground">{t.hero.highlight}</p>
          <p className="mt-1 font-mono text-sm text-muted-foreground">{t.hero.stackLine}</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.hero.subtitle}</p>

          <a
            href="#projects"
            className="mt-10 inline-block border-b-2 border-primary pb-1 font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {t.hero.cta}
          </a>
        </div>

        <figure className="w-full max-w-[280px] md:w-[280px]">
          <div className="grid grid-cols-2 gap-3">
            {brands.map((brand) => (
              <div
                key={brand.alt}
                className="relative aspect-square overflow-hidden rounded-[22%] border border-border"
              >
                <Image src={brand.src} alt={brand.alt} fill sizes="140px" className="object-cover" />
              </div>
            ))}
          </div>
          <figcaption className="mt-4 font-mono text-xs text-muted-foreground">{t.projects.whitelabel.title}</figcaption>
        </figure>
      </div>
    </section>
  );
}
