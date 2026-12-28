import * as THREE from 'three';
import { AssetLoader } from '../model/AssetLoader.js';
import { getInitialLanguage, getContent } from '../model/i18n.js';
import { RendererView } from '../view/RendererView.js';
import { SceneView } from '../view/SceneView.js';
import { LightView } from '../view/LightView.js';
import { LoaderOverlayView } from '../view/LoaderOverlayView.js';
import { HologramView } from '../view/HologramView.js';
import { ModalView } from '../view/ModalView.js';
import { MenuView } from '../view/MenuView.js';
import { CameraController } from './CameraController.js';

export class GalleryController {
    constructor(canvas, config) {
        this.config = config;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Language & content
        this.lang = getInitialLanguage();
        this.content = getContent(this.lang);

        // State
        this.isModalOpen = false;
        this.hoveredIndex = null;

        // Raycaster for hover / click on 3D holograms
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();

        // Models
        this.assetLoader = new AssetLoader();

        // Views
        this.loaderOverlay = new LoaderOverlayView('#loader');
        this.rendererView = new RendererView(canvas, config.lighting);
        this.sceneView = new SceneView(config.camera, config.lighting);
        this.lightView = new LightView(config.lighting, config.sceneCenter);
        this.hologramView = new HologramView(config.pedestalNames);
        this.modalView = new ModalView();
        this.menuView = new MenuView();

        this.modalView.updateLanguage(this.content);
        this.menuView.updateLanguage(this.content, this.lang);

        // Camera Controller
        this.cameraController = new CameraController(
            this.sceneView.camera,
            this.rendererView.domElement,
            config.camera
        );

        // Bound event handlers
        this.onResize = () => this.rendererView.handleResize(this.sceneView.camera);
        this.onPointerMove = (e) => this.handlePointerMove(e);
        this.onClick = (e) => this.handleClick(e);
        this.onLangToggle = () => this.toggleLanguage();
        this.onKeyDown = (e) => {
            if (e.key === 'Escape') this.togglePauseMenu();
        };
        this.onMenuClose = () => this.togglePauseMenu(false);
    }

    async init() {
        window.addEventListener('resize', this.onResize);
        window.addEventListener('keydown', this.onKeyDown);
        this.rendererView.domElement.addEventListener('pointermove', this.onPointerMove);
        this.rendererView.domElement.addEventListener('click', this.onClick);

        if (this.modalView.langBtn) {
            this.modalView.langBtn.addEventListener('click', this.onLangToggle);
        }
        if (this.menuView.langBtn) {
            this.menuView.langBtn.addEventListener('click', this.onLangToggle);
        }
        if (this.menuView.closeBtn) {
            this.menuView.closeBtn.addEventListener('click', this.onMenuClose);
        }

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

            this.hologramView.createFromModel(model, this.sceneView.scene, this.content);

            this.loaderOverlay.hide();
            this.togglePauseMenu(true); // Menu affiché d'office au démarrage
            this.start();
        } catch (error) {
            console.error('Error initializing scene:', error);
            this.loaderOverlay.showError(
                'Error loading 3D assets. Check paths in sceneConfig.js.'
            );
        }
    }

    syncCameraPause() {
        this.cameraController.setPaused(this.isModalOpen || this.menuView.isOpen());
    }

    togglePauseMenu(forceState) {
        if (typeof forceState === 'boolean') {
            this.menuView.setOpen(forceState);
        } else {
            this.menuView.toggle();
        }
        this.syncCameraPause();
    }

    toggleLanguage() {
        this.lang = this.lang === 'fr' ? 'en' : 'fr';
        localStorage.setItem('portfolio_lang', this.lang);
        this.content = getContent(this.lang);

        this.modalView.updateLanguage(this.content);
        this.menuView.updateLanguage(this.content, this.lang);
        this.hologramView.updateLanguage(this.content);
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
        if (this.isModalOpen || this.menuView.isOpen()) return;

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
            this.rendererView.domElement.style.cursor = 'default';
        }
    }

    handleClick(event) {
        console.log('hitTargets:', this.hologramView.hitTargets.length, 'hits:', this.raycaster.intersectObjects(this.hologramView.hitTargets));
        if (this.menuView.isOpen()) return;

        const hitIndex = this.getHitIndex(event);
        if (hitIndex === null) return;

        this.menuView.hideHintBar();
        this.isModalOpen = true;
        this.syncCameraPause();

        const screenPos = this.hologramView.getScreenPosition(
            hitIndex,
            this.sceneView.camera,
            this.rendererView.domElement
        );

        this.hologramView.setCollapsed(hitIndex, true);

        this.modalView.open(hitIndex, this.content, screenPos.y, (closedIndex) => {
            this.hologramView.setCollapsed(closedIndex, false);
            this.isModalOpen = false;
            this.syncCameraPause();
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
        window.removeEventListener('keydown', this.onKeyDown);
        this.rendererView.domElement.removeEventListener('pointermove', this.onPointerMove);
        this.rendererView.domElement.removeEventListener('click', this.onClick);

        if (this.modalView.langBtn) {
            this.modalView.langBtn.removeEventListener('click', this.onLangToggle);
        }
        if (this.menuView.langBtn) {
            this.menuView.langBtn.removeEventListener('click', this.onLangToggle);
        }
        if (this.menuView.closeBtn) {
            this.menuView.closeBtn.removeEventListener('click', this.onMenuClose);
        }

        this.cameraController.dispose();
        this.hologramView.dispose();
        this.sceneView.dispose();
        this.rendererView.dispose();
    }
}