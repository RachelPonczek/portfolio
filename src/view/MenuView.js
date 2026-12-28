export class MenuView {
    constructor() {
        this.menuEl = document.querySelector('#pause-menu');
        this.langBtn = document.querySelector('#menu-lang-btn');
        this.closeBtn = document.querySelector('#menu-close-btn');
        this.hintBar = document.querySelector('#hint-bar');

        this.fields = {
            tag: document.querySelector('#menu-tag'),
            title: document.querySelector('#menu-title'),
            role: document.querySelector('#menu-role'),
            aboutTitle: document.querySelector('#menu-about-title'),
            aboutText: document.querySelector('#menu-about-text'),
            controlsTitle: document.querySelector('#menu-controls-title'),
            controlsText: document.querySelector('#menu-controls-text'),
            contactTitle: document.querySelector('#menu-contact-title'),
            email: document.querySelector('#menu-email'),
            linkedin: document.querySelector('#menu-linkedin'),
            github: document.querySelector('#menu-github'),
        };
    }

    isOpen() {
        return this.menuEl ? this.menuEl.classList.contains('active') : false;
    }

    setOpen(open) {
        if (!this.menuEl) return;
        this.menuEl.classList.toggle('active', open);
        this.menuEl.setAttribute('aria-hidden', String(!open));
    }

    toggle() {
        const nextState = !this.isOpen();
        this.setOpen(nextState);
        return nextState;
    }

    hideHintBar() {
        if (this.hintBar) {
            this.hintBar.classList.add('hidden');
        }
    }

    updateLanguage(content, lang) {
        if (this.hintBar && content?.ui?.hintBar) {
            this.hintBar.textContent = content.ui.hintBar;
        }

        const m = content?.ui?.menu;
        if (!m) return;

        const setText = (el, text) => {
            if (el && text !== undefined) el.textContent = text;
        };

        setText(this.fields.tag, m.tag);
        setText(this.fields.title, m.title);
        setText(this.fields.role, m.role);
        setText(this.fields.aboutTitle, m.aboutTitle);
        setText(this.fields.aboutText, m.aboutText);
        setText(this.fields.controlsTitle, m.controlsTitle);
        setText(this.fields.controlsText, m.controlsText);
        setText(this.fields.contactTitle, m.contactTitle);

        if (this.fields.email) {
            this.fields.email.textContent = `${m.emailLabel}: ${m.email}`;
            this.fields.email.href = `mailto:${m.email}`;
        }

        if (this.fields.linkedin) {
            this.fields.linkedin.textContent = m.linkedinLabel;
            this.fields.linkedin.href = m.linkedinUrl;
        }

        if (this.fields.github) {
            this.fields.github.textContent = m.githubLabel;
            this.fields.github.href = m.githubUrl;
        }

        if (this.langBtn) {
            this.langBtn.textContent = `${m.langLabel} : ${lang === 'fr' ? 'FR → EN' : 'EN → FR'}`;
        }
        if (this.closeBtn) {
            this.closeBtn.textContent = m.closeBtn;
        }
    }
}