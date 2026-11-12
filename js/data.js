// mes infos, à modifier ici : fr / en côte à côte pour chaque texte

const SITE_DATA = {

  roles: [
    { fr: "Développeuse Full Stack", en: "Full Stack Developer" },
    { fr: "Testeuse QA", en: "QA Tester" },
    { fr: "Chef de Projet", en: "Project Manager" }
  ],

  stats: [
    { value: "4+", label: { fr: "ans d'expérience pro", en: "years of experience" } },
    { value: "3", label: { fr: "métiers : Dev · QA · Chef de projet", en: "roles: Dev · QA · PM" } },
    { value: "40+", label: { fr: "technologies pratiquées", en: "technologies used" } },
    { value: "2", label: { fr: "pays : France & Gabon", en: "countries: France & Gabon" } }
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
      tags: ["Git / GitLab", "Gitflow", "CI/CD", "DevOps", "Docker", "Postman", "Jira Xray", "Confluence", "Scrum", "Power BI (notions)", "JUnit (notions)"]
    },
    {
      title: { fr: "Design & UI/UX", en: "Design & UI/UX" },
      tags: ["Figma", "Photoshop", "Illustrator"]
    },
    {
      title: { fr: "Modélisation", en: "Modeling" },
      tags: ["UML", "Merise"]
    },
    {
      title: { fr: "Éditeurs & IDE", en: "Editors & IDEs" },
      tags: ["PyCharm", "PhpStorm", "VS Code", "Visual Studio", "Eclipse"]
    },
    {
      title: { fr: "Environnements & systèmes", en: "Environments & systems" },
      tags: ["WAMP", "XAMPP", "Linux (Ubuntu)", "PowerShell (notions)"]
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
      name: "Job2Mail",
      status: { label: { fr: "Outil personnel", en: "Personal tool" }, variant: "tool" },
      description: {
        fr: "Outil personnel d'automatisation de candidatures spontanées : recherche d'entreprises par zone et activité, recherche et enrichissement de contacts via API (Hunter.io, Apollo.io), génération de brouillons de mail personnalisés, détection des réponses par IMAP et relances automatiques. Chaque envoi reste validé manuellement avant de partir.",
        en: "Personal tool automating spontaneous job applications: company search by area and industry, contact lookup and enrichment via API (Hunter.io, Apollo.io), personalized email draft generation, IMAP reply detection and automatic follow-ups. Every send stays manually reviewed before going out."
      },
      tags: ["Python", "Flask", "SQLite", "API REST"],
      link: { url: "https://github.com/kndomoutsinga/Job2mail", label: { fr: "Code sur GitHub", en: "Code on GitHub" } }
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
      name: "Cabalou.net",
      image: "img/cabalou.jpg",
      status: { label: { fr: "En ligne", en: "Live" }, variant: "live" },
      description: {
        fr: "Plateforme de réservation d'hébergements pour professionnels, avec un focus location saisonnière en Afrique. Développeuse Front-end : conception, développement et mise en production menés en autonomie.",
        en: "Accommodation booking platform for business travelers, focused on short-term rentals in Africa. Front-end developer: design, development and deployment handled independently."
      },
      tags: ["JavaScript", "Next.js"],
      link: { url: "https://cabalou.net", label: "cabalou.net" }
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

  experience: [
    {
      date: "2024-2025",
      title: { fr: "Développeuse Full Stack (alternance)", en: "Full Stack Developer (work-study)" },
      org: "Bouygues Telecom, Meudon",
      bullets: [
        {
          fr: "Développement back-end (Java/Spring Boot, PHP/Symfony) et front-end (Vue.js) exposé via API REST, pour des applications métiers B2B au sein d'une feature team.",
          en: "Back-end (Java/Spring Boot, PHP/Symfony) and front-end (Vue.js) development exposed via REST API, for B2B business applications within a feature team."
        },
        {
          fr: "Participation aux choix techniques et à l'architecture applicative, en coordination avec les équipes Produit et Développement : priorisation des besoins, arbitrages et respect des délais de sprint.",
          en: "Involved in technical decisions and application architecture, coordinating with the Product and Development teams: prioritizing needs, making trade-offs and keeping to sprint deadlines."
        },
        {
          fr: "Suivi de sprint de bout en bout au sein d'une équipe Scrum : cérémonies agiles (dailies, revues), reporting d'avancement régulier et documentation technique partagée avec l'équipe.",
          en: "End-to-end sprint tracking within a Scrum team: agile ceremonies (daily stand-ups, reviews), regular progress reporting and technical documentation shared with the team."
        },
        {
          fr: "Tests et vérification des livrables avec Postman ; gestion de version Git/GitLab (Gitflow), intégration continue (CI/CD) et conteneurisation via Docker.",
          en: "Testing and verification of deliverables with Postman; version control with Git/GitLab (Gitflow), continuous integration (CI/CD) and containerization with Docker."
        }
      ]
    },
    {
      date: "2024",
      title: { fr: "Développeuse Web E-commerce (stage)", en: "E-commerce Web Developer (internship)" },
      org: "Cesare, Paris",
      bullets: [
        {
          fr: "Conception et développement du site e-commerce Kodamer sous WordPress (thèmes, Elementor), du cadrage des besoins à la mise en ligne.",
          en: "Design and development of the Kodamer e-commerce site on WordPress (themes, Elementor), from requirements framing through to launch."
        },
        {
          fr: "Recette fonctionnelle et optimisation des performances avant mise en production.",
          en: "Functional testing and performance optimization before going live."
        }
      ]
    },
    {
      date: "2019-2023",
      title: { fr: "Développeuse Full Stack", en: "Full Stack Developer" },
      org: "ANAC (Agence Nationale de l'Aviation Civile), Gabon",
      bullets: [
        {
          fr: "Stage de 4 mois transformé en CDI, poste occupé sur plus de 4 ans avec une autonomie croissante.",
          en: "4-month internship converted into a permanent position, held for over 4 years with growing autonomy."
        },
        {
          fr: "Conception et développement full-stack de bout en bout (PHP/Symfony, JavaScript, MySQL/PostgreSQL) d'une application de gestion des demandes et autorisations de circulation aérienne (10 types de documents, 13 types d'autorisations), avec deux interfaces distinctes (ANAC, demandeur externe), du recueil des besoins à la mise en production.",
          en: "End-to-end full-stack design and development (PHP/Symfony, JavaScript, MySQL/PostgreSQL) of an application for managing air traffic authorization requests (10 document types, 13 authorization types), with two distinct interfaces (ANAC, external applicant), from requirements gathering through to production."
        },
        {
          fr: "Plateforme connue en interne sous le nom ADNA (puis e-ADNA pour sa version ouverte aux opérateurs externes), conçue avec la méthode MERISE et une architecture trois-tiers ; les opérateurs aériens (Royal Air Maroc, Air France, Afrijet, etc.) y soumettent directement leurs demandes d'autorisation de survol, atterrissage ou affrètement, sans ressaisie manuelle côté ANAC.",
          en: "Platform known internally as ADNA (later e-ADNA for the version opened to external operators), designed using the MERISE method and a three-tier architecture; airline operators (Royal Air Maroc, Air France, Afrijet, and others) submit their overflight, landing, or charter authorization requests directly through it, removing manual re-entry on the ANAC side."
        },
        {
          fr: "Pilotage du projet au quotidien : planification, reporting régulier auprès du responsable, priorisation des évolutions et amélioration continue à partir des retours des équipes.",
          en: "Day-to-day project management: planning, regular reporting to the manager, prioritizing enhancements and continuous improvement based on team feedback."
        },
        {
          fr: "Maintenance évolutive et corrective en condition opérationnelle : diagnostic, correction d'anomalies, documentation technique et fonctionnelle.",
          en: "Ongoing maintenance and bug fixing in a live operational environment: diagnostics, bug fixes, technical and functional documentation."
        }
      ]
    },
    {
      date: "2019",
      title: { fr: "Analyste programmeur (CDD)", en: "Programmer Analyst (fixed-term contract)" },
      org: "CFAO Technology & Energy, Gabon",
      bullets: [
        {
          fr: "Recueil des besoins et entretiens utilisateurs, puis rédaction du cahier des charges pour une solution de gestion et de suivi des chèques fournisseurs.",
          en: "Requirements gathering and user interviews, followed by writing the specifications for a supplier check management and tracking solution."
        },
        {
          fr: "Conception et développement de la solution (PHP, Laravel, PostgreSQL, JavaScript/AJAX).",
          en: "Design and development of the solution (PHP, Laravel, PostgreSQL, JavaScript/AJAX)."
        }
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
    email: "ndokapris@gmail.com",
    linkedin: "https://www.linkedin.com/in/kaprisky-r%C3%A9kia-ndo-moutsinga-b481ba175/",
    github: "https://github.com/kndomoutsinga"
  }
};

// tous les textes fixes de la page (nav, hero, titres de section...)
const UI_TEXT = {
  fr: {
    nav: { profil: "Profil", competences: "Compétences", projets: "Projets", experience: "Expérience", contact: "Contact" },
    hero: {
      eyebrow: "Développement · Qualité logicielle · Gestion de projet",
      lede: "PHP/Symfony, Laravel, React et Java/Spring Boot au quotidien, avec un vrai passage par les tests logiciels et la gestion de projet pendant mon Master 2. Un profil qui touche à plusieurs métiers de la même chaîne, pas un généraliste au rabais.",
      pillLocation: "France · mobile partout",
      pillStatus: "Ouverte à un poste en CDI",
      btnEmail: "Écrire un email",
      btnLinkedin: "Profil LinkedIn",
      btnGithub: "Code sur GitHub"
    },
    headings: { profil: "Profil", competences: "Boîte à outils", projets: "Projets", experience: "Expérience", formation: "Formation", badges: "Badges & certifications", extras: "Au-delà du code", contact: "Contact" },
    profilParagraphs: [
      "Diplômée d'un Master 2 Conception et Développement de Solutions Informatiques (Insta Paris) après une Licence professionnelle Analyste Programmeur à l'IAI au Gabon, j'ai construit mon parcours des deux côtés du développement : le code, et tout ce qui l'entoure, du test à la mise en production en passant par les spécifications.",
      "Au Gabon, j'ai occupé plusieurs postes en développement et en systèmes/réseaux (CFAO Technology & Energy, Cyberschool Entrepreneuriat, Gabonaise de Chimie), avant plus de 4 ans comme développeuse à l'Agence Nationale de l'Aviation Civile. Je suis ensuite venue en France pour mon Master 2, avec un stage chez Cesare Paris puis une alternance chez Bouygues Telecom.",
      "Le Master 2 m'a aussi formée à la gestion de projet et au test logiciel : je candidate donc aussi bien sur des postes de développement que de Testeuse QA ou de Chargée de Projet, trois façons différentes de tenir la même chaîne de production.",
      "En dehors des missions, je continue à apprendre en marchant : HopColis, la plateforme de crowdshipping que j'ai co-fondée pour le Gabon et la Côte d'Ivoire, reste mon terrain d'expérimentation pour tester de nouvelles technos en conditions réelles."
    ],
    contact: {
      text: "Ouverte à un poste en CDI, mobile partout en France, et à toute opportunité professionnelle où mon profil technique et gestion de projet peut faire la différence. Le plus simple pour échanger : un email ou un message LinkedIn.",
      btnLinkedin: "LinkedIn"
    },
    badges: { verify: "Vérifier le badge" },
    footNote: "Développeuse Full Stack · Testeuse QA · Chef de Projet",
    themeToggleLabel: "Changer de thème",
    langToggleLabel: "Switch to English"
  },
  en: {
    nav: { profil: "About", competences: "Skills", projets: "Projects", experience: "Experience", contact: "Contact" },
    hero: {
      eyebrow: "Development · Software Quality · Project Management",
      lede: "PHP/Symfony, Laravel, React and Java/Spring Boot on a daily basis, with real hands-on experience in software testing and project management during my Master's degree. A profile that spans several roles in the same chain, not a watered-down generalist.",
      pillLocation: "France · open to relocation",
      pillStatus: "Open to full-time positions",
      btnEmail: "Send an email",
      btnLinkedin: "LinkedIn profile",
      btnGithub: "Code on GitHub"
    },
    headings: { profil: "About", competences: "Toolkit", projets: "Projects", experience: "Experience", formation: "Education", badges: "Badges & certifications", extras: "Beyond the code", contact: "Contact" },
    profilParagraphs: [
      "After a Professional Bachelor's degree in Programming Analysis from IAI in Gabon, I earned a Master's degree in IT Solutions Design and Development (Insta Paris). I've built my career on both sides of development: the code itself, and everything around it, from testing and specifications through to deployment.",
      "In Gabon, I held several development and systems/network roles (CFAO Technology & Energy, Cyberschool Entrepreneuriat, Gabonaise de Chimie), before spending over 4 years as a developer at the Agence Nationale de l'Aviation Civile. I then came to France for my Master's degree, with an internship at Cesare Paris followed by a work-study contract at Bouygues Telecom.",
      "My Master's degree also trained me in project management and software testing: I apply for development roles as well as QA Tester or Project Coordinator positions, three different ways of running the same production chain.",
      "Outside of client work, I keep learning by doing: HopColis, the crowdshipping platform I co-founded for Gabon and Côte d'Ivoire, is where I test new technologies under real conditions."
    ],
    contact: {
      text: "Open to full-time positions, willing to relocate anywhere in France, and to any professional opportunity where my technical and project-management background can add value. The easiest way to reach me: email or a LinkedIn message.",
      btnLinkedin: "LinkedIn"
    },
    badges: { verify: "Verify badge" },
    footNote: "Full Stack Developer · QA Tester · Project Manager",
    themeToggleLabel: "Toggle theme",
    langToggleLabel: "Passer en français"
  }
};
