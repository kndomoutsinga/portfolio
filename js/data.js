// mes infos, à modifier ici : fr / en côte à côte pour chaque texte

const SITE_DATA = {

  roles: [
    { fr: "Développeuse Full Stack", en: "Full Stack Developer" },
    { fr: "Technicienne Support IT", en: "IT Support Technician" },
    { fr: "Testeuse QA", en: "QA Tester" },
    { fr: "Cheffe de Projet", en: "Project Manager" }
  ],

  stats: [
    { value: "6+", label: { fr: "ans d'expérience pro", en: "years of experience" } },
    { value: "4", label: { fr: "métiers complémentaires", en: "complementary roles" } },
    { value: "40+", label: { fr: "technologies pratiquées", en: "technologies used" } },
    { value: "2", label: { fr: "pays : France & Gabon", en: "countries: France & Gabon" } }
  ],

  // les 4 métiers, avec ce que je fais concrètement dans chacun
  domaines: [
    {
      icon: "</>",
      key: "dev",
      title: { fr: "Développement", en: "Development" },
      summary: {
        fr: "Des applications web métier, du besoin à la mise en production.",
        en: "Business web applications, from requirements to production."
      },
      points: [
        { fr: "Back-end : PHP, Symfony, Laravel, Java", en: "Back-end: PHP, Symfony, Laravel, Java" },
        { fr: "Front-end : React, Next.js, Vue.js", en: "Front-end: React, Next.js, Vue.js" },
        { fr: "En production : ADNA, HopColis, Cabalou.net", en: "In production: ADNA, HopColis, Cabalou.net" }
      ]
    },
    {
      icon: "IT",
      key: "support",
      title: { fr: "Support IT", en: "IT Support" },
      summary: {
        fr: "Un poste et un utilisateur prêts à travailler, et qui le restent.",
        en: "A workstation and a user ready to work, and staying that way."
      },
      points: [
        { fr: "Support aux utilisateurs et suivi des tickets", en: "User support and ticket tracking" },
        { fr: "Gestion du parc, installation de postes, Microsoft 365", en: "Device fleet management, workstation setup, Microsoft 365" },
        { fr: "Comptes, antivirus, réseau de base, prise en main à distance", en: "Accounts, antivirus, basic networking, remote assistance" }
      ]
    },
    {
      icon: "QA",
      key: "test",
      title: { fr: "Tests & qualité", en: "Testing & QA" },
      summary: {
        fr: "Vérifier avant la mise en production, avec des cas de test écrits.",
        en: "Verifying before go-live, with written test cases."
      },
      points: [
        { fr: "Tests manuels, recette et non-régression", en: "Manual, acceptance and regression testing" },
        { fr: "Tests d'API avec Postman, anomalies dans Jira Xray", en: "API testing with Postman, defects in Jira Xray" },
        { fr: "Plans et cas de test rédigés dans Jira", en: "Test plans and test cases written in Jira" },
        { fr: "Reporting qualité, tests en continu avec les développeurs", en: "Quality reporting, continuous testing alongside developers" }
      ]
    },
    {
      icon: "PM",
      key: "pm",
      title: { fr: "Gestion de projet", en: "Project management" },
      summary: {
        fr: "Cadrer, planifier et tenir les délais, en agile comme en classique.",
        en: "Scoping, planning and meeting deadlines, in agile and traditional projects."
      },
      points: [
        { fr: "Cadrage, spécifications, planning, comités de pilotage", en: "Scoping, specifications, planning, steering committees" },
        { fr: "Scrum chez Bouygues Telecom : backlog, user stories, estimations", en: "Scrum at Bouygues Telecom: backlog, user stories, estimations" },
        { fr: "Pilotage d'un projet applicatif à l'ANAC", en: "Managing an application project at ANAC" },
        { fr: "Badges PMI : prédictif et agile", en: "PMI badges: predictive and agile" }
      ]
    }
  ],

  toolkit: [
    {
      title: { fr: "Back-end", en: "Back-end" },
      tags: ["PHP", "Symfony", "Laravel", "Java", "Spring Boot", "Node.js", "Express.js", "Python", "Django", "C++ (notions)"]
    },
    {
      title: { fr: "Front-end & mobile", en: "Front-end & mobile" },
      tags: ["JavaScript", "TypeScript", "React", "Next.js", "Angular", "React Native", "Flutter", "Tailwind CSS", "WordPress"]
    },
    {
      title: { fr: "Bases de données", en: "Databases" },
      tags: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "MariaDB", "Cassandra"]
    },
    {
      title: { fr: "Outils & méthodes", en: "Tools & methods" },
      tags: ["Git / GitLab", "Gitflow", "CI/CD", "DevOps", "Docker", "Confluence", "Scrum", "Power BI (notions)"]
    },
    {
      title: { fr: "Support IT & postes de travail", en: "IT support & workstations" },
      tags: ["Microsoft 365", "Installation de postes", "Comptes utilisateurs", "Antivirus", "Gestion de parc", "Ticketing", "Windows", "Linux (Ubuntu)", "PowerShell (notions)"]
    },
    {
      title: { fr: "Tests & qualité", en: "Testing & quality" },
      tags: ["Jira Xray", "Postman", "Plans de test", "Recette fonctionnelle", "JUnit (notions)"]
    },
    {
      title: { fr: "IA & automatisation", en: "AI & automation" },
      tags: ["IA générative", "Prompt engineering", "API Claude, Gemini, Groq, Mistral", "RAG", "Agents IA", "MCP", "Ollama", "Node-RED", "Google Apps Script", "GitHub Copilot", "Claude Code", "Machine learning (notions)"]
    },
    {
      title: { fr: "Design & modélisation", en: "Design & modeling" },
      tags: ["Figma", "Photoshop", "Illustrator", "UML", "Merise"]
    },
    {
      title: { fr: "Environnements & éditeurs", en: "Environments & editors" },
      tags: ["VS Code", "PhpStorm", "PyCharm", "Visual Studio", "Eclipse", "WAMP", "XAMPP"]
    },
    {
      title: { fr: "Bureautique & gestion de projet", en: "Office & PM tools" },
      tags: ["Word", "Excel", "PowerPoint", "Access", "Publisher", "Visio", "Microsoft Teams", "MS Project"]
    }
  ],

  projects: [
    {
      name: "HopColis",
      image: "img/hopcolis.jpg",
      status: { label: { fr: "Bêta en ligne", en: "Beta live" }, variant: "live" },
      description: {
        fr: "Co-fondatrice d'une plateforme de crowdshipping ciblant le Gabon et la Côte d'Ivoire, avec intégration de moyens de paiement mobile (Mobile Money).",
        en: "Co-founder of a crowdshipping platform targeting Gabon and Côte d'Ivoire, with mobile payment integration (Mobile Money)."
      },
      tags: ["Next.js", "JavaScript", "Tailwind CSS", "React Native", "Flutter", "Django"],
      link: { url: "https://beta.hopcolis.com", label: "beta.hopcolis.com" }
    },
    {
      name: "ADNA / e-ADNA",
      status: { label: { fr: "Projet en entreprise", en: "Company project" }, variant: "pro" },
      description: {
        fr: "La plateforme de l'ANAC (Gabon) pour les demandes et autorisations de circulation aérienne, que j'ai conçue et développée de bout en bout. Elle a remplacé les dossiers papier et les fichiers Excel, et les compagnies aériennes (Royal Air Maroc, Air France, Afrijet…) y déposent leurs demandes en ligne. Outil interne, le code n'est pas public.",
        en: "ANAC's (Gabon) platform for air traffic requests and authorizations, which I designed and built end to end. It replaced paper files and Excel sheets, and airlines (Royal Air Maroc, Air France, Afrijet…) submit their requests online. Internal tool, the code is not public."
      },
      tags: ["PHP", "Symfony", "JavaScript", "MySQL", "PostgreSQL"]
    },
    {
      name: "Job2Mail",
      status: { label: { fr: "Outil personnel", en: "Personal tool" }, variant: "tool" },
      description: {
        fr: "Outil personnel d'automatisation de candidatures spontanées : recherche d'entreprises par zone et activité, recherche et enrichissement de contacts via API (Hunter.io, Apollo.io), génération de brouillons de mail personnalisés, détection des réponses par IMAP et relances automatiques. Chaque envoi reste validé manuellement avant de partir. Plus de 100 entreprises analysées et plus de 20 mails personnalisés générés.",
        en: "Personal tool automating spontaneous job applications: company search by area and industry, contact lookup and enrichment via API (Hunter.io, Apollo.io), personalized email draft generation, IMAP reply detection and automatic follow-ups. Every send stays manually reviewed before going out. More than 100 companies analyzed and more than 20 personalized emails generated."
      },
      tags: ["Python", "Flask", "SQLite", "API REST"],
      link: { url: "https://github.com/kndomoutsinga/Job2mail", label: { fr: "Code sur GitHub", en: "Code on GitHub" } }
    },
    {
      name: "CVATS",
      status: { label: { fr: "Outil personnel", en: "Personal tool" }, variant: "tool" },
      description: {
        fr: "Outil personnel qui adapte mon CV à chaque offre d'emploi : lecture de l'offre, choix des missions et des compétences à mettre en avant, génération du CV et de la lettre. Un catalogue de compétences vérifiées empêche d'écrire un fait faux, et plusieurs moteurs d'IA se relaient en cas de panne. Plus de 250 CV adaptés à des offres.",
        en: "Personal tool that tailors my CV to each job offer: it reads the offer, picks the missions and skills to highlight, and generates the CV and cover letter. A catalog of verified skills prevents writing anything false, and several AI engines take over from one another if one fails. More than 250 CVs tailored to job offers."
      },
      tags: ["Python", "Flask", "Prompt engineering", "API d'IA"]
    },
    {
      name: "Suivi de candidatures",
      status: { label: { fr: "Outil personnel", en: "Personal tool" }, variant: "tool" },
      description: {
        fr: "API REST développée en Laravel pour centraliser et suivre l'avancement de mes candidatures pendant ma recherche d'emploi.",
        en: "REST API built with Laravel to centralize and track my job applications during my job search."
      },
      tags: ["Laravel", "PHP"],
      link: { url: "https://github.com/kndomoutsinga/suivi-candidatures-api", label: { fr: "Code sur GitHub", en: "Code on GitHub" } }
    },
    {
      name: "Radar Emploi Dakar",
      status: { label: { fr: "En ligne", en: "Live" }, variant: "live" },
      description: {
        fr: "Une page qui rassemble chaque jour des offres d'emploi au Sénégal. La mise à jour tourne toute seule avec GitHub Actions et le site est hébergé gratuitement sur GitHub Pages.",
        en: "A page that gathers job offers in Senegal every day. Updates run on their own with GitHub Actions and the site is hosted for free on GitHub Pages."
      },
      tags: ["Python", "GitHub Actions", "GitHub Pages"],
      link: { url: "https://kndomoutsinga.github.io/emplois-dakar/", label: { fr: "Voir le site", en: "Visit the site" } }
    },
    {
      name: "Mes applis de révision",
      status: { label: { fr: "En ligne", en: "Live" }, variant: "live" },
      description: {
        fr: "Deux applications que j'utilise moi-même : l'une pour apprendre l'anglais pas à pas, l'autre pour réviser les technologies du développement. Elles s'installent sur téléphone et tablette et marchent hors ligne.",
        en: "Two apps I use myself: one to learn English step by step, the other to review development technologies. They install on phone and tablet and work offline."
      },
      tags: ["HTML", "CSS", "JavaScript"],
      link: { url: "https://kndomoutsinga.github.io/mes-applis/", label: { fr: "Voir les applis", en: "Open the apps" } }
    },
    {
      name: "Cabalou.net",
      image: "img/cabalou.jpg",
      status: { label: { fr: "En ligne", en: "Live" }, variant: "live" },
      description: {
        fr: "Plateforme de réservation d'hébergements pour professionnels, avec un focus location saisonnière en Afrique. Développeuse Front-end : conception, développement et mise en production menés en autonomie.",
        en: "Accommodation booking platform for business travelers, focused on short-term rentals in Africa. Front-end developer: design, development and deployment handled independently."
      },
      tags: ["JavaScript", "Next.js"],
      link: { url: "https://cabalou.net", label: "cabalou.net" }
    },
    {
      name: "Tontines",
      status: { label: { fr: "En construction", en: "In progress" }, variant: "wip" },
      description: {
        fr: "Une application pour suivre une tontine en toute transparence, pensée pour le Gabon et la diaspora : membres, ordre de passage, cotisations avec preuve de paiement Mobile Money et historique visible par tous. L'application suit l'argent sans jamais le faire passer par elle.",
        en: "An app to track a tontine (rotating savings group) transparently, built for Gabon and its diaspora: members, payout order, contributions with Mobile Money proof of payment and a history everyone can see. The app tracks the money without ever handling it."
      },
      tags: ["Angular", "Symfony", "API Platform", "PostgreSQL", "Docker"]
    }
  ],

  certifications: [
    {
      name: "Fundamentals of Predictive Project Management",
      issuer: "PMI",
      date: "09/2026",
      image: "https://images.credly.com/images/37f7183c-9a25-4c72-916d-0c21572f5875/linkedin_thumb_image.png",
      link: "https://www.credly.com/badges/00c7ac0a-c2a8-4372-9e71-064441112cea/public_url"
    },
    {
      name: "Fundamentals of Agile Project Management",
      issuer: "PMI",
      date: "09/2026",
      image: "https://images.credly.com/images/2677386a-c65f-4d4d-89f2-5b0babbc77d2/linkedin_thumb_KickoffAgileBadge.png",
      link: "https://www.credly.com/badges/7b082d64-cd6e-4e3d-87da-e16a36593fbd/public_url"
    }
  ],

  // étiquettes affichées devant chaque ligne d'expérience, et boutons de filtre
  tags: {
    dev: { fr: "Dev", en: "Dev" },
    support: { fr: "Support", en: "Support" },
    test: { fr: "Test", en: "Test" },
    pm: { fr: "Projet", en: "Project" }
  },

  experience: [
    {
      date: "2024-2025",
      title: { fr: "Développeuse Full Stack (alternance)", en: "Full Stack Developer (work-study)" },
      org: "Bouygues Telecom, Meudon",
      bullets: [
        { tag: "dev",
          fr: "Développement back-end (Java/Spring Boot, PHP/Symfony) et front-end exposé via API REST : plus de 15 fonctionnalités livrées sur des applications métiers B2B utilisées par plus de 500 personnes, en feature team.",
          en: "Back-end (Java/Spring Boot, PHP/Symfony) and front-end development exposed via REST API: more than 15 features delivered on B2B business applications used by more than 500 people, in a feature team." },
        { tag: "dev",
          fr: "Git/GitLab (Gitflow), revues de code, intégration continue (CI/CD), Docker et contrôle de la qualité du code avec SonarQube.",
          en: "Git/GitLab (Gitflow), code reviews, continuous integration (CI/CD), Docker and code quality checks with SonarQube." },
        { tag: "pm",
          fr: "Équipe Scrum avec Jira et Confluence, plus de 6 sprints : affinage du backlog, estimations en points, sprint reviews, rédaction de user stories. Plus de 60 tickets Jira traités (évolutions et anomalies), livrés dans les délais prévus.",
          en: "Scrum team with Jira and Confluence, over 6 sprints: backlog refinement, point estimates, sprint reviews, user story writing. More than 60 Jira tickets handled (enhancements and defects), delivered on schedule." },
        { tag: "pm",
          fr: "Cadrage des besoins avec les auteurs des tickets : analyse d'impact, chiffrage, suivi des risques et des délais de sprint.",
          en: "Requirements scoping with ticket authors: impact analysis, estimates, risk tracking and sprint deadlines." },
        { tag: "test",
          fr: "Tests d'API avec Postman, anomalies suivies dans Jira Xray, tests manuels, de non-régression et d'intégration avec le testeur de l'équipe.",
          en: "API testing with Postman, defects tracked in Jira Xray, manual, regression and integration testing with the team's tester." },
        { tag: "support",
          fr: "Traitement des demandes via un outil de tickets : suivi, priorisation, clôture et reporting des délais.",
          en: "Handling requests through a ticketing tool: tracking, prioritization, closing and deadline reporting." }
      ]
    },
    {
      date: "2024",
      title: { fr: "Développeuse Web E-commerce (stage)", en: "E-commerce Web Developer (internship)" },
      org: "Cesare, Paris",
      bullets: [
        { tag: "dev",
          fr: "Amélioration du site e-commerce Kodamer (WordPress, WooCommerce) en PHP et CSS : un catalogue de plus de 50 produits.",
          en: "Improvement of the Kodamer e-commerce site (WordPress, WooCommerce) in PHP and CSS: a catalog of more than 50 products." },
        { tag: "pm",
          fr: "Organisation en méthode Scrum avec Jira et Confluence : planning, cérémonies agiles, suivi de l'avancement.",
          en: "Scrum organization with Jira and Confluence: planning, agile ceremonies, progress tracking." },
        { tag: "test",
          fr: "Recette fonctionnelle : plus de 5 scénarios du parcours d'achat vérifiés (carte bancaire, PayPal, paiement à la livraison), suivi des anomalies dans Jira.",
          en: "Functional testing: more than 5 purchase-journey scenarios checked (card, PayPal, cash on delivery), defect tracking in Jira." }
      ]
    },
    {
      date: "2019-2023",
      title: { fr: "Développeuse Full Stack", en: "Full Stack Developer" },
      org: "ANAC (Agence Nationale de l'Aviation Civile), Gabon",
      bullets: [
        { tag: "dev",
          fr: "Stage de 4 mois transformé en CDI : poste occupé pendant plus de 4 ans, avec une autonomie croissante.",
          en: "4-month internship converted into a permanent position, held for over 4 years with growing autonomy." },
        { tag: "dev",
          fr: "Conception et développement de bout en bout de la plateforme ADNA (puis e-ADNA, ouverte aux opérateurs externes) : gestion des demandes et autorisations de circulation aérienne, en PHP/Symfony, JavaScript et MySQL/PostgreSQL.",
          en: "End-to-end design and development of the ADNA platform (later e-ADNA, opened to external operators): management of air traffic requests and authorizations, in PHP/Symfony, JavaScript and MySQL/PostgreSQL." },
        { tag: "dev",
          fr: "10 types de documents, 13 types d'autorisations, deux interfaces, méthode MERISE et architecture trois-tiers. Les opérateurs aériens (Royal Air Maroc, Air France, Afrijet, etc.) peuvent déposer leurs demandes en ligne.",
          en: "10 document types, 13 authorization types, two interfaces, MERISE method and three-tier architecture. Airline operators (Royal Air Maroc, Air France, Afrijet, and others) can submit their requests online." },
        { tag: "dev",
          fr: "Remplacement du suivi sur dossiers papier et fichiers Excel : suivi de l'état de chaque demande, moins d'erreurs de saisie, traitement plus rapide, documents générés automatiquement et archivage numérique, pour plus de 50 demandes par mois.",
          en: "Replacement of paper files and Excel sheets: status tracking for every request, fewer input errors, faster processing, automatically generated documents and digital archiving, for more than 50 requests a month." },
        { tag: "pm",
          fr: "Pilotage du projet au quotidien : ateliers avec les utilisateurs, spécifications, planning (MS Project, Confluence), reporting auprès du responsable et priorisation des évolutions.",
          en: "Day-to-day project management: workshops with users, specifications, planning (MS Project, Confluence), reporting to the manager and prioritizing enhancements." },
        { tag: "support",
          fr: "Support aux utilisateurs de l'agence : demandes et incidents suivis dans l'outil de tickets, gestion et inventaire du parc, diagnostic et réparation du matériel.",
          en: "Support for the agency's users: requests and incidents tracked in the ticketing tool, device fleet management and inventory, hardware diagnosis and repair." },
        { tag: "support",
          fr: "Installation de postes neufs (comptes utilisateurs, antivirus, Windows et Linux), Microsoft 365, réseau de base et prise en main à distance.",
          en: "Setting up new workstations (user accounts, antivirus, Windows and Linux), Microsoft 365, basic networking and remote assistance." },
        { tag: "test",
          fr: "Tests manuels, recette fonctionnelle et tests de non-régression ; tests d'API avec Postman, anomalies suivies dans Jira Xray.",
          en: "Manual testing, functional acceptance and regression testing; API testing with Postman, defects tracked in Jira Xray." }
      ]
    },
    {
      date: "2019",
      title: { fr: "Analyste programmeur (CDD)", en: "Programmer Analyst (fixed-term contract)" },
      org: "CFAO Technology & Energy, Gabon",
      bullets: [
        { tag: "pm",
          fr: "Recueil des besoins, ateliers et entretiens avec les utilisateurs, puis rédaction du cahier des charges d'une solution de gestion et de suivi des chèques fournisseurs.",
          en: "Requirements gathering, workshops and interviews with users, followed by writing the specifications for a supplier check management and tracking solution." },
        { tag: "dev",
          fr: "Conception et développement de la solution (PHP, Laravel, MySQL, JavaScript/AJAX), en binôme, sur 4 mois : une application web qui remplace le suivi sur papier et Excel de plus de 50 chèques par mois.",
          en: "Design and development of the solution (PHP, Laravel, MySQL, JavaScript/AJAX), in a pair, over 4 months: a web application replacing paper and Excel tracking of more than 50 checks a month." },
        { tag: "dev",
          fr: "Alertes par e-mail (échéance proche, chèque en retard, changement de statut, chèque non retiré) et statistiques de suivi par bénéficiaire, période, montant et statut.",
          en: "E-mail alerts (due soon, overdue, status change, uncollected check) and tracking statistics by payee, period, amount and status." },
        { tag: "pm",
          fr: "Suivi du planning, des jalons et du budget, documentation du projet, reportings et comités de pilotage.",
          en: "Tracking of planning, milestones and budget, project documentation, reporting and steering committees." },
        { tag: "support",
          fr: "Support aux utilisateurs et gestion du parc : hotline, assistance sur site, installation de postes et de Microsoft 365, comptes utilisateurs, réseau, sauvegardes.",
          en: "User support and device fleet management: hotline, on-site assistance, workstation and Microsoft 365 setup, user accounts, network, backups." },
        { tag: "test",
          fr: "Recette avec les utilisateurs et tests manuels, requêtes SQL de vérification des données.",
          en: "User acceptance testing and manual testing, SQL queries to check data." }
      ]
    }
  ],

  formation: [
    {
      title: { fr: "Master 2 en Conception et Développement de Solutions Informatiques", en: "Master's Degree in IT Solutions Design & Development" },
      org: "Insta Paris"
    },
    {
      title: { fr: "Licence professionnelle Analyste Programmeur", en: "Professional Bachelor's Degree in Programming Analysis" },
      org: "IAI, Gabon"
    }
  ],

  extras: [
    {
      title: { fr: "Langues", en: "Languages" },
      tags: [
        { fr: "Français (natif)", en: "French (native)" },
        { fr: "Anglais (professionnel)", en: "English (professional)" }
      ]
    },
    {
      title: { fr: "Atouts", en: "Strengths" },
      tags: [
        { fr: "Autonomie", en: "Autonomy" },
        { fr: "Adaptabilité", en: "Adaptability" },
        { fr: "Esprit d'équipe", en: "Team spirit" },
        { fr: "Rigueur", en: "Rigor" }
      ]
    },
    {
      title: { fr: "Loisirs", en: "Interests" },
      tags: [
        { fr: "Volley-ball", en: "Volleyball" },
        { fr: "Nature & découverte", en: "Nature & exploring" },
        { fr: "Voyages", en: "Travel" },
        { fr: "Cuisine", en: "Cooking" }
      ]
    }
  ],

  contact: {
    email: "ndorekia@gmail.com",
    linkedin: "https://www.linkedin.com/in/kaprisky-r%C3%A9kia-ndo-moutsinga-b481ba175/",
    github: "https://github.com/kndomoutsinga"
  }
};

// tous les textes fixes de la page (nav, hero, titres de section...)
const UI_TEXT = {
  fr: {
    nav: { profil: "À propos", domaines: "Métiers", competences: "Compétences", projets: "Projets", experience: "Expérience", contact: "Contact" },
    hero: {
      eyebrow: "Développement · Support IT · Tests · Gestion de projet",
      lede: "Je construis des applications web utiles, du besoin jusqu'à la mise en production. Je pratique aussi le support aux utilisateurs, le test et la gestion de projet. Ce qui compte pour moi : un code clair que d'autres peuvent reprendre, des tests avant chaque livraison, et des utilisateurs qu'on écoute vraiment.",
      pillLocation: "France · mobile partout",
      pillStatus: "Ouverte à un poste en CDI",
      btnEmail: "Écrire un email",
      btnLinkedin: "Profil LinkedIn",
      btnGithub: "Code sur GitHub"
    },
    headings: { profil: "Qui suis-je ?", domaines: "Quatre métiers, une même chaîne", competences: "Boîte à outils", projets: "Projets", experience: "Expérience", filterAll: "Tout", formation: "Formation", badges: "Badges & certifications", extras: "Au-delà du code", contact: "Travaillons ensemble" },
    profilParagraphs: [
      "Ce qui me plaît dans ce métier, c'est de partir d'un vrai besoin, celui d'un agent, d'un client ou d'une équipe, et d'en faire un outil qu'on ouvre tous les jours sans y penser.",
      "À l'ANAC, au Gabon, j'ai conçu ADNA, la plateforme qui a remplacé les dossiers papier pour les autorisations de circulation aérienne. J'ai mené ce projet des ateliers avec les utilisateurs jusqu'à la mise en production, puis je l'ai fait évoluer pendant plus de 4 ans. Chez Bouygues Telecom, en alternance, j'ai appris à livrer en équipe Scrum, sprint après sprint.",
      "En dehors du travail, je code des outils pour mon propre quotidien : préparer mes candidatures, réviser l'anglais, rassembler des offres d'emploi. C'est souvent là que j'essaie ce que je viens d'apprendre."
    ],
    contact: {
      text: "Je cherche un poste en CDI, partout en France. Une offre, un projet ou simplement une question ? Écrivez-moi par email ou sur LinkedIn, je serai ravie d'en parler.",
      btnLinkedin: "LinkedIn"
    },
    badges: { verify: "Vérifier le badge" },
    footNote: "Développeuse Full Stack · Support IT · Testeuse QA · Cheffe de Projet",
    themeToggleLabel: "Changer de thème",
    langToggleLabel: "Switch to English"
  },
  en: {
    nav: { profil: "About", domaines: "Roles", competences: "Skills", projets: "Projects", experience: "Experience", contact: "Contact" },
    hero: {
      eyebrow: "Development · IT Support · Testing · Project Management",
      lede: "I build useful web applications, from requirements to production. I also work in user support, testing and project management. What matters to me: clear code others can pick up, tests before every release, and users who are truly listened to.",
      pillLocation: "France · open to relocation",
      pillStatus: "Open to full-time positions",
      btnEmail: "Send an email",
      btnLinkedin: "LinkedIn profile",
      btnGithub: "Code on GitHub"
    },
    headings: { profil: "Who am I?", domaines: "Four roles, one chain", competences: "Toolkit", projets: "Projects", experience: "Experience", formation: "Education", badges: "Badges & certifications", extras: "Beyond the code", contact: "Let's work together" },
    profilParagraphs: [
      "What I enjoy in this job is starting from a real need, an agent's, a client's or a team's, and turning it into a tool people open every day without thinking about it.",
      "At ANAC, in Gabon, I designed ADNA, the platform that replaced paper files for air traffic authorizations. I led the project from user workshops to production, then kept improving it for over 4 years. At Bouygues Telecom, as a work-study developer, I learned to deliver in a Scrum team, sprint after sprint.",
      "Outside work, I code tools for my own daily life: preparing my job applications, practicing English, gathering job offers. That is often where I try out what I have just learned."
    ],
    contact: {
      text: "I am looking for a full-time position, anywhere in France. A job offer, a project or just a question? Write to me by email or on LinkedIn, I will be glad to talk.",
      btnLinkedin: "LinkedIn"
    },
    badges: { verify: "Verify badge" },
    footNote: "Full Stack Developer · IT Support · QA Tester · Project Manager",
    themeToggleLabel: "Toggle theme",
    langToggleLabel: "Passer en français"
  }
};
