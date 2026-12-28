export class ModalView {
    constructor() {
        this.overlay = document.querySelector('#holo-overlay');
        this.card = document.querySelector('#holo-card');
        this.glowLine = document.querySelector('#glow-line');
        this.tagEl = document.querySelector('#holo-tag');
        this.titleEl = document.querySelector('#holo-title');
        this.bodyEl = document.querySelector('#holo-body');
        this.closeBtn = document.querySelector('#holo-close');
        this.langBtn = document.querySelector('#lang-btn');

        this.isAnimating = false;
        this.currentIndex = null;
        this.lastOriginY = window.innerHeight / 2;
        this.onCloseCallback = null;

        this.closeBtn.addEventListener('click', () => this.close());
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    updateLanguage(content) {
        this.langBtn.textContent = content.ui.langToggle;
        this.closeBtn.setAttribute('aria-label', content.ui.close);

        if (this.currentIndex !== null && this.overlay.classList.contains('active')) {
            this.renderContent(content.pedestals[this.currentIndex], content.ui);
        }
    }

    renderContent(item, ui = {}) {
        if (!item) return;
        this.tagEl.textContent = item.tag || '';
        this.titleEl.textContent = item.title || '';
        this.bodyEl.innerHTML = '';

        if (Array.isArray(item.paragraphs) && item.paragraphs.length) {
            const section = this.createSection(ui.contextLabel);
            item.paragraphs.forEach((text) => {
                if (!text) return;
                const p = document.createElement('p');
                p.textContent = text;
                section.appendChild(p);
            });
            this.bodyEl.appendChild(section);
        }

        if (Array.isArray(item.skills) && item.skills.length) {
            const section = this.createSection(ui.skillsLabel);
            const row = document.createElement('div');
            row.className = 'skills-row';
            item.skills.forEach((skill) => {
                if (!skill) return;
                const tag = document.createElement('span');
                tag.className = 'skill-tag';
                tag.textContent = skill;
                row.appendChild(tag);
            });
            section.appendChild(row);
            this.bodyEl.appendChild(section);
        }

        if (Array.isArray(item.images) && item.images.length) {
            const validImages = item.images.filter((img) => img && img.src);
            if (validImages.length) {
                const section = this.createSection(ui.evidenceLabel);
                validImages.forEach(({ src, alt, caption }) => {
                    const box = document.createElement('div');
                    box.className = 'evidence-item';

                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = alt || '';
                    img.loading = 'lazy';
                    img.onerror = () => box.remove();
                    box.appendChild(img);

                    if (caption) {
                        const cap = document.createElement('div');
                        cap.className = 'evidence-caption';
                        cap.textContent = caption;
                        box.appendChild(cap);
                    }
                    section.appendChild(box);
                });
                this.bodyEl.appendChild(section);
            }
        }

        if (Array.isArray(item.links) && item.links.length) {
            const validLinks = item.links.filter((l) => l && l.label && l.url);
            if (validLinks.length) {
                const section = this.createSection(ui.linksLabel);
                const linksDiv = document.createElement('div');
                linksDiv.className = 'card-links';
                validLinks.forEach(({ label, url }) => {
                    const a = document.createElement('a');
                    a.className = 'card-link';
                    a.href = url;
                    a.textContent = label;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    linksDiv.appendChild(a);
                });
                section.appendChild(linksDiv);
                this.bodyEl.appendChild(section);
            }
        }
    }

    createSection(headingText) {
        const section = document.createElement('div');
        section.className = 'card-section';
        if (headingText) {
            const h3 = document.createElement('h3');
            h3.textContent = headingText;
            section.appendChild(h3);
        }
        return section;
    }

    open(index, content, originY, onCloseCallback) {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.currentIndex = index;
        this.lastOriginY = originY ?? window.innerHeight / 2;
        this.onCloseCallback = onCloseCallback || null;

        this.renderContent(content.pedestals[index], content.ui);

        this.glowLine.style.top = `${this.lastOriginY}px`;
        this.overlay.classList.add('active');
        this.glowLine.classList.add('show');

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                this.glowLine.style.top = '50%';
            });
        });

        setTimeout(() => {
            this.glowLine.classList.remove('show');
            this.card.classList.add('open');
            this.isAnimating = false;
        }, 280);
    }

    close() {
        if (this.isAnimating || !this.overlay.classList.contains('active')) return;
        this.isAnimating = true;

        this.card.classList.remove('open');
        this.glowLine.style.top = '50%';
        this.glowLine.classList.add('show');

        setTimeout(() => {
            this.glowLine.style.top = `${this.lastOriginY}px`;
        }, 100);

        setTimeout(() => {
            this.glowLine.classList.remove('show');
            this.overlay.classList.remove('active');
            if (this.onCloseCallback) this.onCloseCallback(this.currentIndex);
            this.currentIndex = null;
            this.isAnimating = false;
        }, 320);
    }
}