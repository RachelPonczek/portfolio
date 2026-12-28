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
            email: 'rachelponczek@gmail.com',
            linkedinLabel: 'LinkedIn',
            linkedinUrl: 'https://www.linkedin.com/in/rachel-ponczek',
            githubLabel: 'GitHub',
            githubUrl: 'https://github.com/RachelPonczek',
            langLabel: 'Language',
            closeBtn: 'Resume exploration',
        },
    },

    pedestals: [
        // Pedestal 0: Profile
        {
            id: 'about',
            tag: '00 // Profile',
            title: 'About Me & Background',
            teaser: 'CS student passionate about understanding how technology works under the hood.',
            paragraphs: [
                'As a Computer Science student at IUT de Montpellier-Sète, I am passionate about software engineering and new technologies. In the era of AI and vibecoding, my priority is always to understand how things work under the hood so I can truly own my code and bring real craftsmanship to my projects.',
                'Throughout my studies, I have taken part in several collaborative projects: a dynamic PHP/PostgreSQL web application, interactive websites for the Code Game Jam and Nuit de l’Info, and an international exchange program in Estonia where I built a web prototype hosting an AI agent for a real company.',
                'Post-BUT goal: keep sharpening my skills and join an engineering school to work on meaningful, high-impact technical projects.',
                'Phone: (+33) 7 74 92 70 55 · Email: rachelponczek@gmail.com',
            ],
            skills: [
                'Web Development',
                'MVC Architecture',
                'Team Collaboration',
                'Professional English',
                'Critical Thinking & AI Workflow',
            ],
            images: [],
            links: [
                { label: 'Download my CV (PDF)', url: './assets/docs/CV-en.pdf' },
                { label: 'LinkedIn Profile', url: 'https://www.linkedin.com/in/rachel-ponczek' },
                { label: 'GitHub', url: 'https://github.com/RachelPonczek' },
            ],
        },

        // Pedestal 1: AI Agent (Tallinn)
        {
            id: 'ai-agent',
            tag: 'Project 01 // Nov. 2026',
            title: 'AI Agent: Automated Research',
            teaser: 'Python/Streamlit prototype with a web-enabled AI agent built in Tallinn.',
            paragraphs: [
                'In early November 2026, I spent an international exchange week in Tallinn, Estonia. The challenge was to address a real-world business problem by rapidly building a tool powered by an AI agent.',
                'I developed a web prototype in Python using Streamlit, integrating an AI model with live web search via Tavily. Given the very tight schedule, I leveraged Claude and Codex to iterate quickly while staying in full control of the solution.',
                'Outcome: by the end of the week, our prototype was the favorite among the sponsoring company’s representatives.',
            ],
            skills: [
                'Python & Streamlit',
                'AI Agent Integration (Tavily)',
                'Cross-cultural Teamwork',
                'English Communication',
                'Problem Solving',
                'GitHub',
            ],
            images: [
                {src : './assets/images/seminar attendee 1.png', alt : 'Welcoming page', caption : 'The seminar attendee agent welcoming age'},
                {src : './assets/images/seminar attendee 2.png', alt : 'Working page', caption : 'The agent working'},
                {src : './assets/images/seminar attendee 4.png', alt : 'Repository', caption : 'The github repository'},
                {src : './assets/images/seminar attendee 3.png', alt : 'Code extract', caption : 'An extract of the code'},
            ],
            links: [],
        },

        // Pedestal 2: Nuit de l'Info
        {
            id: 'nuit-info',
            tag: 'Project 02 // Dec. 2026',
            title: 'Nuit de l’Info — Time Museum',
            teaser: 'Interactive 3D time museum (2006–2046) built with a team of 8 overnight.',
            paragraphs: [
                'During the 20th edition of the Nuit de l’Info (December 2026), I teamed up with 7 other developers to build an interactive website around the theme of a Time Museum (2006–2046) in a single night.',
                'To avoid Git conflicts and let sub-teams work independently with their own stacks, we designed the site around a central 3D hub (Three.js + optimized Blender model) acting as a container: each era room and side challenge is loaded dynamically via modal/iframe from a central JSON manifest.',
                'This event taught me how to coordinate a team under tight deadlines (Trello board, Go/No-Go milestone, early static deployment) and how to integrate a navigable 3D environment on the web.',
            ],
            skills: [
                'Three.js & 3D Modeling (Blender)',
                'Modular Static Architecture',
                'Agile Coordination (Trello / Git)',
                'Fast Adaptation',
                'Teamwork Under Pressure',
            ],
            images: [
                {src : './assets/images/ndi 1.png', alt : 'gallery', caption : 'Main museum gallery'},
                {src : './assets/images/ndi 2.png', alt : 'toast room', caption : 'One of humanity’s greatest inventions : the printer toaster'},
                {src : './assets/images/ndi 3.png', alt : 'code', caption : 'Code extract of the museum’s gallery'},
                {src : './assets/images/ndi 4.png', alt : '3D model', caption: '3D model of the gallery onBlender'},
            ],
            links: [
                {label : 'Link to the website \"Musée Temporel\" ', url: 'https://webinfo.iutmontp.univ-montp2.fr/~boubekaa/'},
                {label : 'Link to the github repository', url : 'https://github.com/Daito998/CtrlZzz-Nuit-de-l-Info-2026'},
            ],
        },

        // Pedestal 3: Native PHP Project
        {
            id: 'php-site',
            tag: 'Project 03 // Academic',
            title: 'Native PHP Website',
            teaser: 'Dynamic web application built with native PHP and PostgreSQL.',
            paragraphs: [
                'As part of my Computer Science degree, I helped design and build a dynamic web application using native PHP connected to a PostgreSQL database.',
                'The project focused on clean code organization (separating business logic, views, and data access), handling user forms and sessions, and writing secure SQL queries.',
                'Working without a framework strengthened my understanding of back-end fundamentals and how reliable web applications operate under the hood.',
            ],
            skills: [
                'Native PHP',
                'PostgreSQL & SQL',
                'MVC Architecture',
                'HTML / CSS',
                'Team Collaboration',
            ],
            images: [
                {src : './assets/images/sae 1.png', alt : 'schema E/A', caption : 'Database E/A diagram'},
                {src : './assets/images/sae 2.png', alt : 'hub', caption : 'Connexion page of the website'},
                {src : './assets/images/sae 3.png', alt : 'hub2', caption : 'Homepage of the website as an Administrator'},
                {src : './assets/images/sae 4.png', alt : 'code', caption : 'Code extract of the privacy policy'},
            ],
            links: [],
        },

        // Pedestal 4: Interactive 3D Portfolio
        {
            id: 'portfolio-3d',
            tag: '04 // Meta-Project',
            title: 'Interactive 3D Portfolio',
            teaser: 'Blender design, Three.js (MVC/SOLID) & AI-assisted workflow.',
            paragraphs: [
                'Goal: present my background and projects differently from a traditional resume through an immersive, smooth, and easy-to-browse 3D gallery.',
                '3D & Staging: modeled the gallery in Blender (volumes, lighting, pedestals, materials) and exported optimized GLB geometry and EXR environment lighting for the web.',
                'Architecture & Maintainability: built a modular Three.js MVC architecture (FR/EN content models, dedicated views for scene, holograms, modals and menu, and decoupled controllers) following SOLID principles for effortless updates.',
                'AI-Assisted Workflow: used AI as an accelerator to explore architecture choices, debug issues, and speed up iteration—while systematically reviewing, understanding, adapting, and testing every change.',
            ],
            skills: [
                'Three.js & JavaScript ES6',
                'Blender (GLB / EXR)',
                'MVC / SOLID Architecture',
                'HTML / CSS',
                'Apache Deployment',
            ],
            images: [
                {src : './assets/images/portfolio 3.png', alt : 'Blender model', caption: 'The 3D model seen from Blender'},
                {src : './assets/images/portfolio 1.png', alt : 'Code extract'},
                {src : './assets/images/portfolio 2.png', alt : 'Code extract'},
            ],
            links: [
                { label: 'Github repository of this portfolio', url: 'https://github.com/RachelPonczek/portfolio' },
            ],
        },
    ],
};