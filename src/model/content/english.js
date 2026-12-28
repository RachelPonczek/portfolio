export const contentEn = {
    ui: {
        close: 'Close',
        langToggle: 'FR',
        previewHint: '[ Click to inspect ]',
        contextLabel: 'Context & Analysis',
        skillsLabel: 'Skills Developed',
        evidenceLabel: 'Evidence / Proof',
        linksLabel: 'Links',

        menu: {
            tag: 'Menu - Pause',
            title: 'Rachel Ponczek--Flores',
            role: 'Computer Science student — IUT de Montpellier-Sète',
            aboutTitle: 'About this portfolio',
            aboutText:
                'This interactive 3D portfolio brings together my background, academic and personal projects, and the technical skills developed during my studies.',
            controlsTitle: 'Controls',
            controlsText:
                'Move the mouse to look around · Click any hologram (00 to 04) to inspect its card · Press Escape to toggle this menu.',
            contactTitle: 'Contacts',
            emailLabel: 'Email',
            email: 'rachelponczek@gmail.com', // replace me
            linkedinLabel: 'LinkedIn',
            linkedinUrl: 'https://www.linkedin.com/', // replace me
            githubLabel: 'GitHub',
            githubUrl: 'https://github.com/', // replace me
            langLabel: 'Language',
            closeBtn: 'Resume exploration',
        },
    },

    pedestals: [
        // Pedestal 0: About & Background
        {
            id: 'about',
            tag: 'Profile // Background',
            title: 'About Me & Background',
            teaser: 'CS student passionate about understanding how technology works under the hood.',
            paragraphs: [
                '[English translation to add]',
                'Post-BUT goal: [To be added]',
            ],
            skills: [],
            images: [],
            links: [
                { label: 'Download my CV (PDF)', url: './assets/cv.pdf' },
            ],
        },

        // Pedestal 1: AI Agent (Tallinn)
        {
            id: 'ai-agent',
            tag: 'Project 01 // Nov. 2026',
            title: 'AI Agent: Automated Research',
            teaser: 'Python/Streamlit prototype with a web-enabled AI agent built in Tallinn.',
            paragraphs: [
                '[English translation to add]',
            ],
            skills: [
                'Cross-cultural teamwork',
                'Problem solving',
                'English communication',
                'AI agent integration',
                'GitHub',
            ],
            images: [],
            links: [],
        },

        // Pedestal 2: Nuit de l'Info
        {
            id: 'nuit-info',
            tag: 'Project 02 // Dec. 2026',
            title: 'Nuit de l’Info Website',
            teaser: 'Interactive 3D time museum built with a team of 8 overnight.',
            paragraphs: [
                '[English translation to add]',
            ],
            skills: [
                '3D modeling',
                'Fast adaptation',
                'Teamwork under pressure',
            ],
            images: [],
            links: [],
        },

        // Pedestal 3: Native PHP Project
        {
            id: 'php-site',
            tag: 'Project 03 // Academic',
            title: 'Native PHP Website',
            teaser: 'Dynamic web application built with native PHP and PostgreSQL.',
            paragraphs: [
                '[English translation to add]',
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
            tag: 'Network // Contact',
            title: 'Contact & LinkedIn',
            teaser: 'Get in touch or check out my LinkedIn activity from this semester.',
            paragraphs: [
                'Email: rachelponczek@gmail.com',
                'Phone: (+33) 7 74 92 70 55',
                'Semester LinkedIn activities: [Add links or screenshots of at least 2 activities]',
            ],
            skills: [],
            images: [],
            links: [
                { label: 'My LinkedIn Profile', url: 'https://www.linkedin.com/in/rachel-ponczek' },
                { label: 'Send me an email', url: 'mailto:rachelponczek@gmail.com' },
            ],
        },
    ],
};