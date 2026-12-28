export const contentFr = {
    ui: {
        close: 'Fermer',
        langToggle: 'EN',
        previewHint: '[ Cliquer pour inspecter ]',
        contextLabel: 'Contexte & Analyse',
        skillsLabel: 'Compétences mises en œuvre',
        evidenceLabel: 'Preuve de réalisation',
        linksLabel: 'Liens',

        menu: {
            tag: 'Menu - Pause',
            title: 'Rachel Ponczek--Flores',
            role: 'Étudiante en BUT Informatique — IUT de Montpellier-Sète',
            aboutTitle: 'À propos de ce portfolio',
            aboutText:
                'Ce portfolio interactif en 3D regroupe mon parcours, mes projets académiques et personnels ainsi que les compétences développées au cours de ma formation.',
            controlsTitle: 'Navigation',
            controlsText:
                'Déplacez la souris pour tourner la vue · Cliquez sur un hologramme (00 à 04) pour ouvrir sa fiche · Appuyez sur Échap pour ouvrir ou fermer ce menu.',
            contactTitle: 'Contacts',
            emailLabel: 'Email',
            email: 'rachelponczek@gmail.com',
            linkedinLabel: 'LinkedIn',
            linkedinUrl: 'https://www.linkedin.com/in/rachel-ponczek',
            githubLabel: 'GitHub',
            githubUrl: 'https://github.com/RachelPonczek',
            langLabel: 'Langue',
            closeBtn: 'Continuer la visite',
        },
    },

    pedestals: [
        // Pedestal 0: Profil
        {
            id: 'about',
            tag: '00 // Profil',
            title: 'Présentation & Parcours',
            teaser: 'Étudiante en BUT Informatique curieuse de comprendre comment les choses fonctionnent.',
            paragraphs: [
                'Étudiante en BUT Informatique à l’IUT de Montpellier-Sète, je suis passionnée par la technologie et le développement logiciel. J’aime découvrir de nouvelles approches de programmation et les mettre immédiatement en pratique. À l’ère de l’IA et du vibecoding, je cherche avant tout à comprendre le fonctionnement interne des outils afin de me les approprier et d’apporter une vraie valeur ajoutée à mes projets.',
                'Au cours de ma formation, j’ai participé à de nombreux projets collaboratifs : conception d’un site web dynamique en PHP/PostgreSQL, réalisation de sites interactifs lors de la Code Game Jam et de la Nuit de l’Info, ainsi qu’un échange international en Estonie durant lequel j’ai développé un prototype web intégrant un agent IA pour une entreprise commanditaire.',
                'Projet post-BUT : je souhaite continuer à monter en compétence et intégrer une école d’ingénieur afin de concevoir des projets techniques à fort impact.',
                'Téléphone : (+33) 7 74 92 70 55 · Email : rachelponczek@gmail.com',
            ],
            skills: [
                'Développement Web',
                'Architecture MVC',
                'Travail en équipe',
                'Anglais professionnel',
                'Esprit critique & veille IA',
            ],
            images: [],
            links: [
                { label: 'Télécharger mon CV (PDF)', url: './assets/docs/CV-en.pdf' },
                { label: 'Profil LinkedIn', url: 'https://www.linkedin.com/in/rachel-ponczek' },
                { label: 'GitHub', url: 'https://github.com/RachelPonczek' },
            ],
        },

        // Pedestal 1: Agent IA (Tallinn)
        {
            id: 'ai-agent',
            tag: 'Projet 01 // Nov. 2026',
            title: 'Agent IA : Recherche automatisée',
            teaser: 'Prototype Python/Streamlit avec agent IA et accès web via Tavily (échange à Tallinn).',
            paragraphs: [
                'Début novembre 2026, j’ai participé à une semaine d’échange international à Tallinn (Estonie). L’objectif était de répondre à une problématique réelle d’entreprise en concevant rapidement un outil basé sur un agent IA.',
                'J’ai développé un prototype web en Python avec Streamlit intégrant un modèle IA doté d’un accès au web via Tavily. Face à un délai très court, j’ai mobilisé Claude et Codex comme accélérateurs pour itérer vite tout en gardant la maîtrise fonctionnelle du prototype.',
                'Résultat : à l’issue de la semaine, notre solution a été la plus appréciée par les représentants de l’entreprise commanditaire.',
            ],
            skills: [
                'Python & Streamlit',
                'Intégration d’agent IA (Tavily)',
                'Collaboration interculturelle',
                'Communication en anglais',
                'Résolution de problèmes',
                'GitHub',
            ],
            images: [
                {src : './assets/images/seminar attendee 1.png', alt : 'Welcoming page', caption : 'La page d’accueil de l’agent'},
                {src : './assets/images/seminar attendee 2.png', alt : 'Working page', caption : 'L’agent en fonctionnement'},
                {src : './assets/images/seminar attendee 4.png', alt : 'Repository', caption : 'La page github du projet'},
                {src : './assets/images/seminar attendee 3.png', alt : 'Code extract', caption : 'Un extrait du code'},
            ],
            links: [],
        },

        // Pedestal 2: Nuit de l'Info
        {
            id: 'nuit-info',
            tag: 'Projet 02 // Déc. 2026',
            title: 'Nuit de l’Info — Musée Temporel',
            teaser: 'Musée temporel interactif en 3D (2006–2046) réalisé en équipe de 8 en une nuit.',
            paragraphs: [
                'Lors de la 20e édition de la Nuit de l’Info (décembre 2026), j’ai collaboré avec 7 autres développeurs pour concevoir un site web interactif sur le thème du Musée Temporel (2006–2046) en une seule nuit.',
                'Pour éviter les conflits Git et permettre à chaque sous-équipe d’avancer en parallèle avec ses propres technologies, nous avons structuré le projet autour d’un hub central 3D (Three.js + modèle Blender optimisé) fonctionnant comme un conteneur : chaque salle temporelle et défi annexe est chargé dynamiquement via modale/iframe depuis un fichier JSON central.',
                'Cette expérience m’a appris à organiser un flux de travail d’équipe sous pression (tableau Trello, jalon Go/No-Go, déploiement statique dès le début) et à intégrer une scène 3D navigable dans un site web.',
            ],
            skills: [
                'Three.js & Modélisation 3D (Blender)',
                'Architecture modulaire statique',
                'Gestion de projet agile (Trello / Git)',
                'Adaptation rapide',
                'Travail d’équipe sous pression',
            ],
            images: [
                {src : './assets/images/ndi 1.png', alt : 'gallery', caption : 'Galerie principale du musée temporel'},
                {src : './assets/images/ndi 2.png', alt : 'toast room', caption : 'Une des grandes inventions de l’humanité : le grille pain imprimante'},
                {src : './assets/images/ndi 3.png', alt : 'code', caption : 'Extrait du code de la galerie du musée'},
                {src : './assets/images/ndi 4.png', alt : '3D model', caption: 'Modèle 3D de la galerie vue de Blender'},
            ],
            links: [
                {label : 'Site du Musée Temporel', url: 'https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/'},
                {label : 'Repo github', url : 'https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026'},
                {label : 'Article du MidiLibre sur la nuit de l’info', url : 'https://www.midilibre.fr/2026/12/07/au-coeur-de-liut-de-montpellier-des-etudiants-ont-troque-leur-sommeil-contre-des-lignes-de-code-pour-la-nuit-de-linfo-13689164.php'},
            ],
        },

        // Pedestal 3: Projet PHP natif
        {
            id: 'php-site',
            tag: 'Projet 03 // Académique',
            title: 'Site internet PHP natif',
            teaser: 'Application web dynamique conçue en PHP natif et PostgreSQL.',
            paragraphs: [
                'Dans le cadre de ma formation en BUT Informatique, j’ai participé à la conception et au développement d’un site web dynamique en PHP natif adossé à une base de données PostgreSQL.',
                'Le projet couvrait la structuration du code (séparation logique métier / affichage / accès aux données), la gestion des formulaires et des sessions utilisateurs, ainsi que l’écriture de requêtes SQL sécurisées.',
                'Ce projet m’a permis de consolider mes bases en développement back-end sans framework et de comprendre les mécanismes fondamentaux d’une application web robuste.',
            ],
            skills: [
                'PHP natif',
                'PostgreSQL & SQL',
                'Architecture MVC',
                'HTML / CSS',
                'Travail collaboratif',
            ],
            images: [
                {src : './assets/images/sae 1.jpg', alt : 'schema E/A', caption : 'Schéma E/A de la base de données du site'},
                {src : './assets/images/sae 2.png', alt : 'hub', caption : 'Page de connexion du site'},
                {src : './assets/images/sae 3.png', alt : 'hub2', caption : 'Hub du site Alumni en tant que administrateur'},
                {src : './assets/images/sae 4.png', alt : 'code', caption : 'Extrait du code de la mention RGPD du site'},
            ],
            links: [],
        },

        // Pedestal 4: Ce Portfolio 3D
        {
            id: 'portfolio-3d',
            tag: '04 // Méta-projet',
            title: 'Portfolio 3D Interactif',
            teaser: 'Conception Blender, Three.js (MVC/SOLID) & workflow assisté par IA.',
            paragraphs: [
                'Objectif : présenter mon parcours et mes réalisations autrement qu’avec un CV classique, à travers une galerie 3D immersive, fluide et simple à parcourir.',
                'Scénographie & 3D : modélisation de la galerie sous Blender (volumes, lumières, piédestaux, matériaux), export en GLB et éclairage d’environnement EXR optimisés pour le navigateur.',
                'Architecture & maintenabilité : application Three.js découpée en MVC (modèles de contenu FR/EN, vues dédiées pour la scène, les hologrammes, les modales et le menu, contrôleurs découplés) afin de respecter les principes SOLID et faciliter l’ajout de nouveaux projets.',
                'Démarche critique avec l’IA : utilisation de l’IA pour explorer l’architecture, diagnostiquer les bugs et accélérer la production, tout en relisant, comprenant, adaptant et testant chaque modification.',
            ],
            skills: [
                'Three.js & JavaScript ES6',
                'Blender (GLB / EXR)',
                'Architecture MVC / SOLID',
                'HTML / CSS',
                'Déploiement Apache',
            ],
            images: [
                {src : './assets/images/portfolio 3.png', alt : 'Blender model', caption: 'Le modèle 3D vu sur Blender'},
                {src : './assets/images/portfolio 1.png', alt : 'Code extract'},
                {src : './assets/images/portfolio 2.png', alt : 'Code extract'},
            ],
            links: [
                { label: 'Github du portfolio', url: 'https://github.com/RachelPonczek/portfolio' },
            ],
        },
    ],
};