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
      title: "Jakub Riedl · Product & Growth Manager",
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
      lang: { label: "Language", en: "English", cs: "Czech" },
      sec: {
        glance: "At a glance",
        looking: "What I'm looking for",
        work: "Selected work",
        how: "How I work",
        toolbox: "Toolbox",
        talks: "Talks and workshops",
        education: "Education",
        languages: "Languages",
        interests: "Interests"
      },
      card: {
        context: "Context",
        did: "What I did",
        result: "What came out of it",
        links: "Links",
        more: "Read more",
        less: "Show less"
      },
      cv: { download: "Download CV" },
      hero: { contact: "Get in touch", photoAlt: "Portrait of Jakub Riedl" },
      exp: { now: "now", thesis: "Thesis" },
      contact: {
        email: "E-mail",
        linkedin: "LinkedIn",
        copy: "Copy e-mail",
        copied: "Copied",
        copyFailed: "Copy failed. Select the address instead."
      },
      newTab: "opens in a new tab",
      to: "to",
      footer: { updated: "Last updated", city: "Prague" }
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
      intro: [
        "I build digital products people come back to.",
        "For the last four years I ran product, data and growth at RAUL, the agency behind Jizerská 50 and Běhej lesy."
      ]
    },

    glance: [
      { value: { from: 13, to: 4 }, label: "steps to register for a race" },
      { value: { sign: "+", n: 28, pct: true }, label: "year-on-year revenue in 2025, which CRM and retention work contributed to" },
      { value: { sign: "+", n: 18, pct: true }, label: "organic traffic in 2025 across all websites" },
      { value: { sign: "+", n: 1800 }, label: "runners registered again, year on year" },
      { value: { n: 400 }, label: "employees in the first B2B challenge (Metrostav)" },
      { value: { n: 4, of: 8 }, label: "person team I founded, across 8 projects" }
    ],

    about: {
      heading: "About",
      text:
        "On a boulder I like finding the line that isn't visible at first. Work is similar. First I want to understand the problem, then put the steps together and find a solution that works for users and for the business. I like places where things get tried, measured and moved forward. I'm honest, I like working with data, and the best moments are when a good idea turns into something that actually works.",
      looking:
        "For four years I worked on eight projects at once. Now I'm looking for one product I can give my full attention to, where I can see how my decisions show up in the numbers. I like making things better, and I work best with people who deliver and want to see the result of their work. If it helps, I can start right away."
    },

    work: [
      {
        id: "sportid",
        title: "SportID: registration and customer platform",
        context: "RAUL's own registration platform behind Jizerská 50, Běhej lesy, Road Classics and Behaj lesmi.",
        chip: "13 → 4 registration steps",
        body: {
          context:
            "Unlike an e-shop, we had to make sure a runner never creates a second account. Their results from previous years have to stay under one profile, together with the accounts linked to their relatives.",
          did:
            "I owned the backlog, priorities and features of SportID and worked with an external development team. I wrote the specs for new features and checked every change with users and in the data. What I enjoyed most was finding the places where people drop out of the registration and removing them one by one.",
          result: "We cut the registration from 13 steps to 4."
        },
        links: [
          { label: "SportID", url: "https://sportid.online" },
          { label: "Jizerská 50", url: "https://www.jiz50.cz", verify: true },
          { label: "Běhej lesy", url: "https://behejlesy.cz" },
          { label: "Road Classics", url: "https://sportid.online/en/lp_roadclassics/p55", verify: true }
        ]
      },
      {
        id: "journey",
        title: "The online runner journey",
        context: "What a runner gets on their phone before, during and after a race.",
        chip: "+1,800 returning runners",
        body: {
          context: "A race doesn't end at the finish line.",
          did:
            "Before the start the runner gets an SMS. During the race they follow live results. After the finish an analysis of their run from Generali Investments lands on their phone. Along the way they collect points in the loyalty programme and get a push notification when a partner's gift is waiting. At Běhej lesy we built this on PassMachine wallet cards and SmartEmailing. At Jizerská 50 it runs through the mobile app.",
          result:
            "Year on year, 1,800 more runners registered again. I presented the Běhej lesy case on the SmartEmailing stage at Czech Online Expo 2026."
        },
        note: { text: "About 12% of SportID revenue came straight from email.", verify: true },
        links: [{ label: "Běhej lesy", url: "https://behejlesy.cz" }]
      },
      {
        id: "crm",
        title: "CRM and lifecycle automation",
        context: "Four years of CRM on top of SportID.",
        chip: "+28% revenue in 2025",
        body: {
          did:
            "I spent four years building CRM and lifecycle automation for SportID. We made decisions from data and kept testing hypotheses, mostly through email A/B tests.",
          result:
            "In 2025 this contributed to 28% year-on-year revenue growth, thanks to higher retention and lower promotion costs."
        },
        links: []
      },
      {
        id: "raulplus",
        title: "RAUL+: corporate challenges on Strava data",
        context: "A B2B product from the first idea to paying clients.",
        chip: "400 employees in the first challenge",
        body: {
          did:
            "I built a B2B product for corporate challenges on Strava data, with one developer. We took it from an idea to paying clients.",
          result:
            "Metrostav ran it for 400 employees, followed by Grant Thornton and the Czech Paralympic Committee. In the Para(re)start challenge in 2026, 162 people from partner companies covered almost 30,000 km and raised 215,000 CZK for para sport."
        },
        verify: true,
        links: [{ label: "Para(re)start", url: "https://paralympic.cz/pararestart/" }]
      },
      {
        id: "seo",
        title: "SEO as a team KPI",
        context: "Organic growth across all event websites.",
        chip: "+18% organic traffic",
        body: {
          context: "In 2025 SEO became one of my team's goals.",
          result:
            "Organic traffic grew 18% year on year across all our websites, to 599,891 sessions in total. Every single site grew."
        },
        links: []
      },
      {
        id: "ai",
        title: "AI and MCP in daily work",
        context: "Business tools connected to Claude.",
        chip: "3 tools on MCP",
        body: {
          context:
            "I've worked with SmartEmailing, Freelo and Raynet every day for years, and I talk to all three companies directly about their products. So I know SaaS well from the customer's side.",
          did:
            "I use Claude Code and ChatGPT for research, specs, data analysis and prototyping. I connected SmartEmailing, Freelo and Raynet to Claude through MCP.",
          result: "Dashboards for management, projects and PR, built on top of those connections."
        },
        links: []
      },
      {
        id: "team",
        title: "Building the digital team",
        context: "From founding the department to handing it over.",
        chip: "4 people · 8 projects",
        body: {
          context:
            "We supported PR and marketing and prioritised requests from management, project teams and customer support.",
          did:
            "I founded RAUL's digital department and led a four-person team for product, data and marketing across eight projects, in an agile way. I introduced Freelo, SmartEmailing and Raynet across 50 colleagues.",
          result:
            "Before leaving I wrote a full handover and a responsibility matrix between the project and digital teams, which management approved. A process without an owner doesn't work."
        },
        links: []
      },
      {
        id: "partners",
        title: "Partnerships that fund the product",
        context: "Partner activations that co-financed development.",
        chip: "5 partner activations",
        body: {
          context: "Partner activations helped pay for product development.",
          result:
            "A loyalty programme with ČSOB, run analyses from Generali Investments, a payment gateway discount for Mastercard cardholders, plus projects with Direct pojišťovna and a Vinci Construction index."
        },
        verify: true,
        links: []
      },
      {
        id: "sportinart",
        title: "Sport in Art e-shop",
        context: "An e-shop for sport-themed art.",
        chip: "Same playbook as SportID",
        body: {
          context: "Sport in Art is a platform for sport-themed art, with exhibitions, a magazine and an e-shop.",
          did:
            "I ran the product side of the e-shop the same way as SportID, with the agency Involve as the development partner."
        },
        verify: true,
        links: []
      },
      {
        id: "ecommerce",
        title: "E-commerce roots",
        context: "Where it started, and where I still help.",
        chip: "Shoptet since 2018",
        body: {
          did:
            "Before RAUL I ran the Shoptet e-shop of Koupelnové studio ČERO for three years, covering SEO, paid ads, analytics and online communication. Then I founded Marketing Motion and delivered websites, marketing and campaigns for smaller clients, from the proposal to delivery and budget. Today I'm helping a new Shoptet e-shop with dog beds, Explorer Dog, get off the ground.",
          result: "That's why I know how much a merchant values a tool that saves time and brings traffic."
        },
        links: [{ label: "Explorer Dog", url: "https://www.theexplorerdog.com/" }]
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
          "Connected SmartEmailing, Freelo and Raynet to Claude through MCP. Dashboards for management, projects and PR."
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

    how: {
      chips: [
        "User growth and retention",
        "Product from idea to launch",
        "Working with developers",
        "Working with stakeholders",
        "AI and prototyping",
        "Data and analytics",
        "CRM and lifecycle automation",
        "Customer journey",
        "Loyalty and partnerships",
        "SEO"
      ],
      text:
        "I start with the problem, not the feature. I write clear specs, decide by data, and I'm not afraid to say no to a request and explain why. I check every change with users and in the numbers."
    },

    toolbox: [
      { group: "AI", tools: ["Claude Code", "ChatGPT", "MCP"] },
      { group: "Data", tools: ["GA4", "GTM", "Google Search Console", "SQL (for reports)"] },
      { group: "CRM and e-mail", tools: ["SmartEmailing", "Raynet", "PassMachine"] },
      { group: "Projects", tools: ["Freelo", "Asana", "Trello"] },
      { group: "E-commerce", tools: ["Shoptet"] },
      { group: "Design", tools: ["Photoshop", "Illustrator", "Adobe XD"] }
    ],

    talks: [
      {
        event: "Czech Online Expo 2026",
        venue: "SmartEmailing Stage, Prague",
        date: "February 2026",
        title: "How we designed the running experience from the inbox to the finish line",
        note: "The Běhej lesy customer journey.",
        url: "https://pvaexpo.cz/en/event/426"
      },
      {
        event: "Freelo",
        venue: "Public online workshop",
        date: "2026",
        title: "How to introduce a new project tool and succeed",
        note: "",
        url: "https://www.freelo.io",
        verify: true
      }
    ],

    education: [
      {
        school: "Charles University, Prague",
        dates: { from: 2019, to: 2021 },
        degree: "Mgr., Management of Physical Education and Sport",
        thesis: "Multi-level quantitative evaluation of the use of foreigners in Czech football"
      }
    ],

    languages: [
      { name: "Czech", level: "native" },
      { name: "English", level: "C1, near-native spoken" },
      { name: "German", level: "A2" }
    ],
    interests: ["Bouldering", "Running", "Cooking", "Psychology and longevity"],

    contact: {
      heading: "Let's talk",
      text:
        "I'm open to product and growth roles in Prague or remote. The fastest way to reach me is e-mail."
    }
  },

  cs: {
    meta: {
      lang: "cs",
      locale: "cs-CZ",
      ogLocale: "cs_CZ",
      title: "Jakub Riedl · Product & Growth Manager",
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
      lang: { label: "Jazyk", en: "Angličtina", cs: "Čeština" },
      sec: {
        glance: "V kostce",
        looking: "Co hledám",
        work: "Vybrané projekty",
        how: "Jak pracuji",
        toolbox: "Nástroje",
        talks: "Přednášky a workshopy",
        education: "Vzdělání",
        languages: "Jazyky",
        interests: "Zájmy"
      },
      card: {
        context: "Kontext",
        did: "Co jsem dělal",
        result: "Co z toho vzešlo",
        links: "Odkazy",
        more: "Více",
        less: "Méně"
      },
      cv: { download: "Stáhnout CV" },
      hero: { contact: "Napište mi", photoAlt: "Portrét Jakuba Riedla" },
      exp: { now: "dosud", thesis: "Diplomová práce" },
      contact: {
        email: "E-mail",
        linkedin: "LinkedIn",
        copy: "Zkopírovat e-mail",
        copied: "Zkopírováno",
        copyFailed: "Kopírování se nepovedlo. Adresu si prosím označte."
      },
      newTab: "otevře se v novém panelu",
      to: "na",
      footer: { updated: "Naposledy aktualizováno", city: "Praha" }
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
      intro: [
        "Stavím digitální produkty, ke kterým se lidé vracejí.",
        "Poslední čtyři roky jsem v RAULu, agentuře za Jizerskou 50 nebo Běhej lesy, vedl produkt, data a růst."
      ]
    },

    glance: [
      { value: { from: 13, to: 4 }, label: "kroků k registraci na závod" },
      { value: { sign: "+", n: 28, pct: true }, label: "meziroční růst tržeb v roce 2025, ke kterému přispěla práce s CRM a retencí" },
      { value: { sign: "+", n: 18, pct: true }, label: "organické návštěvnosti v roce 2025 na všech webech" },
      { value: { sign: "+", n: 1800 }, label: "závodníků se meziročně znovu přihlásilo" },
      { value: { n: 400 }, label: "zaměstnanců v první B2B výzvě (Metrostav)" },
      { value: { n: 4, of: 8 }, label: "členný tým, který jsem založil, napříč 8 projekty" }
    ],

    about: {
      heading: "O mně",
      text:
        "Na boulderu mě baví hledat cestu, která na první pohled není vidět. V práci je to podobné. Nejdřív pochopit problém, pak si poskládat jednotlivé kroky a najít řešení, které funguje pro uživatele i business. Mám rád prostředí, kde se věci zkoušejí, vyhodnocují a posouvají dál. Jsem upřímný, rád pracuji s daty a nejvíc mě baví chvíle, kdy se z dobrého nápadu podaří udělat něco, co opravdu funguje.",
      looking:
        "Čtyři roky jsem souběžně řešil osm projektů. Teď hledám jeden produkt, kterému můžu dát plnou pozornost a u kterého uvidím, jak se moje rozhodnutí propisují do čísel. Baví mě věci zlepšovat a nejlépe se mi pracuje s lidmi, kteří umí dodat a chtějí vidět výsledek své práce. A kdyby se to hodilo, můžu začít hned."
    },

    work: [
      {
        id: "sportid",
        title: "SportID: registrační a zákaznická platforma",
        context: "Vlastní registrační platforma RAULu pro Jizerskou 50, Běhej lesy, Road Classics a Behaj lesmi.",
        chip: "13 → 4 kroky registrace",
        body: {
          context:
            "Na rozdíl od e-shopu jsme museli hlídat, aby si závodník nezaložil nový účet. Výsledky z předchozích ročníků mu musí zůstat pod jedním profilem i s propojenými účty příbuzných.",
          did:
            "Odpovídal jsem za backlog, priority a funkce SportID a spolupracoval s externím vývojovým týmem. Psal jsem zadání nových funkcí a každou změnu ověřoval s uživateli i v datech. Nejvíc mě bavilo hledat místa, kde lidé z registrace odpadají, a postupně je odstraňovat.",
          result: "Registraci jsme zkrátili ze 13 kroků na 4."
        },
        links: [
          { label: "SportID", url: "https://sportid.online" },
          { label: "Jizerská 50", url: "https://www.jiz50.cz", verify: true },
          { label: "Běhej lesy", url: "https://behejlesy.cz" },
          { label: "Road Classics", url: "https://sportid.online/en/lp_roadclassics/p55", verify: true }
        ]
      },
      {
        id: "journey",
        title: "Online cesta závodníka",
        context: "Co závodník dostává do mobilu před závodem, během něj a po něm.",
        chip: "+1 800 vracejících se závodníků",
        body: {
          context: "Závod nekončí v cíli.",
          did:
            "Před startem závodníkovi přijde SMS, během závodu sleduje živé výsledky a po doběhu mu na mobil přijde analýza běhu od Generali Investments. Do toho sbírá body ve věrnostním programu a chodí mu push notifikace, když na něj čeká dárek od partnera. U Běhej lesy jsme to řešili přes karty PassMachine a SmartEmailing, u Jizerské 50 zase přes mobilní aplikaci.",
          result:
            "Meziročně se znovu přihlásilo o 1 800 závodníků víc. Případovou studii Běhej lesy jsem prezentoval na SmartEmailing Stage na Czech Online Expo 2026."
        },
        note: { text: "Zhruba 12 % tržeb SportID přišlo přímo z e-mailu.", verify: true },
        links: [{ label: "Běhej lesy", url: "https://behejlesy.cz" }]
      },
      {
        id: "crm",
        title: "CRM a lifecycle automatizace",
        context: "Čtyři roky CRM nad SportID.",
        chip: "+28 % tržeb v roce 2025",
        body: {
          did:
            "Čtyři roky jsem rozvíjel CRM a lifecycle automatizaci SportID. Rozhodovali jsme podle dat a průběžně testovali hypotézy, hlavně v e-mailových A/B testech.",
          result:
            "V roce 2025 to přispělo k meziročnímu růstu tržeb o 28 % díky vyšší retenci a nižším nákladům na propagaci."
        },
        links: []
      },
      {
        id: "raulplus",
        title: "RAUL+: firemní výzvy nad daty ze Stravy",
        context: "B2B produkt od prvního nápadu po platící klienty.",
        chip: "400 zaměstnanců v první výzvě",
        body: {
          did:
            "S jedním vývojářem jsem postavil B2B produkt pro firemní výzvy nad daty ze Stravy. Od nápadu jsme ho dovedli k platícím klientům.",
          result:
            "Metrostav ho spustil pro 400 zaměstnanců, pak přišly Grant Thornton a Český paralympijský výbor. Ve výzvě Para(re)start v roce 2026 urazilo 162 lidí z partnerských firem téměř 30 000 km a vybralo 215 000 Kč pro parasport."
        },
        verify: true,
        links: [{ label: "Para(re)start", url: "https://paralympic.cz/pararestart/" }]
      },
      {
        id: "seo",
        title: "SEO jako cíl týmu",
        context: "Organický růst na všech webech závodů.",
        chip: "+18 % organické návštěvnosti",
        body: {
          context: "V roce 2025 bylo SEO jedním z cílů mého týmu.",
          result:
            "Organická návštěvnost meziročně vzrostla o 18 % na všech webech, dohromady na 599 891 sessions. Rostl každý web bez výjimky."
        },
        links: []
      },
      {
        id: "ai",
        title: "AI a MCP v každodenní práci",
        context: "Firemní nástroje napojené na Claude.",
        chip: "3 nástroje přes MCP",
        body: {
          context:
            "Se SmartEmailingem, Freelem a Raynetem pracuji roky každý den a se všemi třemi firmami jsem v přímém kontaktu. SaaS proto dobře znám z pohledu zákazníka.",
          did:
            "Claude Code a ChatGPT používám na research, zadání, analýzu dat a prototypování. SmartEmailing, Freelo a Raynet jsem přes MCP napojil na Claude.",
          result: "Dashboardy pro management, projekty a PR postavené nad těmito napojeními."
        },
        links: []
      },
      {
        id: "team",
        title: "Budování digitálního týmu",
        context: "Od založení oddělení po jeho předání.",
        chip: "4 lidé · 8 projektů",
        body: {
          context:
            "Podporovali jsme PR a marketing a prioritizovali požadavky vedení, projektových týmů i zákaznické podpory.",
          did:
            "Založil jsem v RAULu digitální oddělení a agilně vedl čtyřčlenný tým pro produkt, data a marketing napříč osmi projekty. Mezi 50 kolegů jsem zavedl Freelo, SmartEmailing a Raynet.",
          result:
            "Před odchodem jsem sepsal kompletní předávací protokol a matici odpovědností mezi projektovým a digitálním týmem, kterou schválilo vedení. Proces bez vlastníka nefunguje."
        },
        links: []
      },
      {
        id: "partners",
        title: "Partnerství, která financují produkt",
        context: "Partnerské aktivace, které spolufinancovaly vývoj.",
        chip: "5 partnerských aktivací",
        body: {
          context: "Partnerské aktivace pomáhaly financovat vývoj produktu.",
          result:
            "Věrnostní program s ČSOB, analýzy běhu od Generali Investments, sleva na platební bráně pro držitele karet Mastercard a k tomu projekty s Direct pojišťovnou a index Vinci Construction."
        },
        verify: true,
        links: []
      },
      {
        id: "sportinart",
        title: "E-shop Sport in Art",
        context: "E-shop se sportovním uměním.",
        chip: "Stejný přístup jako u SportID",
        body: {
          context: "Sport in Art je platforma pro umění se sportovní tematikou, s výstavami, magazínem a e-shopem.",
          did: "Produktovou stránku e-shopu jsem vedl stejně jako u SportID, vývoj dodávala agentura Involve."
        },
        verify: true,
        links: []
      },
      {
        id: "ecommerce",
        title: "Kořeny v e-commerce",
        context: "Kde to začalo a kde pořád pomáhám.",
        chip: "Shoptet od roku 2018",
        body: {
          did:
            "Před RAULem jsem tři roky vedl e-shop Koupelnového studia ČERO na Shoptetu, od SEO přes placené reklamy a analytiku až po online komunikaci. Pak jsem založil Marketing Motion a dodával weby, marketing a kampaně pro menší klienty, od návrhu po dodání i rozpočet. Teď pomáhám s rozjezdem nového e-shopu se psími pelechy Explorer Dog.",
          result: "Vím proto, jak moc obchodník ocení nástroj, který mu šetří čas a přivádí návštěvnost."
        },
        links: [{ label: "Explorer Dog", url: "https://www.theexplorerdog.com/" }]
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
          "Napojení SmartEmailingu, Freela a Raynetu na Claude přes MCP. Dashboardy pro management, projekty a PR."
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

    how: {
      chips: [
        "Růst a retence uživatelů",
        "Produkt od nápadu po provoz",
        "Spolupráce s vývojem",
        "Spolupráce se stakeholdery",
        "AI a prototypování",
        "Data a analytika",
        "CRM a lifecycle automatizace",
        "Zákaznická cesta",
        "Věrnostní programy a partnerství",
        "SEO"
      ],
      text:
        "Začínám u problému, ne u funkce. Píšu jasná zadání, rozhoduji podle dat a nebojím se požadavek odmítnout a srozumitelně vysvětlit proč. Každou změnu ověřuji s uživateli i v číslech."
    },

    toolbox: [
      { group: "AI", tools: ["Claude Code", "ChatGPT", "MCP"] },
      { group: "Data", tools: ["GA4", "GTM", "Google Search Console", "SQL (pro reporty)"] },
      { group: "CRM a e-mailing", tools: ["SmartEmailing", "Raynet", "PassMachine"] },
      { group: "Projekty", tools: ["Freelo", "Asana", "Trello"] },
      { group: "E-commerce", tools: ["Shoptet"] },
      { group: "Design", tools: ["Photoshop", "Illustrator", "Adobe XD"] }
    ],

    talks: [
      {
        event: "Czech Online Expo 2026",
        venue: "SmartEmailing Stage, Praha",
        date: "únor 2026",
        title: "Jak jsme navrhli běžecký zážitek od inboxu až po cílovou pásku",
        note: "Zákaznická cesta Běhej lesy.",
        url: "https://pvaexpo.cz/en/event/426"
      },
      {
        event: "Freelo",
        venue: "Veřejný online workshop",
        date: "2026",
        title: "Jak zavést nový projektový nástroj a uspět",
        note: "",
        url: "https://www.freelo.io",
        verify: true
      }
    ],

    education: [
      {
        school: "Univerzita Karlova, Praha",
        dates: { from: 2019, to: 2021 },
        degree: "Mgr. Management tělesné výchovy a sportu",
        thesis: "Multi-level kvantitativní vyhodnocení využití cizinců v českém fotbalu"
      }
    ],

    languages: [
      { name: "Čeština", level: "rodilý mluvčí" },
      { name: "Angličtina", level: "C1" },
      { name: "Němčina", level: "A2" }
    ],
    interests: ["Bouldering", "Běh", "Vaření", "Psychologie a longevity"],

    contact: {
      heading: "Ozvěte se",
      text: "Hledám produktovou nebo growth roli v Praze nebo na dálku. Nejrychleji mě zastihnete e-mailem."
    }
  }
};
