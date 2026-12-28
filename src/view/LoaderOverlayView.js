export class LoaderOverlayView {
    constructor(selector = '#loader') {
        this.element = document.querySelector(selector);
    }

    updateProgress(percent) {
        if (this.element) {
            this.element.textContent = `Loading… ${percent}%`;
        }
    }

    hide() {
        if (this.element) {
            this.element.classList.add('hidden');
        }
    }

    showError(message) {
        if (this.element) {
            this.element.textContent = message;
        }
    }
}