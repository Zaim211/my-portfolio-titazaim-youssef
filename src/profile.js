export const copy = {
  fr: {
    nav: [['about', 'À propos'], ['projects', 'Projets'], ['experience', 'Expérience'], ['skills', 'Compétences'], ['education', 'Formation'], ['contact', 'Contact ↗']],
    skip: 'Aller au contenu', home: 'Youssef Titazaim, accueil', menu: 'Menu', close: 'Fermer',
    role: 'DÉVELOPPEUR FULL STACK & MOBILE', title: 'Je suis Youssef,', titleMiddle: 'développeur full stack.', titleEnd: 'Prêt à livrer votre prochain produit.',
    intro: 'Mon parcours vient de l’efficacité énergétique et des énergies renouvelables. Aujourd’hui, je conçois et livre des applications web et mobiles avec React, React Native et Node.js : un CRM avec agent IA, une application wellness gamifiée, une plateforme eCommerce.',
    availability: 'Disponible immédiatement', location: 'Marrakech, Maroc · Remote ou présentiel', years: 'Plus de 3 ans d’expérience', view: 'Voir les projets ↘', contact: 'Me contacter ↗',
    aboutLabel: '01 / À PROPOS', aboutTitle: 'La vue d’ensemble.', aboutSubtitle: 'Le souci du détail.',
    about: 'Mon parcours a commencé par une licence professionnelle en efficacité énergétique et énergies renouvelables. Je me suis ensuite réorienté vers l’ingénierie logicielle et je livre depuis des produits web et mobiles pour des startups et des clients freelance.',
    approach: 'J’aime avoir la vue d’ensemble d’un produit, du modèle de données à l’écran entre les mains de l’utilisateur.',
    personalLabel: '02 / PROJETS PERSONNELS', personalTitle: 'Des idées concrètes.', personalSubtitle: 'Des produits en ligne.', personalIntro: 'Trois plateformes personnelles, conçues pour répondre à des besoins du quotidien.', visit: 'Découvrir le projet', newTab: 's’ouvre dans un nouvel onglet',
    clientsLabel: 'PROJETS CLIENTS & MOBILE', clientsTitle: 'Du besoin à la livraison.', clientsIntro: 'Applications livrées en freelance et projet mobile personnel. Les projets clients sont présentés sans données privées.',
    experienceLabel: '03 / EXPÉRIENCE', experienceTitle: 'Construire. Livrer.', experienceSubtitle: 'Faire avancer le produit.',
    skillsLabel: '04 / COMPÉTENCES', skillsTitle: 'Du premier écran', skillsSubtitle: 'à la mise en production.',
    educationLabel: '05 / FORMATION', educationTitle: 'Des bases solides.', educationSubtitle: 'L’envie d’apprendre.', certTitle: 'Certifications', certificate: 'Voir le certificat ↗',
    languageTitle: 'Langues', languages: [['Arabe', 'Langue maternelle'], ['Français', 'Courant (B2+)'], ['Anglais', 'Courant (B2+)']],
    experiments: 'Plus de projets', experimentNote: 'Premiers projets & expérimentations +', source: 'Voir le code ↗', top: 'Retour en haut ↑', footerLocation: 'Marrakech, Maroc',
  },
  en: {
    nav: [['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact ↗']],
    skip: 'Skip to content', home: 'Youssef Titazaim, home', menu: 'Menu', close: 'Close',
    role: 'FULL-STACK & MOBILE DEVELOPER', title: 'I’m Youssef,', titleMiddle: 'a full-stack developer.', titleEnd: 'Ready to deliver your next product.',
    intro: 'My background is in energy efficiency and renewable energy. Today, I design and deliver web and mobile applications with React, React Native and Node.js: a CRM with an AI agent, a gamified wellness app and an eCommerce platform.',
    availability: 'Available immediately', location: 'Marrakech, Morocco · Remote or on-site', years: '3+ years of experience', view: 'Explore my projects ↘', contact: 'Get in touch ↗',
    aboutLabel: '01 / ABOUT', aboutTitle: 'The bigger picture.', aboutSubtitle: 'The finer details.',
    about: 'My journey started with a professional bachelor’s degree in energy efficiency and renewable energy. I then transitioned into software engineering and have been delivering web and mobile products for startups and freelance clients.',
    approach: 'I enjoy seeing a product as a whole, from its data model to the screen in the user’s hands.',
    personalLabel: '02 / PERSONAL PROJECTS', personalTitle: 'Built with purpose.', personalSubtitle: 'Live in the real world.', personalIntro: 'Three personal platforms, each solving a different everyday problem.', visit: 'Visit live project', newTab: 'opens in a new tab',
    clientsLabel: 'CLIENT & MOBILE PROJECTS', clientsTitle: 'From brief to delivery.', clientsIntro: 'Freelance applications and a personal mobile project. Client projects are presented without private data.',
    experienceLabel: '03 / EXPERIENCE', experienceTitle: 'Build. Deliver.', experienceSubtitle: 'Move the product forward.',
    skillsLabel: '04 / SKILLS', skillsTitle: 'From the first screen', skillsSubtitle: 'to production.',
    educationLabel: '05 / EDUCATION', educationTitle: 'Strong foundations.', educationSubtitle: 'Always learning.', certTitle: 'Certifications', certificate: 'View certificate ↗',
    languageTitle: 'Languages', languages: [['Arabic', 'Native'], ['French', 'Fluent (B2+)'], ['English', 'Fluent (B2+)']],
    experiments: 'More from the workshop', experimentNote: 'Earlier projects & experiments +', source: 'View source ↗', top: 'Back to top ↑', footerLocation: 'Marrakech, Morocco',
  },
};

export const products = [
  { name: 'SalonBook', image: 'salonbook', url: 'https://salonbookmorocco.beauty', accent: '#efc1ad',
    fr: { category: 'BEAUTÉ & RÉSERVATIONS', description: 'Découvrez les professionnels de la beauté au Maroc et réservez votre prochain rendez-vous. Un espace dédié aux salons et à leurs clients.', tags: ['Découverte de salons', 'Rendez-vous', 'Espace professionnel'] },
    en: { category: 'BEAUTY & BOOKINGS', description: 'Discover beauty professionals in Morocco and book your next appointment. A dedicated workspace for salons and their clients.', tags: ['Salon discovery', 'Appointments', 'Professional workspace'] } },
  { name: 'Devisio', image: 'devisio', url: 'https://devisio.space', accent: '#adcaf9',
    fr: { category: 'GESTION & PRODUCTIVITÉ', description: 'Créez des devis et des factures, organisez vos clients et simplifiez les tâches administratives du quotidien dans un seul espace.', tags: ['Devis & factures', 'Gestion clients', 'Outils de gestion'] },
    en: { category: 'BUSINESS & PRODUCTIVITY', description: 'Create quotes and invoices, organize client information and simplify everyday business paperwork in one workspace.', tags: ['Quotes & invoices', 'Client management', 'Business tools'] } },
  { name: 'PadelMatch Maroc', image: 'padelmatch', url: 'https://padelmatchmaroc.online', accent: '#d1f49b',
    fr: { category: 'SPORT & COMMUNAUTÉ', description: 'Trouvez des partenaires de padel, découvrez les clubs et demandez une réservation de terrain à travers le Maroc. Plus de jeu, plus de rencontres.', tags: ['Communauté de joueurs', 'Réservation de terrains', 'Espace club'] },
    en: { category: 'SPORT & COMMUNITY', description: 'Find padel partners, discover clubs and request court bookings across Morocco. More time playing, more people to play with.', tags: ['Player community', 'Court bookings', 'Club dashboard'] } },
];

export const deliveryProjects = [
  { stack: ['React Native', 'Expo', 'Node.js', 'MongoDB', 'Firebase'], fr: { title: 'Application mobile wellness', duration: '4 mois · Projet client', description: 'Application cross-platform iOS et Android utilisée quotidiennement par les utilisateurs du client. Gamification (points, streaks, badges), notifications push Firebase et APIs REST de gestion des utilisateurs.' }, en: { title: 'Wellness mobile application', duration: '4 months · Client project', description: 'A cross-platform iOS and Android application used daily by the client’s users. Gamification with points, streaks and badges, Firebase push notifications and REST APIs for user management.' } },
  { stack: ['React', 'Node.js', 'MongoDB', 'Redis'], fr: { title: 'CRM B2B sur mesure', duration: '4 mois · Projet client', description: 'Suivi du pipeline de ventes et automatisation des tâches, réduisant la saisie manuelle. Contrôle d’accès par rôles (RBAC), notifications temps réel et tableau de bord analytique.' }, en: { title: 'Custom B2B CRM', duration: '4 months · Client project', description: 'Sales pipeline tracking and task automation to reduce manual entry. Role-based access control, real-time notifications and an analytics dashboard.' } },
  { stack: ['React', 'Node.js', 'MongoDB', 'Webhooks', 'AI'], fr: { title: 'Agent IA pour le CRM', duration: '3 mois · Projet client', description: 'Chatbot IA intégré au dashboard CRM pour automatiser les interactions clients routinières. Connecté aux données clients en temps réel, il déclenche des appels sortants via webhooks, réduisant le temps de réponse.' }, en: { title: 'AI agent for the CRM', duration: '3 months · Client project', description: 'An AI chatbot integrated into the CRM dashboard to automate routine customer interactions. Connected to real-time customer data, it triggers outbound calls through webhooks to reduce response time.' } },
  { stack: ['MERN', 'Stripe', 'ShadCN UI'], fr: { title: 'Plateforme eCommerce', duration: '2 mois · Projet client', description: 'Plateforme responsive avec paiement sécurisé Stripe, authentification JWT, gestion des produits et suivi des commandes en temps réel.' }, en: { title: 'eCommerce platform', duration: '2 months · Client project', description: 'A responsive platform with secure Stripe payments, JWT authentication, product management and real-time order tracking.' } },
  { stack: ['React Native', 'Node.js'], fr: { title: 'Application QR Code Portfolio', duration: '2 mois · Projet personnel', description: 'Application cross-platform pour générer et scanner des QR codes liés à des portfolios digitaux.' }, en: { title: 'QR Code Portfolio app', duration: '2 months · Personal project', description: 'A cross-platform application to generate and scan QR codes linked to digital portfolios.' } },
];

export const experience = [
  { fr: { title: 'Développeur Logiciel Freelance', company: 'Remote', date: 'Oct. 2024 — aujourd’hui', description: 'Quatre produits clients livrés en web et mobile, plus un projet personnel : l’application wellness, un CRM, un agent IA et une plateforme eCommerce.' }, en: { title: 'Freelance Software Developer', company: 'Remote', date: 'Oct 2024 — present', description: 'Delivered four web and mobile client products plus a personal project: a wellness app, a CRM, an AI agent and an eCommerce platform.' } },
  { fr: { title: 'Développeur Full Stack', company: 'PrepPeer · Startup · Remote', date: 'Juin 2024 — oct. 2024', description: 'Développement et maintenance d’une plateforme MERN de préparation aux entretiens utilisée par des centaines d’étudiants. Interfaces responsives React et Tailwind CSS, 3+ fonctionnalités par sprint en équipe Agile, intégrations de paiement, d’authentification et de notification.' }, en: { title: 'Full-Stack Developer', company: 'PrepPeer · Startup · Remote', date: 'Jun 2024 — Oct 2024', description: 'Developed and maintained a MERN interview preparation platform used by hundreds of students. Responsive React and Tailwind CSS interfaces, 3+ features per sprint in an Agile team, and payment, authentication and notification integrations.' } },
];

export const skillGroups = [
  { fr: 'Langages', en: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Shell'] },
  { fr: 'Frontend', en: 'Frontend', items: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'ShadCN UI', 'HTML5', 'CSS3'] },
  { fr: 'Backend', en: 'Backend', items: ['Node.js', 'Express', 'REST', 'JWT', 'Webhooks'] },
  { fr: 'Bases de données', en: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis'] },
  { fr: 'DevOps / Outils', en: 'DevOps / Tools', items: ['Git', 'Docker', 'Linux', 'Nginx', 'CI/CD'] },
];

export const education = [
  { date: '2022 – 2024', fr: { title: 'Programme Ingénierie Logicielle (Curriculum Holberton)', school: 'ALX Africa · En ligne', description: 'Formation d’ingénieur logiciel sur deux ans : développement full stack, algorithmes, conception système, DevOps et fondamentaux C/Python.' }, en: { title: 'Software Engineering Program (Holberton Curriculum)', school: 'ALX Africa · Online', description: 'A two-year software engineering program covering full-stack development, algorithms, system design, DevOps and C/Python fundamentals.' } },
  { date: '2014 – 2018', fr: { title: 'Licence Professionnelle en Efficacité Énergétique et Énergies Renouvelables', school: 'Université Cadi Ayyad · Marrakech', description: '' }, en: { title: 'Professional Bachelor’s Degree in Energy Efficiency & Renewable Energy', school: 'Cadi Ayyad University · Marrakech', description: '' } },
];

const fcc = 'https://www.freecodecamp.org/certification/fcc5f4aff36-5d6a-4981-8898-fb74afaa7bf7/';
export const certifications = [
  { title: 'Back-End Development and APIs', issuer: 'freeCodeCamp', url: fcc + 'back-end-development-and-apis' },
  { title: 'Front-End Development Libraries', issuer: 'freeCodeCamp', url: fcc + 'front-end-development-libraries' },
  { title: 'Responsive Web Design', issuer: 'freeCodeCamp', url: fcc + 'responsive-web-design' },
  { title: 'JavaScript Algorithms and Data Structures', issuer: 'freeCodeCamp', url: fcc + 'javascript-algorithms-and-data-structures' },
  { title: 'The Ultimate MySQL Bootcamp', issuer: 'Udemy' },
  { title: 'Credly digital badge 1', issuer: 'Credly', url: 'https://www.credly.com/earner/earned/badge/7db84e4a-27fb-4e31-ab72-c2146681824e' },
  { title: 'Credly digital badge 2', issuer: 'Credly', url: 'https://www.credly.com/earner/earned/badge/fdc009fd-e012-4903-8248-61f7aef08eac' },
];
