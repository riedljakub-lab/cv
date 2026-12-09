/*
 * Every visible string on the site lives here.
 * `en` and `cs` must have exactly the same keys (run `node tools/check-content.mjs`).
 *
 * Items with `verify: true` are facts or links that still need checking.
 * They render with an <!-- VERIFY --> comment next to them in the HTML.
 *
 * Numbers in the "At a glance" strip are stored as data and formatted per
 * language (28% in English, 28 % in Czech). Numbers inside prose and chips are
 * written out by hand. Use a non-breaking space ( ) in Czech: "28 %", "1 800".
 */
window.CONTENT = {
  en: {
    meta: {
      lang: "en",
      locale: "en-GB",
      ogLocale: "en_GB",
      title: "Jakub Riedl · Product, growth & technology",
      description:
        "Product and growth manager from Prague. Four years of building digital products, CRM and online customer journeys for Czech sports events like Jizerská 50 and Běhej lesy.",
      ogImage: "assets/og-en.png",
      cv: "cv/Jakub_Riedl_CV_EN.pdf",
      updated: "2026-12"
    },

    ui: {
      skip: "Skip to content",
      nav: {
        label: "Main",
        home: "JR, Jakub Riedl, back to top",
        about: "About",
        work: "Work",
        experience: "Experience",
        talks: "Talks",
        contact: "Contact",
        menu: "Menu",
        close: "Close"
      },
      lang: {
        label: "Language",
        en: "English",
        cs: "Czech"
      },
      sec: {
        results: "Selected results",
        work: "Selected projects",
        how: "How I work",
        about: "About me",
        toolbox: "Tools and technologies",
        talks: "Speaking and workshops",
        looking: "What I'm looking for"
      },
      links: "Links",
      cv: {
        download: "Download CV"
      },
      hero: {
        contact: "Get in touch",
        photoAlt: "Portrait of Jakub Riedl"
      },
      exp: {
        now: "now"
      },
      contact: {
        email: "E-mail",
        linkedin: "LinkedIn",
        github: "GitHub"
      },
      newTab: "opens in a new tab",
      to: "to",
      footer: {
        updated: "Last updated",
        city: "Prague"
      }
    },

    person: {
      name: "Jakub Riedl",
      role: "Product & Growth Manager",
      focus: "Digital products · Data · AI · CRM",
      location: "Prague, Czech Republic",
      status: "Available now",
      email: "kubariedl@gmail.com",
      linkedin: "https://www.linkedin.com/in/riedl-jakub/"
    },

    hero: {
      tagline: "Product, growth & technology.",
      intro: [
        "Four years of building digital products, improving customer journeys and leading a team across eight sports projects.",
        "Now looking to get closer to product development, data and technology."
      ],
      looking: "For four years I worked on eight projects at once. Now I'm looking for one product I can give my full attention to, where I can see how my decisions show up in the numbers. I like making things better, and I work best with people who deliver and want to see the result of their work. If it helps, I can start right away."
    },

    results: [
      {
        num: "+28%",
        title: "Revenue growth",
        text: "Year-on-year revenue growth in 2025, supported by CRM, retention and customer journey improvements."
      },
      {
        num: "13 → 4",
        title: "Registration steps",
        text: "Simplifying race registration while preserving existing customer accounts and historical results."
      },
      {
        num: "+18%",
        title: "Organic traffic",
        text: "Year-on-year growth across project websites in 2025."
      },
      {
        num: "50",
        title: "Internal users",
        text: "Company-wide adoption of a new project management tool."
      },
      {
        num: "8",
        title: "Sports projects",
        text: "Product development, customer experience and digital operations across eight sports projects."
      },
      {
        num: "4",
        title: "Team members",
        text: "Founded and led a team covering product, data and marketing."
      }
    ],

    work: [
      {
        id: "sportid",
        name: "SportID",
        headline: "Making race registration simpler",
        tags: "Product management · UX · CRM · Growth",
        paragraphs: [
          "SportID is a registration and customer platform behind some of the largest Czech sporting events, including Jizerská 50, Běhej lesy, Road Classics and Behaj lesmi.",
          "I was responsible for the product roadmap, backlog, user experience and coordination of external development.",
          "The challenge was to simplify registration without losing historical race results, creating duplicate customer accounts or breaking existing family account connections.",
          "We reduced registration from 13 steps to 4. Alongside product development, we gradually rebuilt the customer journey around CRM, automation, retention and customer data.",
          "These improvements contributed to 28% year-on-year revenue growth in 2025. We also increased customer retention and reduced promotion costs."
        ],
        lists: [
          {
            label: "My role",
            items: [
              "Product roadmap and backlog prioritisation",
              "Customer journey and UX improvements",
              "Development requirements and coordination",
              "Customer feedback, data analysis and validation",
              "CRM and lifecycle automation"
            ]
          },
          {
            label: "Key results",
            items: [
              "Registration reduced from 13 steps to 4",
              "Contribution to 28% year-on-year revenue growth",
              "Higher customer retention",
              "Lower promotion costs"
            ]
          }
        ],
        links: [
          {
            label: "SportID",
            url: "https://sportid.online"
          },
          {
            label: "Jizerská 50",
            url: "https://www.jiz50.cz",
            verify: true
          },
          {
            label: "Běhej lesy",
            url: "https://behejlesy.cz"
          },
          {
            label: "Behaj lesmi",
            url: "https://behajlesmi.sk",
            verify: true
          },
          {
            label: "Road Classics",
            url: "https://sportid.online/en/lp_roadclassics/p55",
            verify: true
          }
        ]
      },
      {
        id: "raulplus",
        name: "RAUL+",
        headline: "From an idea to a paid B2B product",
        tags: "Product development · Gamification · B2B",
        paragraphs: [
          "RAUL+ turns physical activity into virtual challenges for companies using Strava data, gamification and automated communication.",
          "Employees compete individually or in teams through challenges based on distance, time, points or calories. The experience combines the product itself with email communication, company marketing and live events.",
          "Working with one developer, I took the product from its initial concept to paying customers, including Metrostav, Grant Thornton and the Czech Paralympic Committee.",
          "One of our deployments involved 400 Metrostav employees."
        ],
        lists: [
          {
            label: "My role",
            items: [
              "Product concept and business model",
              "Definition of challenge mechanics",
              "Product requirements and development priorities",
              "Customer onboarding and communication",
              "Product delivery and evaluation"
            ]
          },
          {
            label: "Key results",
            items: [
              "Product developed from concept to commercial use",
              "Multiple paying B2B clients",
              "400 employees participating in a single company challenge",
              "Product delivered with one developer"
            ]
          }
        ],
        links: [
          {
            label: "Para(re)start",
            url: "https://paralympic.cz/pararestart/"
          }
        ]
      },
      {
        id: "journey",
        name: "CRM & Customer Journey",
        headline: "Building a customer journey beyond checkout",
        tags: "CRM · Automation · Retention · Loyalty",
        paragraphs: [
          "Race registration is only the beginning of the customer journey.",
          "Over four years, we connected email, SMS, mobile apps, race results, digital cards and loyalty programmes into an experience that extended beyond the event itself.",
          "Before the race, participants receive relevant information. During the event, they can follow live results. Afterwards, they receive personalised performance analysis and continue collecting benefits through loyalty programmes.",
          "The goal was to bring participants back, reduce dependence on paid acquisition and create new opportunities for commercial partners."
        ],
        lists: [
          {
            label: "My role",
            items: [
              "Customer journey strategy",
              "CRM development and lifecycle automation",
              "Customer segmentation and data-driven communication",
              "Loyalty programmes and partner integrations",
              "Coordination across product, marketing and development"
            ]
          },
          {
            label: "Key results",
            items: [
              "Higher customer retention",
              "Reduced dependence on paid acquisition",
              "Contribution to 28% year-on-year revenue growth",
              "Connected customer experience across multiple channels"
            ]
          }
        ],
        links: [
          {
            label: "SportID",
            url: "https://sportid.online"
          },
          {
            label: "Běhej lesy",
            url: "https://behejlesy.cz"
          }
        ]
      },
      {
        id: "partners",
        name: "Partner Activations",
        headline: "Using partnerships to fund product development",
        tags: "Product development · Partnerships · Monetisation",
        verify: true,
        paragraphs: [
          "Commercial partnerships were not limited to advertising space. We used them to develop features that brought value to participants while creating new opportunities for partners.",
          "Examples included a loyalty programme with ČSOB, personalised post-race performance analysis with Generali Investments and payment discounts for Mastercard cardholders.",
          "These partnerships helped co-finance product development and made commercial activations a useful part of the customer experience. In 2026 we ran five partner activations."
        ],
        lists: [
          {
            label: "My role",
            items: [
              "Identifying opportunities for product-based activations",
              "Developing concepts with commercial partners",
              "Defining product requirements and budgets",
              "Coordinating development and implementation",
              "Evaluating activation performance"
            ]
          },
          {
            label: "Selected activations",
            items: [
              "ČSOB loyalty programme",
              "Generali Investments personalised race analysis",
              "Mastercard payment gateway discount",
              "Digital loyalty cards and partner rewards"
            ]
          }
        ],
        links: []
      },
      {
        id: "tools",
        name: "Internal Tools & Automation",
        headline: "Getting people to actually use new tools",
        tags: "Implementation · Adoption · Process automation",
        paragraphs: [
          "Introducing a new tool is easy. Changing how people work is the difficult part.",
          "I led the implementation and adoption of Freelo for project management, SmartEmailing for customer communication and Raynet for sales and CRM.",
          "My work included platform selection, process design, workshops, automation and ongoing support.",
          "The objective was not simply to introduce new software, but to reduce unnecessary manual work and improve how teams collaborate."
        ],
        subs: [
          {
            title: "Freelo – Project management",
            text: "Introduced a company-wide project management tool for approximately 50 colleagues. Defined processes, organised workshops and supported individual teams in adopting the tool."
          },
          {
            title: "SmartEmailing – Marketing automation",
            text: "Developed customer communication, automation and segmentation. Helped the marketing team use customer data more effectively and reduce dependence on paid promotion."
          },
          {
            title: "Raynet – Sales & CRM",
            text: "Led the implementation of a new business CRM, including sales processes, automation, user onboarding and ongoing support."
          }
        ],
        lists: [
          {
            label: "My role",
            items: [
              "Platform evaluation and selection",
              "Process design and implementation",
              "Workshops and internal consulting",
              "Automation and integration",
              "Long-term adoption and improvement"
            ]
          }
        ],
        links: []
      },
      {
        id: "ai",
        name: "AI & MCP",
        headline: "Making business data easier to work with",
        tags: "Claude Code · MCP · Analytics · Prototyping",
        paragraphs: [
          "I've been exploring how AI can reduce the time between asking a business question and getting a useful answer.",
          "By connecting business tools through MCP, I use Claude to work with data, build dashboards, prototype solutions and explore ideas without relying on development resources for every initial iteration.",
          "I've connected SmartEmailing, Freelo, Raynet, GA4 and Search Console to Claude and used their data to create dashboards for management, project teams and marketing.",
          "I also use Claude Code for prototyping and testing ideas before turning them into development requirements."
        ],
        lists: [
          {
            label: "Areas of interest",
            items: [
              "AI-assisted product discovery",
              "MCP integrations",
              "Business intelligence and dashboards",
              "Rapid prototyping",
              "Workflow automation",
              "Data analysis",
              "Artifact creation",
              "AI-assisted development"
            ]
          }
        ],
        links: []
      },
      {
        id: "ecommerce",
        name: "E-commerce & SEO",
        headline: "Understanding products from the customer's side",
        tags: "E-commerce · SEO · Analytics · Growth",
        paragraphs: [
          "Before moving into product development, I managed an e-commerce business on Shoptet, covering SEO, paid acquisition, analytics and online communication.",
          "I'm currently helping develop Explorer Dog, a Czech e-commerce brand focused on dog beds and accessories.",
          "Working directly with e-commerce platforms gives me a practical understanding of what merchants need, where existing tools create unnecessary friction and how technology can help them grow.",
          "At RAUL, organic traffic was also one of my team's KPIs. In 2025, organic traffic across project websites increased by 18% year on year."
        ],
        lists: [
          {
            label: "Areas of experience",
            items: [
              "E-commerce and customer experience",
              "SEO and technical SEO",
              "Google Analytics and Search Console",
              "Conversion optimisation",
              "Customer acquisition and retention",
              "Marketing automation"
            ]
          }
        ],
        links: [
          {
            label: "Explorer Dog",
            url: "https://www.theexplorerdog.com/"
          }
        ]
      },
      {
        id: "sportinart",
        name: "Sport in Art",
        headline: "An e-shop and magazine for sport-themed art",
        tags: "Product · E-commerce",
        paragraphs: [
          "Sport in Art is a platform for sport-themed art, with exhibitions, a magazine and an e-shop.",
          "I ran the product side of the e-shop the same way as SportID, with the agency Involve as the development partner."
        ],
        lists: [],
        links: [
          {
            label: "Sport in Art",
            url: "https://sportin.art/"
          }
        ]
      }
    ],

    how: [
      {
        title: "Understand the problem first",
        text: "I prefer to understand why something needs to change before deciding what to build. Customer feedback, data and business requirements help me separate actual problems from individual requests."
      },
      {
        title: "Prioritise by impact",
        text: "Working across eight projects taught me that not everything can be a priority. I focus on changes that have the greatest potential impact and explain why other requests need to wait."
      },
      {
        title: "Work closely with development",
        text: "I translate customer and business needs into clear requirements, discuss possible solutions with developers and stay involved throughout delivery."
      },
      {
        title: "Test and improve",
        text: "I use data, customer feedback and experimentation to evaluate changes. Shipping a feature is not the end of the process."
      },
      {
        title: "Build with available resources",
        text: "I enjoy working in small teams where people take responsibility, make decisions and find practical solutions without unnecessary complexity."
      }
    ],

    experience: [
      {
        org: "Explorer Dog",
        orgNote: "Consulting",
        dates: { from: 2026, to: null },
        roles: [{ title: "E-commerce consulting", dates: null }],
        lines: ["Helping a new Shoptet e-shop with dog beds get off the ground."]
      },
      {
        org: "RAUL · Prague",
        orgNote: "Sports event agency",
        dates: { from: 2022, to: 2026 },
        roles: [
          { title: "Senior Digital Manager", dates: { from: 2024, to: 2026 } },
          { title: "Digital Manager", dates: { from: 2022, to: 2024 } }
        ],
        lines: [
          "Owned the backlog, priorities and features of the SportID registration platform. Cut registration from 13 steps to 4.",
          "Four years of CRM and lifecycle automation, which contributed to 28% year-on-year revenue growth in 2025.",
          "Grew organic traffic 18% year on year across all websites (599,891 sessions).",
          "Built a paid B2B product for corporate challenges on Strava data with one developer (Metrostav, Grant Thornton, Czech Paralympic Committee).",
          "Founded and led a four-person team for product, data and marketing across eight projects.",
          "Connected SmartEmailing, Freelo, Raynet, GA4 and Search Console to Claude through MCP. Dashboards for management, projects and PR."
        ]
      },
      {
        org: "Marketing Motion",
        orgNote: "",
        dates: { from: 2021, to: 2022 },
        roles: [{ title: "Founder", dates: null }],
        lines: ["Websites, marketing and campaigns for smaller clients. The whole process from proposal to delivery and budget."]
      },
      {
        org: "Koupelnové studio ČERO",
        orgNote: "",
        dates: { from: 2018, to: 2021 },
        roles: [{ title: "Digital Marketing", dates: null }],
        lines: ["Ran the Shoptet e-shop, SEO, paid ads, analytics and online communication."]
      }
    ],

    toolbox: [
      {
        group: "AI & Prototyping",
        tools: ["Claude Code", "ChatGPT", "MCP", "Visual Studio Code", "GitHub"]
      },
      {
        group: "Product & Project Management",
        tools: ["Freelo", "Asana", "Trello"]
      },
      {
        group: "Data & Analytics",
        tools: [
          "Google Analytics 4",
          "Google Tag Manager",
          "Google Search Console",
          "SQL (for reports)",
          "Power BI",
          "Looker Studio"
        ]
      },
      {
        group: "CRM & Automation",
        tools: ["SmartEmailing", "Raynet", "PassMachine"]
      },
      {
        group: "E-commerce",
        tools: ["Shoptet"]
      }
    ],

    talks: [
      {
        event: "Czech Online Expo 2026",
        venue: "SmartEmailing Stage, Prague",
        date: "February 2026",
        title: "From inbox to finish line: Designing the runner's customer journey",
        text: "A presentation about how CRM, automation, customer data and communication can work together to create a better customer experience across sporting events."
      },
      {
        event: "Freelo",
        venue: "Public online workshop",
        date: "2026",
        title: "How to introduce a new project management tool and succeed",
        text: "Practical experience with implementing a project management tool across a company, changing established processes and helping teams adopt new ways of working."
      }
    ],

    about: [
      "My path to product wasn't straightforward. I studied sports management, moved into e-commerce and marketing, and gradually found myself working closer to technology and product development.",
      "What I enjoy about bouldering is finding a route that isn't obvious at first. Work is similar. Understanding the problem, figuring out the individual steps and finding a solution that works.",
      "I like working with data, experimenting with ideas and seeing how decisions translate into actual results.",
      "After four years of building a team and working across multiple projects, I want to focus more deeply on product development, understand its users and get closer to technology."
    ],

    contact: {
      heading: "Let's talk",
      text: "I'm interested in product roles where I can work closely with development, understand customer problems, make decisions based on data and see ideas turn into working products.",
      location: "Based in Prague, Czech Republic.",
      github: "https://github.com/riedljakub-lab"
    }
  },

  cs: {
    meta: {
      lang: "cs",
      locale: "cs-CZ",
      ogLocale: "cs_CZ",
      title: "Jakub Riedl · Produkt, growth a technologie",
      description:
        "Product a growth manager z Prahy. Čtyři roky jsem budoval digitální produkty, CRM a online zákaznickou cestu pro české sportovní akce jako Jizerská 50 nebo Běhej lesy.",
      ogImage: "assets/og-cs.png",
      cv: "cv/Jakub_Riedl_CV_CZ.pdf",
      updated: "2026-12"
    },

    ui: {
      skip: "Přeskočit na obsah",
      nav: {
        label: "Hlavní",
        home: "JR, Jakub Riedl, zpět nahoru",
        about: "O mně",
        work: "Projekty",
        experience: "Zkušenosti",
        talks: "Přednášky",
        contact: "Kontakt",
        menu: "Menu",
        close: "Zavřít"
      },
      lang: {
        label: "Jazyk",
        en: "Angličtina",
        cs: "Čeština"
      },
      sec: {
        results: "Vybrané výsledky",
        work: "Vybrané projekty",
        how: "Jak pracuji",
        about: "O mně",
        toolbox: "Nástroje a technologie",
        talks: "Přednášky a workshopy",
        looking: "Co hledám"
      },
      links: "Odkazy",
      cv: {
        download: "Stáhnout CV"
      },
      hero: {
        contact: "Napište mi",
        photoAlt: "Portrét Jakuba Riedla"
      },
      exp: {
        now: "dosud"
      },
      contact: {
        email: "E-mail",
        linkedin: "LinkedIn",
        github: "GitHub"
      },
      newTab: "otevře se v novém panelu",
      to: "na",
      footer: {
        updated: "Naposledy aktualizováno",
        city: "Praha"
      }
    },

    person: {
      name: "Jakub Riedl",
      role: "Product & Growth Manager",
      focus: "Digitální produkty · Data · AI · CRM",
      location: "Praha",
      status: "K dispozici hned",
      email: "kubariedl@gmail.com",
      linkedin: "https://www.linkedin.com/in/riedl-jakub/"
    },

    hero: {
      tagline: "Produkt, growth a technologie.",
      intro: [
        "Čtyři roky jsem budoval digitální produkty, zlepšoval zákaznickou cestu a vedl tým napříč osmi sportovními projekty.",
        "Teď se chci víc přiblížit vývoji produktu, datům a technologiím."
      ],
      looking: "Čtyři roky jsem souběžně řešil osm projektů. Teď hledám jeden produkt, kterému můžu dát plnou pozornost a u kterého uvidím, jak se moje rozhodnutí propisují do čísel. Baví mě věci zlepšovat a nejlépe se mi pracuje s lidmi, kteří umí dodat a chtějí vidět výsledek své práce. A kdyby se to hodilo, můžu začít hned."
    },

    results: [
      {
        num: "+28\u00a0%",
        title: "Růst tržeb",
        text: "Meziroční růst tržeb v roce 2025, ke kterému přispěla práce s CRM, retencí a zlepšování zákaznické cesty."
      },
      {
        num: "13 → 4",
        title: "Kroků registrace",
        text: "Zjednodušení registrace na závod při zachování stávajících zákaznických účtů a historických výsledků."
      },
      {
        num: "+18\u00a0%",
        title: "Organická návštěvnost",
        text: "Meziroční růst napříč weby projektů v roce 2025."
      },
      {
        num: "50",
        title: "Interních uživatelů",
        text: "Firemní zavedení nového nástroje pro řízení projektů."
      },
      {
        num: "8",
        title: "Sportovních projektů",
        text: "Vývoj produktu, zákaznická zkušenost a digitální provoz napříč osmi sportovními projekty."
      },
      {
        num: "4",
        title: "Členové týmu",
        text: "Založení a vedení týmu pro produkt, data a marketing."
      }
    ],

    work: [
      {
        id: "sportid",
        name: "SportID",
        headline: "Jak zjednodušit registraci na závod",
        tags: "Produktový management · UX · CRM · Growth",
        paragraphs: [
          "SportID je registrační a zákaznická platforma, na které běží jedny z největších českých sportovních akcí, třeba Jizerská 50, Běhej lesy, Road Classics a Behaj lesmi.",
          "Odpovídal jsem za produktovou roadmapu, backlog, uživatelskou zkušenost a koordinaci externího vývoje.",
          "Úkolem bylo zjednodušit registraci tak, abychom nepřišli o historické výsledky závodníků, nevytvářeli duplicitní účty a nerozbili propojení rodinných účtů.",
          "Registraci jsme zkrátili ze 13 kroků na 4. Souběžně s vývojem produktu jsme postupně přestavěli zákaznickou cestu kolem CRM, automatizace, retence a zákaznických dat.",
          "Tato zlepšení přispěla k meziročnímu růstu tržeb o 28\u00a0% v roce 2025. Zvýšili jsme také retenci zákazníků a snížili náklady na propagaci."
        ],
        lists: [
          {
            label: "Moje role",
            items: [
              "Produktová roadmapa a priorizace backlogu",
              "Zákaznická cesta a zlepšování UX",
              "Zadání pro vývoj a koordinace",
              "Zpětná vazba zákazníků, analýza dat a ověřování",
              "CRM a lifecycle automatizace"
            ]
          },
          {
            label: "Klíčové výsledky",
            items: [
              "Registrace zkrácena ze 13 kroků na 4",
              "Přispění k meziročnímu růstu tržeb o 28\u00a0%",
              "Vyšší retence zákazníků",
              "Nižší náklady na propagaci"
            ]
          }
        ],
        links: [
          {
            label: "SportID",
            url: "https://sportid.online"
          },
          {
            label: "Jizerská 50",
            url: "https://www.jiz50.cz",
            verify: true
          },
          {
            label: "Běhej lesy",
            url: "https://behejlesy.cz"
          },
          {
            label: "Behaj lesmi",
            url: "https://behajlesmi.sk",
            verify: true
          },
          {
            label: "Road Classics",
            url: "https://sportid.online/en/lp_roadclassics/p55",
            verify: true
          }
        ]
      },
      {
        id: "raulplus",
        name: "RAUL+",
        headline: "Od nápadu k placenému B2B produktu",
        tags: "Vývoj produktu · Gamifikace · B2B",
        paragraphs: [
          "RAUL+ mění pohyb ve virtuální výzvy pro firmy. Využívá data ze Stravy, gamifikaci a automatizovanou komunikaci.",
          "Zaměstnanci soutěží jednotlivě nebo v týmech ve výzvách založených na vzdálenosti, čase, bodech nebo kaloriích. Zážitek propojuje samotný produkt s e-mailovou komunikací, firemním marketingem a akcemi naživo.",
          "S jedním vývojářem jsem produkt dovedl od prvotního konceptu k platícím zákazníkům, mezi které patří Metrostav, Grant Thornton a Český paralympijský výbor.",
          "Jedno z nasazení zahrnovalo 400 zaměstnanců Metrostavu."
        ],
        lists: [
          {
            label: "Moje role",
            items: [
              "Produktový koncept a obchodní model",
              "Definice mechanik výzev",
              "Požadavky na produkt a priority vývoje",
              "Onboarding zákazníků a komunikace",
              "Dodání a vyhodnocení produktu"
            ]
          },
          {
            label: "Klíčové výsledky",
            items: [
              "Produkt dovedený od konceptu ke komerčnímu využití",
              "Několik platících B2B klientů",
              "400 zaměstnanců v jediné firemní výzvě",
              "Produkt dodaný s jedním vývojářem"
            ]
          }
        ],
        links: [
          {
            label: "Para(re)start",
            url: "https://paralympic.cz/pararestart/"
          }
        ]
      },
      {
        id: "journey",
        name: "CRM a zákaznická cesta",
        headline: "Zákaznická cesta, která nekončí u platby",
        tags: "CRM · Automatizace · Retence · Věrnost",
        paragraphs: [
          "Registrace na závod je teprve začátek zákaznické cesty.",
          "Za čtyři roky jsme propojili e-mail, SMS, mobilní aplikace, výsledky závodů, digitální karty a věrnostní programy do zážitku, který přesahuje samotnou akci.",
          "Před závodem dostávají účastníci užitečné informace. Během akce sledují živé výsledky. Po doběhu jim přijde personalizovaná analýza výkonu a další výhody sbírají ve věrnostních programech.",
          "Cílem bylo přivést účastníky zpátky, snížit závislost na placené akvizici a otevřít nové příležitosti pro komerční partnery."
        ],
        lists: [
          {
            label: "Moje role",
            items: [
              "Strategie zákaznické cesty",
              "Rozvoj CRM a lifecycle automatizace",
              "Segmentace zákazníků a komunikace postavená na datech",
              "Věrnostní programy a integrace partnerů",
              "Koordinace napříč produktem, marketingem a vývojem"
            ]
          },
          {
            label: "Klíčové výsledky",
            items: [
              "Vyšší retence zákazníků",
              "Nižší závislost na placené akvizici",
              "Přispění k meziročnímu růstu tržeb o 28\u00a0%",
              "Propojená zákaznická zkušenost napříč kanály"
            ]
          }
        ],
        links: [
          {
            label: "SportID",
            url: "https://sportid.online"
          },
          {
            label: "Běhej lesy",
            url: "https://behejlesy.cz"
          }
        ]
      },
      {
        id: "partners",
        name: "Partnerské aktivace",
        headline: "Partnerství, která financují vývoj produktu",
        tags: "Vývoj produktu · Partnerství · Monetizace",
        verify: true,
        paragraphs: [
          "Komerční partnerství nebyla jen o reklamním prostoru. Využívali jsme je k vývoji funkcí, které přinášely hodnotu účastníkům a zároveň otevíraly nové příležitosti partnerům.",
          "Příkladem je věrnostní program s ČSOB, personalizovaná analýza výkonu po závodě s Generali Investments a slevy při platbě pro držitele karet Mastercard.",
          "Tato partnerství pomohla spolufinancovat vývoj produktu a z komerčních aktivací udělala užitečnou součást zákaznické zkušenosti. V roce 2026 jsme udělali pět partnerských aktivací."
        ],
        lists: [
          {
            label: "Moje role",
            items: [
              "Hledání příležitostí pro aktivace postavené na produktu",
              "Příprava konceptů s komerčními partnery",
              "Definice požadavků na produkt a rozpočtů",
              "Koordinace vývoje a nasazení",
              "Vyhodnocení výkonu aktivací"
            ]
          },
          {
            label: "Vybrané aktivace",
            items: [
              "Věrnostní program ČSOB",
              "Personalizovaná analýza závodu s Generali Investments",
              "Sleva na platební bráně pro držitele karet Mastercard",
              "Digitální věrnostní karty a partnerské odměny"
            ]
          }
        ],
        links: []
      },
      {
        id: "tools",
        name: "Interní nástroje a automatizace",
        headline: "Jak dostat lidi k tomu, aby nové nástroje opravdu používali",
        tags: "Implementace · Adopce · Automatizace procesů",
        paragraphs: [
          "Zavést nový nástroj je snadné. Těžké je změnit, jak lidé pracují.",
          "Vedl jsem zavedení a adopci Freela pro řízení projektů, SmartEmailingu pro komunikaci se zákazníky a Raynetu pro obchod a CRM.",
          "Moje práce zahrnovala výběr platforem, návrh procesů, workshopy, automatizace a průběžnou podporu.",
          "Cílem nebylo jen zavést nový software, ale omezit zbytečnou ruční práci a zlepšit spolupráci týmů."
        ],
        subs: [
          {
            title: "Freelo – řízení projektů",
            text: "Zavedení firemního nástroje pro řízení projektů pro zhruba 50 kolegů. Nastavil jsem procesy, vedl workshopy a podporoval jednotlivé týmy při přechodu na nový nástroj."
          },
          {
            title: "SmartEmailing – marketingová automatizace",
            text: "Rozvoj komunikace se zákazníky, automatizací a segmentace. Pomohl jsem marketingovému týmu efektivněji pracovat se zákaznickými daty a snížit závislost na placené propagaci."
          },
          {
            title: "Raynet – obchod a CRM",
            text: "Vedl jsem zavedení nového obchodního CRM včetně obchodních procesů, automatizace, onboardingu uživatelů a průběžné podpory."
          }
        ],
        lists: [
          {
            label: "Moje role",
            items: [
              "Hodnocení a výběr platforem",
              "Návrh a zavedení procesů",
              "Workshopy a interní konzultace",
              "Automatizace a integrace",
              "Dlouhodobá adopce a zlepšování"
            ]
          }
        ],
        links: []
      },
      {
        id: "ai",
        name: "AI a MCP",
        headline: "Jak usnadnit práci s firemními daty",
        tags: "Claude Code · MCP · Analytika · Prototypování",
        paragraphs: [
          "Zkoumám, jak může AI zkrátit cestu mezi obchodní otázkou a užitečnou odpovědí.",
          "Díky napojení firemních nástrojů přes MCP pracuji v Claudovi s daty, stavím dashboardy, prototypuji řešení a zkouším nápady, aniž bych u každé první iterace potřeboval vývojáře.",
          "Ke Claudovi jsem připojil SmartEmailing, Freelo, Raynet, GA4 a Search Console a z jejich dat postavil dashboardy pro management, projektové týmy a marketing.",
          "Claude Code používám také k prototypování a testování nápadů dřív, než z nich udělám zadání pro vývoj."
        ],
        lists: [
          {
            label: "Oblasti zájmu",
            items: [
              "Produktový discovery s podporou AI",
              "Integrace přes MCP",
              "Business intelligence a dashboardy",
              "Rychlé prototypování",
              "Automatizace workflows",
              "Datová analýza",
              "Tvorba artefaktů",
              "Vývoj s podporou AI"
            ]
          }
        ],
        links: []
      },
      {
        id: "ecommerce",
        name: "E-commerce a SEO",
        headline: "Jak rozumět produktu ze strany zákazníka",
        tags: "E-commerce · SEO · Analytika · Growth",
        paragraphs: [
          "Než jsem se posunul k vývoji produktu, vedl jsem e-shop na Shoptetu včetně SEO, placené akvizice, analytiky a online komunikace.",
          "Aktuálně pomáhám rozvíjet Explorer Dog, český e-commerce brand zaměřený na psí pelechy a doplňky.",
          "Díky přímé práci s e-commerce platformami prakticky chápu, co obchodníci potřebují, kde jim stávající nástroje zbytečně překážejí a jak jim technologie může pomoci růst.",
          "V RAULu bylo SEO také jedním z cílů mého týmu. V roce 2025 organická návštěvnost napříč weby projektů meziročně vzrostla o 18\u00a0%."
        ],
        lists: [
          {
            label: "Oblasti zkušeností",
            items: [
              "E-commerce a zákaznická zkušenost",
              "SEO a technické SEO",
              "Google Analytics a Search Console",
              "Optimalizace konverzí",
              "Akvizice a retence zákazníků",
              "Marketingová automatizace"
            ]
          }
        ],
        links: [
          {
            label: "Explorer Dog",
            url: "https://www.theexplorerdog.com/"
          }
        ]
      },
      {
        id: "sportinart",
        name: "Sport in Art",
        headline: "E-shop a magazín Sport in Art",
        tags: "Produkt · E-commerce",
        paragraphs: [
          "Sport in Art je platforma pro umění se sportovní tematikou, s výstavami, magazínem a e-shopem.",
          "Produktovou stránku e-shopu jsem vedl stejně jako u SportID, vývoj dodávala agentura Involve."
        ],
        lists: [],
        links: [
          {
            label: "Sport in Art",
            url: "https://sportin.art/"
          }
        ]
      }
    ],

    how: [
      {
        title: "Nejdřív pochopit problém",
        text: "Než rozhodnu, co postavit, chci pochopit, proč se má něco změnit. Zpětná vazba zákazníků, data a obchodní požadavky mi pomáhají oddělit skutečné problémy od jednotlivých přání."
      },
      {
        title: "Priorizovat podle dopadu",
        text: "Práce na osmi projektech mě naučila, že priorita nemůže být všechno. Soustředím se na změny s největším potenciálním dopadem a vysvětluji, proč ostatní požadavky musí počkat."
      },
      {
        title: "Úzce spolupracovat s vývojem",
        text: "Potřeby zákazníků a byznysu převádím do srozumitelných zadání, možná řešení probírám s vývojáři a zůstávám zapojený po celou dobu dodání."
      },
      {
        title: "Zkoušet a zlepšovat",
        text: "Změny vyhodnocuji pomocí dat, zpětné vazby zákazníků a experimentů. Nasazení funkce není konec procesu."
      },
      {
        title: "Stavět s tím, co je k dispozici",
        text: "Baví mě práce v malých týmech, kde lidé přebírají odpovědnost, rozhodují se a hledají praktická řešení bez zbytečné složitosti."
      }
    ],

    experience: [
      {
        org: "Explorer Dog",
        orgNote: "Konzultace",
        dates: { from: 2026, to: null },
        roles: [{ title: "Konzultace pro e-commerce", dates: null }],
        lines: ["Pomoc s rozjezdem nového e-shopu se psími pelechy na Shoptetu."]
      },
      {
        org: "RAUL · Praha",
        orgNote: "Agentura sportovních akcí",
        dates: { from: 2022, to: 2026 },
        roles: [
          { title: "Senior Digital Manager", dates: { from: 2024, to: 2026 } },
          { title: "Digital Manager", dates: { from: 2022, to: 2024 } }
        ],
        lines: [
          "Odpovědnost za backlog, priority a funkce registrační platformy SportID. Zkrácení registrace ze 13 kroků na 4.",
          "Čtyřletý rozvoj CRM a lifecycle automatizace. V roce 2025 to přispělo k meziročnímu růstu tržeb o 28 %.",
          "Zvýšení organické návštěvnosti o 18 % meziročně na všech webech (dohromady 599 891 sessions).",
          "Vybudování placeného B2B produktu pro firemní výzvy nad daty ze Stravy s jedním vývojářem (Metrostav, Grant Thornton, Český paralympijský výbor).",
          "Založení a agilní vedení čtyřčlenného týmu pro produkt, data a marketing napříč osmi projekty.",
          "Napojení SmartEmailingu, Freela, Raynetu, GA4 a Search Console na Claude přes MCP. Dashboardy pro management, projekty a PR."
        ]
      },
      {
        org: "Marketing Motion",
        orgNote: "",
        dates: { from: 2021, to: 2022 },
        roles: [{ title: "Founder", dates: null }],
        lines: ["Návrh a dodávka webů, marketingového mixu a kampaní pro menší klienty. Řízení celého procesu od návrhu po dodání i rozpočtu."]
      },
      {
        org: "Koupelnové studio ČERO",
        orgNote: "",
        dates: { from: 2018, to: 2021 },
        roles: [{ title: "Digitální marketing", dates: null }],
        lines: ["Správa e-shopu na Shoptetu, SEO, placené reklamy, analytiky a online komunikace."]
      }
    ],

    toolbox: [
      {
        group: "AI a prototypování",
        tools: ["Claude Code", "ChatGPT", "MCP", "Visual Studio Code", "GitHub"]
      },
      {
        group: "Produkt a projektové řízení",
        tools: ["Freelo", "Asana", "Trello"]
      },
      {
        group: "Data a analytika",
        tools: [
          "Google Analytics 4",
          "Google Tag Manager",
          "Google Search Console",
          "SQL (pro reporty)",
          "Power BI",
          "Looker Studio"
        ]
      },
      {
        group: "CRM a automatizace",
        tools: ["SmartEmailing", "Raynet", "PassMachine"]
      },
      {
        group: "E-commerce",
        tools: ["Shoptet"]
      }
    ],

    talks: [
      {
        event: "Czech Online Expo 2026",
        venue: "SmartEmailing Stage, Praha",
        date: "únor 2026",
        title: "Od inboxu k cílové pásce: jak jsme navrhli zákaznickou cestu závodníka",
        text: "Prezentace o tom, jak CRM, automatizace, zákaznická data a komunikace mohou společně vytvářet lepší zákaznickou zkušenost na sportovních akcích."
      },
      {
        event: "Freelo",
        venue: "Veřejný online workshop",
        date: "2026",
        title: "Jak zavést nový nástroj pro řízení projektů a uspět",
        text: "Praktické zkušenosti se zaváděním nástroje pro řízení projektů napříč firmou, změnou zavedených procesů a pomocí týmům přijmout nový způsob práce."
      }
    ],

    about: [
      "Moje cesta k produktu nebyla přímočará. Vystudoval jsem sportovní management, přešel do e-commerce a marketingu a postupně se dostal blíž k technologii a vývoji produktu.",
      "Na boulderu mě baví hledat cestu, která na první pohled není vidět. V práci je to podobné. Pochopit problém, rozložit ho na jednotlivé kroky a najít řešení, které funguje.",
      "Rád pracuji s daty, zkouším nápady a vidím, jak se rozhodnutí propisují do skutečných výsledků.",
      "Po čtyřech letech budování týmu a práce na více projektech se chci hlouběji věnovat vývoji produktu, rozumět jeho uživatelům a být blíž technologii."
    ],

    contact: {
      heading: "Ozvěte se",
      text: "Zajímají mě produktové role, ve kterých můžu úzce spolupracovat s vývojem, rozumět problémům zákazníků, rozhodovat podle dat a vidět, jak se z nápadů stávají fungující produkty.",
      location: "Působím v Praze.",
      github: "https://github.com/riedljakub-lab"
    }
  }
};
