"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Locale = "pt" | "en";

const translations = {
  pt: {
    nav: {
      projects: "Impacto",
      experience: "Experiência",
      stack: "Stack",
      education: "Formação",
      contact: "Contato",
      extras: "Extras",
    },
    hero: {
      availability:
        "Aberto para freelas e CLT remoto — prefiro projeto com problema real a pitch bonito.",
      title: "Dev full stack que veio do chão de fábrica",
      highlight: "Fullstack · IA aplicada",
      stackLine: "Node.js · NestJS · RAG · Agentes",
      subtitle:
        "Construo APIs e serviços em Node.js e TypeScript, com arquitetura em camadas, filas, testes e observabilidade. Há mais de 4 anos também sustento um app Flutter em produção, com 80 mil+ usuários e 10+ marcas.",
      cta: "Ver o que ando fazendo",
    },
    voice: {
      title: "O que eu penso sobre desenvolvimento em 2026",
      body: [
        "Prefiro side project que chega à produção, e meço o que acontece depois do deploy.",
        "Sou desenvolvedor full stack com 17 anos de TI, do levantamento de regras de negócio na implantação de ERP e WMS à engenharia de software. Projeto sistemas que precisam funcionar depois do go-live: APIs com contrato documentado em Swagger/OpenAPI, filas com retry e DLQ, e decisões estruturais registradas em ADRs.",
        "Na Fiibo, cuido de um app Flutter com 10+ marcas em uma única base. Uma correção na décima primeira marca não pode quebrar as outras dez. Por isso, testes em camadas (mais de 1.100 casos) e observabilidade (OpenTelemetry, Crashlytics, GA4) fazem parte da entrega, não são uma etapa posterior.",
        "Flutter faz sentido para produto sério, mas o critério é o comportamento em produção, não o build verde. Vale o mesmo para a API que sustenta o app: a métrica de produção importa mais do que a camada que aparece na apresentação.",
      ],
    },
    projects: {
      title: "O que ando construindo",
      stats: [
        { value: "80k+", label: "beneficiários ativos" },
        { value: "10+", label: "marcas no mesmo código" },
        { value: "71%", label: "retenção em 28 dias" },
        { value: "13:24", label: "tempo médio por sessão" },
        { value: "1.100+", label: "testes automatizados no app" },
        { value: "17", label: "anos em TI, do ERP ao código" },
      ],
      whitelabel: {
        title: "Um app, dez marcas",
        description:
          "Na Fiibo, o mesmo Flutter roda como Fiibo, FIEC, XP, Doctorclin e outras. O trabalho pesado não é a tela bonita — é fazer deploy de uma marca nova sem derrubar as outras. Shorebird entra quando a correção não pode esperar a fila da loja.",
        storeLinksLabel: "Ver na Play Store",
        fiiboLabel: "Fiibo",
        fiecLabel: "RH Benefícios FIEC",
        fiiboAriaLabel:
          "App Fiibo na Google Play Store, link externo abre em nova aba",
        fiecAriaLabel:
          "App RH Benefícios FIEC na Google Play Store, link externo abre em nova aba",
      },
      metrics: {
        title: "Números de produção",
        subtitle: "Dados reais do app em produção. Não inventei isso num slide.",
        lives: "beneficiários ativos",
        flavors: "marcas no mesmo código",
        retention: "retenção em 28 dias",
        engagement: "tempo médio por sessão",
        tests: "testes automatizados no app",
        years: "anos em TI, do ERP ao código",
        pipeline: "GA4 + Firebase Crashlytics + groundcover APM",
      },
      business: {
        title: "Do ERP ao full stack",
        description:
          "Trabalhei com SQL Server e Oracle mapeando processo de indústria antes de escrever Flutter. Quando alguém fala em regra de negócio na reunião, eu já vi isso rodando num ERP — não preciso fingir que entendi.",
        operationalNote:
          "Antes disso, implantei WMS em operações logísticas, da configuração ao go-live. Aprendi que cronograma e treinamento pesam tanto quanto o código.",
      },
      ownProducts: {
        title: "Produtos meus",
        subtitle: "",
        badge: "Em construção",
        phonemidia: {
          name: "PhoneMidiaEasy",
          description:
            "Cliente queria tocar música no sistema Android do carro via Bluetooth, offline. Começou como pedido real, não como ideia de startup.",
        },
      },
      dynamicAppIcon: {
        title: "dynamic_app_icon",
        badge: "Open Source",
        description:
          "Precisávamos trocar o ícone do app sem atualizar a Play Store a cada campanha de branding. Esse package resolve isso no Android e no iOS.",
        deepDiveLabel: "Por baixo dos panos:",
        android: "Android: activity-alias e PackageManager",
        ios: "iOS: alternateIcons",
        bridge: "Flutter Method Channels (Kotlin/Swift)",
        githubLabel: "Ver no GitHub",
        githubAriaLabel:
          "Repositório dynamic_app_icon no GitHub, link externo abre em nova aba",
      },
      ai: {
        title: "IA no trabalho, não no pitch",
        description:
          "Na Fiibo, IA virou ferramenta de engenharia: ajuda a sustentar o app em produção e responde perguntas do negócio. Não é demo que só funciona no slide.",
        platform:
          "Criei uma plataforma de agentes sobre Claude Code que apoia a engenharia e a sustentação de um app em produção: investiga ocorrências, responde perguntas do negócio e automatiza tarefas repetitivas.",
        rag: {
          title: "RAG local para sustentação",
          text: "Ollama com embeddings nomic-embed-text, Qdrant, reranking e Dify, montado para executar ações de sustentação do app.",
        },
        agents: {
          title: "Agentes com Claude Code",
          text: "9 agentes, 42 skills e hooks orquestrados no Claude Code e no Cursor, mais servidores MCP próprios.",
        },
        analytics: {
          title: "Analytics conversacional",
          text: "Times de produto e negócio perguntam em linguagem natural e a resposta sai do GA4 e do BigQuery.",
        },
        studying: "Em estudo: agentes de IA generativa",
      },
      agentsOffice: {
        title: "escritorio-pessoal",
        badge: "Projeto pessoal",
        description:
          "Seis agentes de IA agendados (cinco ativos) acompanham finanças pessoais: diário, leitor de faturas, semanal, previsão, estratégia e lembretes. Cada agente é dono de um campo do banco compartilhado e só escreve se a versão que leu ainda for a atual.",
        architecture:
          "Agentes coordenados por um banco compartilhado: cada um escreve só no seu campo e só se a versão lida ainda for a atual. TypeScript strict com 24 testes Vitest e CI com gitleaks.",
        rulesLabel: "Proibido por regra:",
        rules: "pagar, transferir, contratar crédito, excluir ou responder e-mail.",
        deepDiveLabel: "Por baixo dos panos:",
        openFinance: "Open Finance somente leitura",
        models: "Modelo escolhido pelo custo do erro",
        tests: "TypeScript strict + 24 testes Vitest",
        ci: "GitHub Actions + gitleaks",
        dataNote: "O repositório usa dados fictícios.",
        githubLabel: "Ver no GitHub",
        githubAriaLabel:
          "Repositório escritorio-pessoal no GitHub, link externo abre em nova aba",
      },
      scoreboard: {
        title: "scoreboard",
        badge: "Open Source",
        description:
          "Placar eletrônico de vôlei para usar no celular — toque para marcar ponto, arraste para desfazer. PWA leve, sem build, funciona offline na quadra.",
        deepDiveLabel: "Por baixo dos panos:",
        pwa: "PWA instalável",
        offline: "Service worker + offline",
        stack: "HTML, CSS e JS puro",
        githubLabel: "Ver no GitHub",
        githubAriaLabel:
          "Repositório scoreboard no GitHub, link externo abre em nova aba",
        liveLabel: "Ver em produção",
        liveAriaLabel:
          "Placar de Vôlei em produção no Netlify, link externo abre em nova aba",
      },
      saasBenefits: {
        title: "SaaS de benefícios multi-tenant",
        badge: "Projeto pessoal",
        description:
          "Como separar responsabilidades num SaaS multi-tenant para que uma empresa nunca afete a outra, e como cada decisão de arquitetura foi tomada com alternativas e trade-offs explícitos.",
        result:
          "Fila gerenciada com DLQ em vez de Kafka, pelo custo operacional. Um banco por serviço, para não acoplar esquemas. Tenant vindo do token, nunca do cliente. Segredos obrigatórios em produção e limite de tentativas no login. Cada decisão tem contexto, alternativas e consequências registrados.",
        demoLabel: "Ver demonstração",
        decisionsLabel: "Ver decisões de arquitetura",
        decisionsAriaLabel: "Registros de decisões de arquitetura (ADRs) no GitHub, link externo abre em nova aba",
        demoAriaLabel: "Demonstração do SaaS de benefícios, link externo abre em nova aba",
        githubLabel: "Ver no GitHub",
        githubAriaLabel: "Repositório saas-benefits-platform no GitHub, link externo abre em nova aba",
        gifAlt: "Animação do fluxo: envio de CSV, importação concluída, falha com o motivo e monitoramento",
      },
    },
    stack: {
      title: "Stack por área",
      architecture: {
        title: "Backend, filas e nuvem",
        items: ["AWS SQS (consumidores idempotentes, retry e DLQ)", "BullMQ", "Socket.io para tempo real", "AWS Cognito, S3 e LocalStack", "PostgreSQL, Prisma e Redis"],
      },
      backend: {
        title: "Backend e APIs",
        items: ["Node.js", "TypeScript", "NestJS", "Express", "Swagger/OpenAPI", "Microsserviços", "JWT", "Zod"],
      },
      cloud: {
        title: "Monitoramento e observabilidade",
        items: ["OpenTelemetry", "Jaeger", "Groundcover APM", "New Relic", "Google Analytics 4", "Firebase Crashlytics"],
      },
      delivery: {
        title: "Testes e entrega",
        items: ["Jest", "Vitest", "GitHub Actions", "GitLab CI", "Bitbucket Pipelines", "Fastlane", "Docker"],
      },
      ai: {
        title: "IA",
        items: ["Claude Code", "Cursor", "Servidores MCP próprios", "RAG local com Ollama", "Qdrant", "Dify", "Embeddings"],
      },
      mobile: {
        title: "Mobile e front-end",
        items: ["Flutter", "Dart", "Kotlin (Android)", "Shorebird OTA", "React", "React Native", "Chakra UI", "Axios"],
      },
      observability: {
        title: "Dados e BI",
        items: ["BigQuery", "Looker Studio"],
      },
      enterprise: {
        title: "Sistemas legados",
        items: ["SQL Server (T-SQL)", "Oracle (PL/SQL)", "ERP", "WMS"],
      },
    },
    experience: {
      title: "Experiência",
      current: "Atual",
      fiibo: {
        role: "Desenvolvedor Full Stack Sênior | Flutter e Node.js",
        company: "Fiibo · Tempo integral · Fortaleza, CE · Híbrido",
        period: "mar/2022 – presente",
        badge: "",
        description: "",
        bullets: [
          "Desenvolvedor principal do app Flutter da plataforma (80 mil+ usuários) desde 2023, com 10+ flavors whitelabel em uma única base de código",
          "APIs em Node.js/TypeScript com Prisma e PostgreSQL, integrações com Amazon Cognito, HubSpot e AWS SQS, e portais em React",
          "Consumidores SQS idempotentes, com retry e DLQ, para processar lotes de faturas na integração com o ERP",
          "Monitoramento de APIs com OpenTelemetry e Jaeger, separando falhas da Fiibo das falhas do cliente; ocorrências no backend identificadas com Groundcover e New Relic",
          "RAG local com Ollama, Qdrant e reranking para sustentação do app; servidores MCP próprios e agentes com Claude Code",
          "Pipelines de build e release com Bitbucket Pipelines, Fastlane e Shorebird",
          "Backend em camadas (entrada, caso de uso e repositório), com decisões estruturais registradas em ADRs",
          "APIs em NestJS e Express, com autenticação e permissões por JWT e validação com Zod",
          "Cache em Redis, filas com BullMQ e comunicação em tempo real com Socket.io",
          "Armazenamento de documentos em AWS S3",
          "Testes unitários e de integração (Jest) no backend e no app Flutter, com mais de 1.100 casos",
          "Portal administrativo em React com Chakra UI",
        ],
      },
      avenida: {
        role: "Desenvolvedor Flutter",
        company: "Grupo Avenida (Lojas Avenida e Giovanna Calçados) · Remoto",
        period: "nov/2022 – nov/2023",
        description: "",
        bullets: [
          "Desenvolvi o aplicativo da empresa do zero em Flutter/Dart e entreguei a primeira versão no prazo",
          "Criei um sistema de ponto de venda (PDV) em Flutter/Dart para as lojas físicas",
          "Atuei no design e na implementação de UX/UI do aplicativo",
          "Integrei o PDV a microsserviços em Spring para gestão de contas, notas fiscais e transações financeiras",
          "Desenvolvi integrações com bibliotecas de terceiros e motores fiscais em C, com paralelismo para ganho de desempenho",
        ],
      },
      wms: {
        role: "Desenvolvedor de apps",
        company: "WMS Expert · Tempo integral · Fortaleza, CE",
        period: "jan/2020 – mar/2022",
        description:
          "Stack: Flutter, React Native, Firebase, geolocalização, SQLite, SQL Server/Oracle, Node.js (endpoints para dashboards), React (single pages para dashboards), Figma, Git/GitFlow, metodologias ágeis.",
        bullets: [],
      },
      wmsCoord: {
        role: "Coordenador de implantação",
        company: "WMS Expert · Tempo integral · Fortaleza e região",
        period: "jul/2018 – jan/2020",
        description: "",
        bullets: [
          "Acompanhamento de projetos de implantação e da equipe de implantação",
          "Levantamento de processos de negócio e de requisitos de software",
          "Condução de kick-offs, entregas e homologações de projetos",
          "Testes unitários e treinamento de usuários",
        ],
      },
      wmsConsult: {
        role: "Consultor de Implantação WMS",
        company: "WMS Expert · Tempo integral · Fortaleza",
        period: "jul/2016 – jul/2018",
        description: "",
        bullets: [
          "Levantamento de processos de negócio e de requisitos de software",
          "Testes unitários e treinamento de usuários",
          "Condução de kick-offs, entregas e homologações de projetos",
        ],
      },
      lux: {
        role: "Analista de Implantação ERP",
        company: "LUX Sistemas · Fortaleza e região",
        period: "ago/2013 – jan/2016",
        description: "",
        bullets: [
          "Atendimento ao cliente, levantamento de requisitos e configuração de processos no ERP",
          "Conhecimento de processos de vendas, produção, montagem de carga, estoque e expedição na indústria e no comércio",
          "Administração de SGBD (SQL Server: backup, restore, novas instâncias), T-SQL e lógica de programação",
        ],
      },
      shalom: {
        role: "Analista de Suporte ERP",
        company: "Comunidade Católica Shalom · Aquiraz, CE",
        period: "abr/2009 – ago/2013",
        description: "",
        bullets: [
          "Suporte ao sistema ERP Lux Prime no dia a dia",
          "Manutenção de banco de dados SQL Server (T-SQL)",
          "Implantação de novas rotinas no ERP",
        ],
      },
    },
    education: {
      title: "Formação",
      inProgress: "Em andamento",
      completed: "Concluída",
      si: {
        degree: "Bacharelado em Sistemas de Informação",
        institution: "Estácio",
      },
      adm: {
        degree: "Bacharelado em Administração Pública",
        institution: "UFC — Universidade Federal do Ceará",
      },
      cloud: {
        degree: "Especialização em Projetos de Cloud Computing (390h)",
        institution: "Centro Universitário União das Américas / Descomplica",
      },
      spec: {
        degree: "Pós-graduação em Engenharia de Software",
        institution: "Centro Universitário União das Américas / Descomplica",
      },
      ai: {
        degree: "Formação em Inteligência Artificial Generativa (96h)",
        institution: "Geração Tech",
      },
      footnote: "",
    },
    contact: {
      title: "Fala comigo",
      subtitle: "Me manda um e-mail. Respondo em português, sem texto de vendas.",
      form: {
        name: "Nome",
        email: "E-mail",
        message: "Mensagem",
        submit: "Enviar",
        sending: "Enviando...",
        success: "Mensagem enviada!",
      },
      info: {
        email: "alexmaciel.mail@gmail.com",
      },
    },
    footer: {
      built: "Construído com",
      and: "e",
    },
  },
  en: {
    nav: {
      projects: "Impact",
      experience: "Experience",
      stack: "Stack",
      education: "Education",
      contact: "Contact",
      extras: "Extras",
    },
    hero: {
      availability:
        "Open to freelance and remote full-time — I prefer real problems over polished pitches.",
      title: "A full stack dev who came from the factory floor",
      highlight: "Fullstack · Applied AI",
      stackLine: "Node.js · NestJS · RAG · Agents",
      subtitle:
        "I build APIs and services in Node.js and TypeScript, with layered architecture, queues, tests and observability. For over 4 years I've also kept a Flutter app in production, with 80,000+ users and 10+ brands.",
      cta: "See what I'm building",
    },
    voice: {
      title: "What I think about development in 2026",
      body: [
        "I prefer side projects that reach production, and I measure what happens after deploy.",
        "I'm a full stack developer with 17 years in IT, from mapping business rules during ERP and WMS rollouts to software engineering. I design systems that must keep working after go-live: APIs with documented contracts (Swagger/OpenAPI), queues with retry and DLQ, and architecture decisions recorded as ADRs.",
        "At Fiibo, I own a Flutter app with 10+ brands in a single codebase. A fix in the eleventh brand must not break the other ten. That's why layered testing (over 1,100 cases) and observability (OpenTelemetry, Crashlytics, GA4) are part of delivery, not a step afterward.",
        "Flutter makes sense for serious products, but the criterion is behavior in production, not a green build. The same goes for the API behind the app: production metrics matter more than the layer shown in the pitch.",
      ],
    },
    projects: {
      title: "What I'm building",
      stats: [
        { value: "80k+", label: "active beneficiaries" },
        { value: "10+", label: "brands on one codebase" },
        { value: "71%", label: "28-day retention" },
        { value: "13:24", label: "avg. session time" },
        { value: "1.100+", label: "automated tests in the app" },
        { value: "17", label: "years in IT, from ERP to code" },
      ],
      whitelabel: {
        title: "One app, ten brands",
        description:
          "At Fiibo, the same Flutter codebase runs as Fiibo, FIEC, XP, Doctorclin, and others. The hard part isn't a pretty screen — it's shipping a new brand without breaking the rest. Shorebird helps when the store queue is too slow.",
        storeLinksLabel: "View on Play Store",
        fiiboLabel: "Fiibo",
        fiecLabel: "RH Benefícios FIEC",
        fiiboAriaLabel:
          "Fiibo app on Google Play Store, external link opens in a new tab",
        fiecAriaLabel:
          "RH Benefícios FIEC app on Google Play Store, external link opens in a new tab",
      },
      metrics: {
        title: "Production numbers",
        subtitle: "Real data from a live app. I didn't make this up for a slide deck.",
        lives: "active beneficiaries",
        flavors: "brands on one codebase",
        retention: "28-day retention",
        engagement: "avg. session time",
        tests: "automated tests in the app",
        years: "years in IT, from ERP to code",
        pipeline: "GA4 + Firebase Crashlytics + groundcover APM",
      },
      business: {
        title: "From ERP to full stack",
        description:
          "I worked with SQL Server and Oracle mapping factory processes before writing Flutter. When someone talks business rules in a meeting, I've usually seen them running in an ERP — I don't have to pretend I get it.",
        operationalNote:
          "Before that, I rolled out WMS in logistics operations, from setup to go-live. I learned schedules and training matter as much as code.",
      },
      ownProducts: {
        title: "My own products",
        subtitle: "",
        badge: "In progress",
        phonemidia: {
          name: "PhoneMidiaEasy",
          description:
            "A client needed offline Bluetooth media on their car's Android head unit. It started as a real request, not a startup idea.",
        },
      },
      dynamicAppIcon: {
        title: "dynamic_app_icon",
        badge: "Open Source",
        description:
          "We needed to swap the app icon without a Play Store update for every branding campaign. This package does that on Android and iOS.",
        deepDiveLabel: "Under the hood:",
        android: "Android: activity-alias & PackageManager",
        ios: "iOS: alternateIcons",
        bridge: "Flutter Method Channels (Kotlin/Swift)",
        githubLabel: "View on GitHub",
        githubAriaLabel:
          "dynamic_app_icon repository on GitHub, external link opens in a new tab",
      },
      ai: {
        title: "AI at work, not in the pitch",
        description:
          "At Fiibo, AI became an engineering tool: it helps support the app in production and answers business questions. Not a demo that only works on a slide.",
        platform:
          "I built an agent platform on Claude Code that supports the engineering and support of a production app: it investigates incidents, answers business questions and automates repetitive tasks.",
        rag: {
          title: "Local RAG for app support",
          text: "Ollama with nomic-embed-text embeddings, Qdrant, reranking and Dify, built to run support actions on the app.",
        },
        agents: {
          title: "Agents with Claude Code",
          text: "9 agents, 42 skills and hooks orchestrated in Claude Code and Cursor, plus my own MCP servers.",
        },
        analytics: {
          title: "Conversational analytics",
          text: "Product and business teams ask in plain language and the answer comes from GA4 and BigQuery.",
        },
        studying: "Currently studying: generative AI agents",
      },
      agentsOffice: {
        title: "escritorio-pessoal",
        badge: "Personal project",
        description:
          "Six scheduled AI agents (five active) track personal finances: daily, invoice reader, weekly, forecast, strategy and reminders. Each agent owns one field of the shared store and only writes if the version it read is still current.",
        architecture:
          "Agents coordinated through a shared store: each one writes only to its own field, and only if the version it read is still current. Strict TypeScript with 24 Vitest tests and CI with gitleaks.",
        rulesLabel: "Forbidden by rule:",
        rules: "paying, transferring, taking credit, deleting or replying to email.",
        deepDiveLabel: "Under the hood:",
        openFinance: "Read-only Open Finance",
        models: "Model picked by the cost of error",
        tests: "Strict TypeScript + 24 Vitest tests",
        ci: "GitHub Actions + gitleaks",
        dataNote: "The repository uses fictional data.",
        githubLabel: "View on GitHub",
        githubAriaLabel:
          "escritorio-pessoal repository on GitHub, external link opens in a new tab",
      },
      scoreboard: {
        title: "scoreboard",
        badge: "Open Source",
        description:
          "Volleyball scoreboard for your phone — tap to score, swipe down to undo. Lightweight PWA, no build step, works offline on the court.",
        deepDiveLabel: "Under the hood:",
        pwa: "Installable PWA",
        offline: "Service worker + offline",
        stack: "Vanilla HTML, CSS & JS",
        githubLabel: "View on GitHub",
        githubAriaLabel:
          "scoreboard repository on GitHub, external link opens in a new tab",
        liveLabel: "View live",
        liveAriaLabel:
          "Volleyball Scoreboard live on Netlify, external link opens in a new tab",
      },
      saasBenefits: {
        title: "Multi-tenant benefits SaaS",
        badge: "Personal project",
        description:
          "How to split responsibilities in a multi-tenant SaaS so one company never affects another, and how each architecture decision was made with explicit alternatives and trade-offs.",
        result:
          "Managed queue with a DLQ instead of Kafka, for operational cost. One database per service, so schemas stay decoupled. Tenant taken from the token, never from the client. Mandatory secrets in production and login attempt limits. Every decision has its context, alternatives and consequences recorded.",
        demoLabel: "View demo",
        decisionsLabel: "View architecture decisions",
        decisionsAriaLabel: "Architecture decision records (ADRs) on GitHub, external link opens in a new tab",
        demoAriaLabel: "Benefits SaaS demo, external link opens in a new tab",
        githubLabel: "View on GitHub",
        githubAriaLabel: "saas-benefits-platform repository on GitHub, external link opens in a new tab",
        gifAlt: "Flow animation: CSV upload, completed import, failure with reason and monitoring",
      },
    },
    stack: {
      title: "Stack by area",
      architecture: {
        title: "Backend, queues and cloud",
        items: ["AWS SQS (idempotent consumers, retry and DLQ)", "BullMQ", "Socket.io for real time", "AWS Cognito, S3 and LocalStack", "PostgreSQL, Prisma and Redis"],
      },
      backend: {
        title: "Backend & APIs",
        items: ["Node.js", "TypeScript", "NestJS", "Express", "Swagger/OpenAPI", "Microservices", "JWT", "Zod"],
      },
      cloud: {
        title: "Monitoring & observability",
        items: ["OpenTelemetry", "Jaeger", "Groundcover APM", "New Relic", "Google Analytics 4", "Firebase Crashlytics"],
      },
      delivery: {
        title: "Testing & delivery",
        items: ["Jest", "Vitest", "GitHub Actions", "GitLab CI", "Bitbucket Pipelines", "Fastlane", "Docker"],
      },
      ai: {
        title: "AI",
        items: ["Claude Code", "Cursor", "Own MCP servers", "Local RAG with Ollama", "Qdrant", "Dify", "Embeddings"],
      },
      mobile: {
        title: "Mobile & front-end",
        items: ["Flutter", "Dart", "Kotlin (Android)", "Shorebird OTA", "React", "React Native", "Chakra UI", "Axios"],
      },
      observability: {
        title: "Product data & BI",
        items: ["BigQuery", "Looker Studio"],
      },
      enterprise: {
        title: "Legacy systems",
        items: ["SQL Server (T-SQL)", "Oracle (PL/SQL)", "ERP", "WMS"],
      },
    },
    experience: {
      title: "Experience",
      current: "Current",
      fiibo: {
        role: "Senior Full Stack Developer | Flutter & Node.js",
        company: "Fiibo · Full-time · Fortaleza, CE · Hybrid",
        period: "Mar 2022 – present",
        badge: "",
        description: "",
        bullets: [
          "Lead developer of the Flutter app (80,000+ users) since 2023, with 10+ whitelabel flavors on a single codebase",
          "APIs in Node.js/TypeScript with Prisma and PostgreSQL, integrations with Amazon Cognito, HubSpot and AWS SQS, and React portals",
          "Idempotent SQS consumers with retry and DLQ, processing invoice batches for the ERP integration",
          "API monitoring with OpenTelemetry and Jaeger, separating Fiibo failures from client failures; backend incidents identified with Groundcover and New Relic",
          "Local RAG with Ollama, Qdrant and reranking for app support; own MCP servers and agents with Claude Code",
          "Build and release pipelines with Bitbucket Pipelines, Fastlane and Shorebird",
          "Layered backend (entry, use case and repository), with structural decisions recorded as ADRs",
          "APIs in NestJS and Express, with JWT authentication and permissions and Zod validation",
          "Redis caching, BullMQ queues and real-time communication with Socket.io",
          "Document storage on AWS S3",
          "Unit and integration tests (Jest) in the backend and the Flutter app, with 1,100+ cases",
          "Admin portal in React with Chakra UI",
        ],
      },
      avenida: {
        role: "Flutter Developer",
        company: "Grupo Avenida (Lojas Avenida and Giovanna Calçados) · Remote",
        period: "Nov 2022 – Nov 2023",
        description: "",
        bullets: [
          "Built the company's app from scratch in Flutter/Dart and delivered the first version on time",
          "Created a point-of-sale (POS) system in Flutter/Dart for the physical stores",
          "Worked on UX/UI design and implementation of the app",
          "Integrated the POS with Spring microservices for account management, invoices and financial transactions",
          "Built integrations with third-party libraries and tax engines in C, with parallelism for performance gains",
        ],
      },
      wms: {
        role: "App Developer",
        company: "WMS Expert · Full-time · Fortaleza, CE",
        period: "Jan 2020 – Mar 2022",
        description:
          "Stack: Flutter, React Native, Firebase, geolocation, SQLite, SQL Server/Oracle, Node.js (dashboard endpoints), React (single-page dashboards), Figma, Git/GitFlow, agile methodologies.",
        bullets: [],
      },
      wmsCoord: {
        role: "Implementation Coordinator",
        company: "WMS Expert · Full-time · Fortaleza and region",
        period: "Jul 2018 – Jan 2020",
        description: "",
        bullets: [
          "Led implementation projects and the implementation team",
          "Business process and software requirements gathering",
          "Ran kick-offs, deliveries and project acceptance (homologation)",
          "Unit testing and user training",
        ],
      },
      wmsConsult: {
        role: "WMS Implementation Consultant",
        company: "WMS Expert · Full-time · Fortaleza",
        period: "Jul 2016 – Jul 2018",
        description: "",
        bullets: [
          "Business process and software requirements gathering",
          "Unit testing and user training",
          "Ran kick-offs, deliveries and project acceptance (homologation)",
        ],
      },
      lux: {
        role: "ERP Implementation Analyst",
        company: "LUX Sistemas · Fortaleza and region",
        period: "Aug 2013 – Jan 2016",
        description: "",
        bullets: [
          "Client support, requirements gathering and ERP process configuration",
          "Know-how in sales, production, load assembly, inventory and shipping in industry and retail",
          "SQL Server administration (backup, restore, new instances), T-SQL and programming logic",
        ],
      },
      shalom: {
        role: "ERP Support Analyst",
        company: "Comunidade Católica Shalom · Aquiraz, CE",
        period: "Apr 2009 – Aug 2013",
        description: "",
        bullets: [
          "Day-to-day support for the Lux Prime ERP",
          "SQL Server (T-SQL) database maintenance",
          "Rolling out new routines in the ERP",
        ],
      },
    },
    education: {
      title: "Education",
      inProgress: "In progress",
      completed: "Completed",
      si: {
        degree: "Bachelor in Information Systems",
        institution: "Estácio",
      },
      adm: {
        degree: "Bachelor in Public Administration",
        institution: "UFC — Federal University of Ceará",
      },
      cloud: {
        degree: "Specialization in Cloud Computing Projects (390h)",
        institution: "Centro Universitário União das Américas / Descomplica",
      },
      spec: {
        degree: "Postgraduate degree in Software Engineering",
        institution: "Centro Universitário União das Américas / Descomplica",
      },
      ai: {
        degree: "Generative AI Program (96h)",
        institution: "Geração Tech",
      },
      footnote: "",
    },
    contact: {
      title: "Get in touch",
      subtitle: "Send me an email. I'll reply in plain language, no sales copy.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        submit: "Send",
        sending: "Sending...",
        success: "Message sent!",
      },
      info: {
        email: "alexmaciel.mail@gmail.com",
      },
    },
    footer: {
      built: "Built with",
      and: "and",
    },
  },
};

type TranslationSchema = (typeof translations)["pt"];

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationSchema;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt");

  const value: I18nContextType = {
    locale,
    setLocale,
    t: translations[locale],
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
