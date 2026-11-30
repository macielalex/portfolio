"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";

const inputClass =
  "w-full rounded-md border border-border bg-transparent px-3 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function Contact() {
  const { t } = useI18n();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulated submission — replace with EmailJS or Formspree.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {t.contact.title}
        </h2>
        <p className="mt-4 text-muted-foreground">{t.contact.subtitle}</p>

        <div className="mt-12 grid gap-12 md:grid-cols-[1fr_auto]">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                {t.contact.form.name}
              </label>
              <input type="text" id="name" name="name" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                {t.contact.form.email}
              </label>
              <input type="email" id="email" name="email" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                {t.contact.form.message}
              </label>
              <textarea id="message" name="message" rows={4} required className={`${inputClass} resize-none`} />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-primary px-6 py-2.5 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
            >
              {isSubmitting ? t.contact.form.sending : isSuccess ? t.contact.form.success : t.contact.form.submit}
            </button>
          </form>

          <ul className="space-y-3 text-sm md:pt-8">
            <li>
              <a href={`mailto:${t.contact.info.email}`} className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
                {t.contact.info.email}
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/alex-maciel-867b8933"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/macielalex"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
