import { type Dictionary, t } from "intlayer"

const projectsContent = {
    key: "projects",
    content: {
        title: t({
            en: "Meet my projects!",
            "pt-BR": "Conheça os meus projetos!",
        }),
        swiper: {
            swipe: t({
                en: "Swipe it and see more images of the project.",
                "pt-BR": "Arraste para o lado e veja outras imagens do projeto.",
            }),
            click: t({
                en: "Click to open the image.",
                "pt-BR": "Clique para ampliá-las.",
            }),
            project_link: t({
                en: "Project Link",
                "pt-BR": "Link do projeto",
            }),
            ref: t({
                en: "References:",
                "pt-BR": "Referências:",
            }),
        },
        projects: {
            common_fields: {
                project_description: t({
                    en: "Project Description:",
                    "pt-BR": "Descrição do projeto:",
                }),
                tools_used: t({
                    en: "Tools used:",
                    "pt-BR": "Ferramentas utilizadas:",
                }),
                old_dashboard: t({
                    en: "Old Dashboard",
                    "pt-BR": "Dashboard Antigo",
                })
            },

            // PROJECTS
            jamille_subs: {
                title: t({
                    en: "Jamille Subs",
                    "pt-BR": "Jamille Subs",
                }),
                image_alt: t({
                    en: "Sequence of pictures of my Jamille Subs project",
                    "pt-BR": "Sequência de fotos do meu projeto Jamille Subs",
                }),
                description: {
                    summary: t({
                        en: "Web solution for transcription and synchronization of subtitles.",
                        "pt-BR": "Solução web para transcrição e sincronização de legendas.",
                    }),
                    project_details: t({
                        en: "Authentication;\n\n Home page with video upload;\n\n Transcription screen: pause/unpause video, increase/decrease speed, boost up 400% of the audio, download in .txt or .srt format;\n\n Synchronization screen: synchronize subtitles, fast subtitle management, waveform, spell check for grammar errors (Portuguese or English), download subtitles in .srt format.",
                        "pt-BR": "Sistema de autenticação;\n\n Tela inicial com upload de vídeo;\n\n Tela de transcrição: pausar/despausar vídeo, aumentar/diminuir a velocidade, aumentar o som até 400%, marcações de tags, download em formato .txt ou .srt;\n\n Tela de sincronia: sincronizar legendas, edição rápida da legenda, ondas sonoras, spell check para erros (português ou inglês), download das legendas em formato .srt.",
                    }),
                    techs_used: t({
                        en: "Next.js, React, TypeScript, TailwindCss, Node.js, Express, Postgresql, Prisma, Docker",
                        "pt-BR": "Next.js, React, TypeScript, TailwindCss, Node.js, Express, Postgresql, Prisma, Docker",
                    }),
                }
            },
            dashboard_mts: {
                title: t({
                    en: "Dashboard - mTs Sensors",
                    "pt-BR": "Dashboard - mTs Sensores",
                }),
                image_alt: t({
                    en: "Sequence of pictures of Sensors' Dashboard",
                    "pt-BR": "Sequência de fotos do Dashboard dos Sensores",
                }),
                description: {
                    summary: t({
                        en: "Web solution for visualization of dynamic charts of mTs sensors.",
                        "pt-BR": "Sistema para visualização de gráficos dinâmicos dos sensores mTs."
                    }),
                    project_details: t({
                        en: "Development of a web frontend, using Firebase as a BAAS\n\nRefactoring of the sensors' management site, using React-Router/Vite\n\nImplementation of authentication and customer/product registration screens.",
                        "pt-BR": "Desenvolvimento web frontend, utilizando Firebase como BAAS\n\nReformulação do site de gerenciamento de sensores, utilizando React-Router/Vite\n\nImplementação de telas de autenticação e cadastro de clientes/produtos.",
                    }),
                    techs_used: t({
                        en: "React-Router/Vite, React with TypeScript, ShadcnUI and Firebase as a BAAS",
                        "pt-BR": "React-Router/Vite, React com TypeScript, ShadcnUI e Firebase como BAAS",
                    }),
                }
            },
            admeser: {
                title: t({
                    en: "Admeser",
                    "pt-BR": "Admeser",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Admeser website",
                    "pt-BR": "Sequência de fotos do site da Admeser",
                }),
                description: {
                    summary: t({
                        en: "Static Next.js website for a packaging and materials testing laboratory, with programmatic SEO and pages by city and service.",
                        "pt-BR": "Site estático em Next.js para laboratório de ensaios de embalagens e materiais, com SEO programático e páginas por cidade e serviço.",
                    }),
                    project_details: t({
                        en: "Static Next.js website with service, solution, training and blog pages\n\nProgrammatic SEO generating city and state pages for each testing service\n\nIntegration with Google Search Console, Google Analytics 4 and Google Tag Manager\n\nPer-state build pipeline and deployment on Hostinger servers\n\nJSON-LD structured data and indexed sitemaps",
                        "pt-BR": "Site estático em Next.js com páginas de ensaios, soluções, treinamentos e blog\n\nSEO programático com geração de páginas por cidade e estado para cada ensaio\n\nIntegração com Google Search Console, Google Analytics 4 e Google Tag Manager\n\nPipeline de build por estado e publicação em servidor Hostinger\n\nDados estruturados JSON-LD e sitemaps indexados",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Tailwind CSS, Zod, Hostinger, GSC, GA4, GTM",
                        "pt-BR": "Next.js, TypeScript, Tailwind CSS, Zod, Hostinger, GSC, GA4, GTM",
                    }),
                }
            },
            coconut_tree: {
                title: t({
                    en: "Coconut Tree",
                    "pt-BR": "Coconut Tree",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Coconut Tree e-commerce",
                    "pt-BR": "Sequência de fotos do e-commerce Coconut Tree",
                }),
                description: {
                    summary: t({
                        en: "Women's beachwear e-commerce on Shopify, with catalog, wishlist and a custom bikini builder.",
                        "pt-BR": "E-commerce de moda praia feminina em Shopify, com catálogo, lista de desejos e montagem personalizada de biquíni.",
                    }),
                    project_details: t({
                        en: "Shopify store with a custom Liquid theme\n\nProduct, category, store and custom bikini builder templates\n\nCustomer account, order history, cart drawer and wishlist\n\nTechnical SEO with definitive URLs, schema markup and category content\n\nIntegrations with GA4, Google Tag Manager, Meta Pixel, TikTok Pixel and Google Search Console",
                        "pt-BR": "Loja virtual em Shopify com tema personalizado em Liquid\n\nTemplates de produto, categoria, loja e montagem personalizada de biquíni\n\nConta do cliente, histórico de pedidos, carrinho lateral e lista de desejos\n\nSEO técnico com URLs definitivas, schema markup e conteúdo de categoria\n\nIntegrações com GA4, Google Tag Manager, Meta Pixel, TikTok Pixel e Google Search Console",
                    }),
                    techs_used: t({
                        en: "Shopify, Liquid, HTML, CSS, JavaScript, GA4, GTM, Meta Pixel, TikTok Pixel, GSC",
                        "pt-BR": "Shopify, Liquid, HTML, CSS, JavaScript, GA4, GTM, Meta Pixel, TikTok Pixel, GSC",
                    }),
                }
            },
            live_in_studios: {
                title: t({
                    en: "Live In Studios",
                    "pt-BR": "Live In Studios",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Live In Studios website",
                    "pt-BR": "Sequência de fotos do site da Live In Studios",
                }),
                description: {
                    summary: t({
                        en: "Static Next.js website for short-term rental studios in Campinas, with local SEO and lead generation.",
                        "pt-BR": "Site institucional estático em Next.js para studios de temporada em Campinas, com SEO local e geração de leads.",
                    }),
                    project_details: t({
                        en: "Individual pages for each of the 4 studios with SEO-friendly routes\n\nJSON-LD structured data for Accommodation and FAQPage\n\nRoute calculator through an external Google Maps deep-link, with no SDK overhead\n\nIntegration with Google Analytics 4 and Google Tag Manager\n\nHosting on Hostinger servers",
                        "pt-BR": "Páginas individuais para cada um dos 4 studios com rotas otimizadas para SEO\n\nDados estruturados JSON-LD de Accommodation e FAQPage\n\nCalculadora de rota via deep-link externo para o Google Maps, sem overhead de SDK\n\nIntegração com Google Analytics 4 e Google Tag Manager\n\nHospedagem em servidor Hostinger",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Tailwind CSS, Hostinger, GSC, GA4, GTM",
                        "pt-BR": "Next.js, TypeScript, Tailwind CSS, Hostinger, GSC, GA4, GTM",
                    }),
                }
            },
            oftalmocenter: {
                title: t({
                    en: "Oftalmocenter",
                    "pt-BR": "Oftalmocenter",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Oftalmocenter website",
                    "pt-BR": "Sequência de fotos do site da Oftalmocenter",
                }),
                description: {
                    summary: t({
                        en: "WordPress to static Next.js migration for an ophthalmology clinic, preserving URLs and focused on local SEO.",
                        "pt-BR": "Migração de site WordPress para Next.js estático para clínica oftalmológica, preservando URLs e com foco em SEO local.",
                    }),
                    project_details: t({
                        en: "Complete migration from WordPress to static Next.js (output export)\n\nPreservation of the legacy URL structure with 301 redirects to keep organic rankings\n\nSurgery, exam, insurance, disease and blog pages structured as typed content\n\nClient-side site search with Pagefind and JSON-LD structured data\n\nAutomated deploy via GitHub Actions and rsync to Hostinger, with GA4, GTM and GSC",
                        "pt-BR": "Migração completa de WordPress para Next.js estático (output export)\n\nPreservação da estrutura de URLs legada com redirects 301 para manter o ranking orgânico\n\nPáginas de cirurgias, exames, convênios, doenças e blog estruturadas em conteúdo tipado\n\nBusca no site com Pagefind e dados estruturados JSON-LD\n\nDeploy automatizado via GitHub Actions e rsync na Hostinger, com GA4, GTM e GSC",
                    }),
                    techs_used: t({
                        en: "Next.js, React, TypeScript, Tailwind CSS, Pagefind, MySQL, GitHub Actions, Hostinger, GSC, GA4, GTM",
                        "pt-BR": "Next.js, React, TypeScript, Tailwind CSS, Pagefind, MySQL, GitHub Actions, Hostinger, GSC, GA4, GTM",
                    }),
                }
            },
            optica_imperial: {
                title: t({
                    en: "Óptica Imperial",
                    "pt-BR": "Óptica Imperial",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Óptica Imperial website",
                    "pt-BR": "Sequência de fotos do site da Óptica Imperial",
                }),
                description: {
                    summary: t({
                        en: "Static Next.js institutional website for an optical store in Campinas, with service pages, blog and local SEO.",
                        "pt-BR": "Site institucional estático em Next.js para ótica em Campinas, com páginas de serviços, blog e SEO local.",
                    }),
                    project_details: t({
                        en: "Static Next.js website with service, about, contact and blog pages\n\nLocal SEO with optimized metadata, JSON-LD and automatic sitemap\n\nIntegration with Google Analytics 4, Google Tag Manager and Google Search Console\n\nWhatsApp and direct contact CTAs for lead generation\n\nHosting on Hostinger servers",
                        "pt-BR": "Site estático em Next.js com páginas de serviços, sobre, contato e blog\n\nSEO local com metadata otimizada, JSON-LD e sitemap automático\n\nIntegração com Google Analytics 4, Google Tag Manager e Google Search Console\n\nCTAs de WhatsApp e contato direto para geração de leads\n\nHospedagem em servidor Hostinger",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Tailwind CSS, MySQL, Hostinger, GSC, GA4, GTM",
                        "pt-BR": "Next.js, TypeScript, Tailwind CSS, MySQL, Hostinger, GSC, GA4, GTM",
                    }),
                }
            },
            silvana_santos: {
                title: t({
                    en: "Silvana Santos Massoterapia",
                    "pt-BR": "Silvana Santos Massoterapia",
                }),
                image_alt: t({
                    en: "Sequence of pictures of the Silvana Santos Massoterapia website",
                    "pt-BR": "Sequência de fotos do site da Silvana Santos Massoterapia",
                }),
                description: {
                    summary: t({
                        en: "Static Next.js website for a massage therapist in Vinhedo, with local SEO, WhatsApp booking and high performance.",
                        "pt-BR": "Site estático em Next.js para massoterapeuta em Vinhedo, com SEO local, agendamento por WhatsApp e alta performance.",
                    }),
                    project_details: t({
                        en: "Service landing pages focused on local SEO for Vinhedo and the region\n\nDirect WhatsApp booking and forms validated with Zod\n\nJSON-LD structured data and metadata optimized for search engines\n\nIntegration with Google Tag Manager and Google Search Console\n\nHosting on Hostinger servers",
                        "pt-BR": "Landing pages de serviços com foco em SEO local para Vinhedo e região\n\nAgendamento direto via WhatsApp e formulários validados com Zod\n\nDados estruturados JSON-LD e metadata otimizada para buscadores\n\nIntegração com Google Tag Manager e Google Search Console\n\nHospedagem em servidor Hostinger",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Tailwind CSS, Zod, Hostinger, GSC, GA4, GTM",
                        "pt-BR": "Next.js, TypeScript, Tailwind CSS, Zod, Hostinger, GSC, GA4, GTM",
                    }),
                }
            },
            internal_documentation: {
                title: t({
                    en: "Internal Agency Documentation Dashboard",
                    "pt-BR": "Dashboard para Documentação Interna da Agência",
                }),
                image_alt: t({
                    en: "Picture representing the internal documentation tool",
                    "pt-BR": "Imagem representando a ferramenta de documentação interna",
                }),
                description: {
                    summary: t({
                        en: "Internal tool to record processes, procedures and checklists in Markdown, with passwordless OTP authentication.",
                        "pt-BR": "Ferramenta interna para registrar processos, procedimentos e checklists em Markdown, com autenticação sem senha por código OTP.",
                    }),
                    project_details: t({
                        en: "Documentation of internal processes with a Markdown editor and .md import\n\nChecklists with per-item progress to track each step of a process\n\nPasswordless authentication with a 6-digit OTP code sent via Resend\n\nPostgreSQL database on Supabase with Prisma ORM\n\nRole-based access control (ADMIN and MEMBER) and deployment on Vercel",
                        "pt-BR": "Documentação de processos internos com editor Markdown e importação de arquivos .md\n\nChecklists com progresso por item para acompanhar cada etapa do processo\n\nAutenticação sem senha com código OTP de 6 dígitos enviado via Resend\n\nBanco de dados PostgreSQL no Supabase com Prisma ORM\n\nControle de acesso por papéis (ADMIN e MEMBER) e deploy na Vercel",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Prisma, Supabase (PostgreSQL), Resend, Tailwind CSS, Vercel",
                        "pt-BR": "Next.js, TypeScript, Prisma, Supabase (PostgreSQL), Resend, Tailwind CSS, Vercel",
                    }),
                }
            },
            google_processes_automation: {
                title: t({
                    en: "Google Processes Automation",
                    "pt-BR": "Automação de Processos Google",
                }),
                image_alt: t({
                    en: "Picture representing the automation infrastructure",
                    "pt-BR": "Imagem representando a infraestrutura de automação",
                }),
                description: {
                    summary: t({
                        en: "Automation infrastructure with n8n, Evolution API and MCPs to integrate Google Search Console, GA4, GBP and Meta.",
                        "pt-BR": "Infraestrutura de automação com n8n, Evolution API e MCPs para integrar Google Search Console, GA4, GBP e Meta.",
                    }),
                    project_details: t({
                        en: "Workflow orchestration with n8n on Docker Compose on a Hostinger VPS\n\nCustom MCPs for Search Console, GA4, Google Business Profile, Meta API and Google Ads\n\nEvolution API integration for WhatsApp automation\n\nMCP authentication with an OAuth gateway and Cloudflare Zero Trust\n\nInfrastructure with Nginx Proxy Manager, Uptime Kuma and automated backups",
                        "pt-BR": "Orquestração de workflows com n8n em Docker Compose em VPS Hostinger\n\nMCPs personalizados para Search Console, GA4, Google Business Profile, Meta API e Google Ads\n\nIntegração com Evolution API para automação de WhatsApp\n\nAutenticação dos MCPs com gateway OAuth e Cloudflare Zero Trust\n\nInfraestrutura com Nginx Proxy Manager, Uptime Kuma e backups automatizados",
                    }),
                    techs_used: t({
                        en: "Docker Compose, n8n, Evolution API, Google Cloud Platform, Hostinger VPS, MCP, Nginx Proxy Manager",
                        "pt-BR": "Docker Compose, n8n, Evolution API, Google Cloud Platform, VPS Hostinger, MCP, Nginx Proxy Manager",
                    }),
                }
            },
            agency_automation_dashboard: {
                title: t({
                    en: "Agency Automation Dashboard",
                    "pt-BR": "Dashboard de Automação da Agência",
                }),
                image_alt: t({
                    en: "Picture representing the agency automation dashboard",
                    "pt-BR": "Imagem representando o dashboard de automação da agência",
                }),
                description: {
                    summary: t({
                        en: "Multi-tenant dashboard to manage client content and agency automation, with OTP authentication and automatic deploys.",
                        "pt-BR": "Dashboard multi-tenant para gestão de conteúdo e automação dos clientes da agência, com autenticação OTP e deploys automáticos.",
                    }),
                    project_details: t({
                        en: "Next.js frontend with Prisma, Zod, Server Actions and OTP authentication via Resend\n\nMulti-tenant dashboard with a master database and one MySQL database per client\n\nImage storage on Garage (S3-compatible) with processing via Sharp\n\nRedis and BullMQ queues for scheduled publishing, reminders and deploy debounce\n\nDocker Compose with MySQL, Garage, Redis and Nginx Proxy Manager on authenticated subdomains\n\nIntegrations with n8n, Kobematic (GHL), GitHub Actions and GSC/GA4",
                        "pt-BR": "Frontend em Next.js com Prisma, Zod, Server Actions e autenticação OTP via Resend\n\nDashboard multi-tenant com banco master e um banco MySQL por cliente\n\nArmazenamento de imagens no Garage (S3 compatível) com processamento via Sharp\n\nFilas com Redis e BullMQ para agendamento de publicações, lembretes e debounce de deploy\n\nDocker Compose com MySQL, Garage, Redis e proxy reverso Nginx Proxy Manager em subdomínios autenticados\n\nIntegrações com n8n, Kobematic (GHL), GitHub Actions e GSC/GA4",
                    }),
                    techs_used: t({
                        en: "Next.js, TypeScript, Prisma, MySQL, Redis, BullMQ, Garage, Docker Compose, Resend, Zod, Nginx Proxy Manager",
                        "pt-BR": "Next.js, TypeScript, Prisma, MySQL, Redis, BullMQ, Garage, Docker Compose, Resend, Zod, Nginx Proxy Manager",
                    }),
                }
            },
            // rick_and_morty: {
            //     title: t({
            //         en: "Rick And Morty • Interdimensional Game",
            //         "pt-BR": "Rick And Morty • Jogo Interdimensional",
            //     }),
            //     image_alt: t({
            //         en: "Sequence of pictures of Rick and Morty game",
            //         "pt-BR": "Sequência de fotos do jogo do Rick and Morty",
            //     }),
            //     description: {
            //         summary: t({
            //             en: "A text-based mystery adventure game inspired by Rick and Morty's interdimensional adventures.",
            //             "pt-BR": "Um jogo de aventura de texto inspirado nas aventuras interdimensionais do Rick and Morty.",
            //         }),
            //         project_details: t({
            //             en: "Terminal UI - Retro terminal styling with multiple themes (Matrix Green, Cyber Cyan, Warm Amber, etc.)\n\nAI-Powered Story - Dynamic narrative generated by AI via OpenRouter\n\nMulti-language - Play in English, Portuguese, or Spanish\n\nTyping Animation - Character-by-character typewriter effect\n\nMultiple API Keys - Automatic fallback when keys/models fail\n\nCosmic Background - Animated starfield with portal gun colors",
            //             "pt-BR": "Interface – Terminal estilo retrô com múltiplos temas (Verde Matrix, Ciano Cyber, Âmbar Quente, etc.)\n\nHistória com IA – Narrativa dinâmica gerada por IA via OpenRouter\n\nMultilíngue – Jogue em inglês, português ou espanhol\n\nAnimação de Digitação – Efeito máquina de escrever caractere por caractere\n\nMúltiplas Chaves de API – Fallback automático quando chaves/modelos falham\n\nFundo Cósmico – Campo estrelado animado com as cores da portal gun",
            //         }),
            //         techs_used: t({
            //             en: "Next.js 16, Typescript, Tailwind CSS + shadcn/ui, OpenRouter AI SDK, Vercel deployment ready.",
            //             "pt-BR": "Next.js 16, Typescript, Tailwind CSS + shadcn/ui, OpenRouter AI SDK, Vercel deployment ready.",
            //         }),
            //     }
            // },
            // adult_game: {
            //     title: t({
            //         en: "Adult Game",
            //         "pt-BR": "Jogo Adulto",
            //     }),
            //     image_alt: t({
            //         en: "Sequence of pictures of Adult Game",
            //         "pt-BR": "Sequência de fotos do Jogo Adulto",
            //     }),
            //     description: {
            //         summary: t({
            //             en: "A daily browser-based game where you receive a random salary and must decide which bills to pay.",
            //             "pt-BR": "Um jogo diário onde você recebe um salário aleatório e precisa decidir quais boletos pagar.",
            //         }),
            //         project_details: t({
            //             en: "Each day you get a random salary (from R$800 to R$25,000)\n\nA set of 5-8 bills is generated from an extensible pool (essential + discretionary)\n\nThe total of all bills always exceeds your salary — you can't pay everything\n\nChoose which bills to pay and submit your selection\n\nAfter playing, you can compare your answer with the \"correct\" one\n\nOne play per day — resets at midnight Brasília time (UTC-3)",
            //             "pt-BR": "Cada dia você recebe um salário aleatório (de R$800 a R$25.000)\n\nUm conjunto de 5 a 8 contas é gerado a partir de um conjunto expansível (essenciais + discricionárias)\n\nO total de todas as contas sempre excede seu salário — você não pode pagar tudo\n\nEscolha quais contas pagar e envie sua seleção\n\nDepois de jogar, você pode comparar sua resposta com a \"correta\"\n\nUma jogada por dia — reinicia à meia-noite no horário de Brasília (UTC-3)",
            //         }),
            //         techs_used: t({
            //             en: "React 18 + Typescript + Vite, Tailwind CSS, i18next for EN/PT-BR localization, Zustand for state management, Supabase for daily play tracking, Vitest for unit tests, Playwright for E2E tests.",
            //             "pt-BR": "React 18 + Typescript + Vite, Tailwind CSS, i18next para EN/PT-BR localization, Zustand para gerenciamento de estado, Supabase para acompanhamento diário, Vitest para testes unitários, Playwright para testes e2e.",
            //         }),
            //     }
            // },
        },
    }
} satisfies Dictionary

export default projectsContent