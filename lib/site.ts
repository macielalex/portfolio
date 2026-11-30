export const siteConfig = {
  name: "Alex Maciel Portfolio",
  title: "Alex Maciel | Desenvolvedor Full Stack Sênior",
  description:
    "Desenvolvedor Full Stack Sênior: backend, arquitetura e engenharia. APIs em Node.js e TypeScript, arquitetura em camadas e filas; app Flutter em produção com 10+ marcas e 80 mil+ usuários; 17 anos de TI.",
  locale: "pt_BR",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alexmaciel.dev.br",
  social: {
    github: "https://github.com/macielalex",
    linkedin: "https://www.linkedin.com/in/alex-maciel-867b8933",
  },
} as const;

export function getSiteUrl() {
  return new URL(siteConfig.url);
}
