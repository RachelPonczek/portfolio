import * as THREE from 'three';
import { AssetLoader } from '../model/AssetLoader.js';
import { getInitialLanguage, getContent } from '../model/i18n.js';
import { RendererView } from '../view/RendererView.js';
import { SceneView } from '../view/SceneView.js';
import { LightView } from '../view/LightView.js';
import { LoaderOverlayView } from '../view/LoaderOverlayView.js';
import { HologramView } from '../view/HologramView.js';
import { ModalView } from '../view/ModalView.js';
import { CameraController } from './CameraController.js';

export class GalleryController {
    constructor(canvas, config) {
        this.config = config;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Language & content
        this.lang = getInitialLanguage();
        this.content = getContent(this.lang);

        // Raycaster for hover / click on 3D holograms
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.hoveredIndex = null;

        // Models
        this.assetLoader = new AssetLoader();

        // Views
        this.loaderOverlay = new LoaderOverlayView('#loader');
        this.rendererView = new RendererView(canvas, config.lighting);
        this.sceneView = new SceneView(config.camera, config.lighting);
        this.lightView = new LightView(config.lighting, config.sceneCenter);
        this.hologramView = new HologramView(config.pedestalNames);
        this.modalView = new ModalView();
        this.modalView.updateLanguage(this.content);

        // Camera Controller
        this.cameraController = new CameraController(
            this.sceneView.camera,
            this.rendererView.domElement,
            config.camera
        );

        // Bound event handlers so dispose() can cleanly remove them
        this.onResize = () => this.rendererView.handleResize(this.sceneView.camera);
        this.onPointerMove = (e) => this.handlePointerMove(e);
        this.onClick = (e) => this.handleClick(e);
        this.onLangToggle = () => this.toggleLanguage();

        this.pauseMenu = document.querySelector('#pause-menu');
        this.menuLangBtn = document.querySelector('#menu-lang-btn');
        this.menuCloseBtn = document.querySelector('#menu-close-btn');

        this.onKeyDown = (e) => {
            if (e.key === 'Escape') this.togglePauseMenu();
        };
        this.onMenuClose = () => this.togglePauseMenu(false);
        this.updateMenuLanguage(this.content);
    }

    async init() {
        window.addEventListener('resize', this.onResize);
        this.rendererView.domElement.addEventListener('pointermove', this.onPointerMove);
        this.rendererView.domElement.addEventListener('click', this.onClick);
        this.modalView.langBtn.addEventListener('click', this.onLangToggle);

        window.addEventListener('keydown', this.onKeyDown);
        if (this.menuLangBtn) this.menuLangBtn.addEventListener('click', this.onLangToggle);
        if (this.menuCloseBtn) this.menuCloseBtn.addEventListener('click', this.onMenuClose);

        try {
            const [hdriTexture, model] = await Promise.all([
                this.assetLoader.loadHDRI(this.config.exrPath),
                this.assetLoader.loadGLB(this.config.glbPath, (percent) => {
                    this.loaderOverlay.updateProgress(percent);
                }),
            ]);

            this.sceneView.setEnvironment(hdriTexture, this.rendererView.renderer);
            hdriTexture.dispose();

            this.sceneView.enableShadowsOnModel(model);
            this.lightView.configureLights(model, this.sceneView.scene);
            this.sceneView.add(model);


            // Build the 5 floating holograms + projection cones above the pedestals
            this.hologramView.createFromModel(model, this.sceneView.scene, this.content);

            this.hintBar = document.querySelector('#hint-bar');
            if (this.hintBar) this.hintBar.textContent = this.content.ui.hintBar;

            this.loaderOverlay.hide();
            this.togglePauseMenu(true);
            this.start();
            this.start();
        } catch (error) {
            console.error('Error initializing scene:', error);
            this.loaderOverlay.showError(
                'Error loading 3D assets. Check paths in sceneConfig.js.'
            );
        }
    }

    toggleLanguage() {
        this.lang = this.lang === 'fr' ? 'en' : 'fr';
        localStorage.setItem('portfolio_lang', this.lang);
        this.content = getContent(this.lang);

        this.modalView.updateLanguage(this.content);
        this.hologramView.updateLanguage(this.content);
        this.updateMenuLanguage(this.content);
        if (this.hintBar) this.hintBar.textContent = this.content.ui.hintBar;
    }

    getHitIndex(event) {
        const rect = this.rendererView.domElement.getBoundingClientRect();
        this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.pointer, this.sceneView.camera);
        const hits = this.raycaster.intersectObjects(this.hologramView.hitTargets);
        return hits.length ? hits[0].object.userData.pedestalIndex : null;
    }

    handlePointerMove(event) {
        const hitIndex = this.getHitIndex(event);
        if (hitIndex === this.hoveredIndex) return;

        if (this.hoveredIndex !== null) {
            this.hologramView.setHovered(this.hoveredIndex, false);
        }
        this.hoveredIndex = hitIndex;

        if (hitIndex !== null) {
            this.hologramView.setHovered(hitIndex, true);
            this.rendererView.domElement.style.cursor = 'pointer';
        } else {
            this.rendererView.domElement.style.cursor = 'grab';
        }
    }

    handleClick(event) {
        const hitIndex = this.getHitIndex(event);
        if (hitIndex === null) return;

        if (this.hintBar) this.hintBar.classList.add('hidden'); // <-- ICI

        const screenPos = this.hologramView.getScreenPosition(
            hitIndex,
            this.sceneView.camera,
            this.rendererView.domElement
        );

        // Collapse the clicked 3D hologram & fade its cone
        this.hologramView.setCollapsed(hitIndex, true);

        // Open the expanded holographic card from the hologram's screen height
        this.modalView.open(hitIndex, this.content, screenPos.y, (closedIndex) => {
            this.hologramView.setCollapsed(closedIndex, false);
        });
    }

    start() {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            const elapsed = this.clock.getElapsedTime();

            this.hologramView.update(elapsed, this.sceneView.camera);
            this.cameraController.update();
            this.rendererView.render(this.sceneView.scene, this.sceneView.camera);
        };
        animate();
    }

    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        window.removeEventListener('resize', this.onResize);
        this.rendererView.domElement.removeEventListener('pointermove', this.onPointerMove);
        this.rendererView.domElement.removeEventListener('click', this.onClick);
        this.modalView.langBtn.removeEventListener('click', this.onLangToggle);

        window.removeEventListener('keydown', this.onKeyDown);
        if (this.menuLangBtn) this.menuLangBtn.removeEventListener('click', this.onLangToggle);
        if (this.menuCloseBtn) this.menuCloseBtn.removeEventListener('click', this.onMenuClose);

        this.cameraController.dispose();
        this.hologramView.dispose();
        this.sceneView.dispose();
        this.rendererView.dispose();
    }

    togglePauseMenu(forceState) {
        if (!this.pauseMenu) return;
        const shouldOpen =
            typeof forceState === 'boolean'
                ? forceState
                : !this.pauseMenu.classList.contains('active');

        this.pauseMenu.classList.toggle('active', shouldOpen);
        this.pauseMenu.setAttribute('aria-hidden', String(!shouldOpen));
    }

    updateMenuLanguage(content) {
        const m = content?.ui?.menu;
        if (!m) return;

        const setText = (id, text) => {
            const el = document.querySelector(id);
            if (el) el.textContent = text;
        };

        setText('#menu-tag', m.tag);
        setText('#menu-title', m.title);
        setText('#menu-role', m.role);
        setText('#menu-about-title', m.aboutTitle);
        setText('#menu-about-text', m.aboutText);
        setText('#menu-controls-title', m.controlsTitle);
        setText('#menu-controls-text', m.controlsText);
        setText('#menu-contact-title', m.contactTitle);

        const emailEl = document.querySelector('#menu-email');
        if (emailEl) {
            emailEl.textContent = `${m.emailLabel}: ${m.email}`;
            emailEl.href = `mailto:${m.email}`;
        }

        const linkedinEl = document.querySelector('#menu-linkedin');
        if (linkedinEl) {
            linkedinEl.textContent = m.linkedinLabel;
            linkedinEl.href = m.linkedinUrl;
        }

        const githubEl = document.querySelector('#menu-github');
        if (githubEl) {
            githubEl.textContent = m.githubLabel;
            githubEl.href = m.githubUrl;
        }

        if (this.menuLangBtn) {
            this.menuLangBtn.textContent = `${m.langLabel} : ${this.lang === 'fr' ? 'FR → EN' : 'EN → FR'}`;
        }
        if (this.menuCloseBtn) {
            this.menuCloseBtn.textContent = m.closeBtn;
        }
    }
}