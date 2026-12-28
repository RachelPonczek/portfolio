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
            email: 'rachelponczek@gmail.com', // à remplacer
            linkedinLabel: 'LinkedIn',
            linkedinUrl: 'https://www.linkedin.com/', // à remplacer
            githubLabel: 'GitHub',
            githubUrl: 'https://github.com/', // à remplacer
            langLabel: 'Langue',
            closeBtn: 'Reprendre la visite',
        },
    },

    pedestals: [
        // Pedestal 0: Présentation & Parcours
        {
            id: 'about',
            tag: 'Profil // Parcours',
            title: 'Présentation & Parcours',
            teaser: 'Étudiante en BUT Informatique curieuse de comprendre comment les choses fonctionnent.',
            paragraphs: [
                'En tant qu’étudiante en BUT informatique, je partage l’enthousiasme de tout féru de technologie. J’aime découvrir de nouvelles techniques de programmation et mettre en pratique mes connaissances. Dans l’ère du Vibecoding je cherche tout d’abord à comprendre comment fonctionnent les choses afin de me les approprier et laisser une part de moi-même dans mes projets.',
                'Dans le cadre de mes études j’ai eu l’opportunité de participer à de nombreux projets collaboratifs comme la création d’un site web en PHP/PostgreSQL ou l’élaboration de sites interactifs pour la Code Game Jam et la Nuit de l’Info. J’ai également participé à un programme d’échange international durant lequel j’ai pu réaliser un site web hébergeant un assistant IA pour une entreprise internationale.',
                'Projet post-BUT : [À compléter]',
            ],
            skills: [],
            images: [
                // Exemple :
                // { src: './assets/screenshots/cv-preview.webp', alt: 'Aperçu CV', caption: 'Mon CV à jour.' }
            ],
            links: [
                { label: 'Télécharger mon CV (PDF)', url: './assets/cv.pdf' },
            ],
        },

        // Pedestal 1: Agent IA (Tallinn)
        {
            id: 'ai-agent',
            tag: 'Projet 01 // Nov. 2026',
            title: 'Agent IA : Recherche automatisée',
            teaser: 'Prototype Python/Streamlit avec agent IA et accès web via Tavily (échange à Tallinn).',
            paragraphs: [
                'Le 2 novembre 2026 je suis partie à Tallinn en Estonie pour une semaine d’échange. Le but de cette semaine était de répondre à une problématique réelle en créant un outil reposant sur un agent IA. J’ai donc réalisé un site prototype en python reposant sur le framework Streamlit et implémentant un modèle IA ayant accès au web via Tavily. Étant donné la fenêtre de temps très réduite, je me suis reposé sur Claude et Codex afin de fournir une solution rapide et fonctionnelle. À la fin de la semaine, notre solution était la plus appréciée des représentants de l’entreprise commanditaire.',
            ],
            skills: [
                'Collaboration interculturelle',
                'Résolution de problèmes',
                'Communication en anglais',
                'Optimisation d’un agent IA',
                'GitHub',
            ],
            images: [],
            links: [],
        },

        // Pedestal 2: Nuit de l'Info
        {
            id: 'nuit-info',
            tag: 'Projet 02 // Déc. 2026',
            title: 'Site web Nuit de l’Info',
            teaser: 'Musée temporel interactif en 3D réalisé en équipe de 8 en une nuit.',
            paragraphs: [
                'Lors de cette 20e édition de la Nuit de l’Info le 4 décembre 2026 j’ai pu participer en collaboration avec 7 autres membres à la réalisation d’un site web interactif sur le thème d’un musée temporel. J’y ai appris comment recréer un environnement 3D semi-navigable dans un site internet.',
            ],
            skills: [
                'Modélisation 3D',
                'Adaptation rapide',
                'Travail d’équipe sous pression',
            ],
            images: [],
            links: [],
        },

        // Pedestal 3: Projet PHP natif
        {
            id: 'php-site',
            tag: 'Projet 03 // Académique',
            title: 'Site internet PHP natif',
            teaser: 'Réalisation d’un site web dynamique en PHP/PostgreSQL.',
            paragraphs: [
                'Un de mes projets académiques a été la réalisation d’un site web dynamique en PHP… [Texte à compléter]',
            ],
            skills: [
                'PHP',
                'PostgreSQL',
            ],
            images: [],
            links: [],
        },

        // Pedestal 4: Contact & LinkedIn
        {
            id: 'contact',
            tag: 'Réseau // Contact',
            title: 'Contact & LinkedIn',
            teaser: 'Retrouvez mes coordonnées et mon activité LinkedIn du semestre.',
            paragraphs: [
                'Email : rachelponczek@gmail.com',
                'Téléphone : (+33) 7 74 92 70 55',
                'Activités LinkedIn du semestre : [Ajouter liens ou captures d’au moins 2 activités]',
            ],
            skills: [],
            images: [],
            links: [
                { label: 'Mon profil LinkedIn', url: 'https://www.linkedin.com/in/rachel-ponczek' },
                { label: 'M’envoyer un email', url: 'mailto:rachelponczek@gmail.com' },
            ],
        },
    ],
};