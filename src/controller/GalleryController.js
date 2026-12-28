import * as THREE from 'three';
import { AssetLoader } from '../model/AssetLoader.js';
import { PedestalModel } from '../model/PedestalModel.js';
import { RendererView } from '../view/RendererView.js';
import { SceneView } from '../view/SceneView.js';
import { LightView } from '../view/LightView.js';
import { LoaderOverlayView } from '../view/LoaderOverlayView.js';
import { CameraController } from './CameraController.js';

export class GalleryController {
    constructor(canvas, config) {
        this.config = config;
        this.clock = new THREE.Clock();
        this.animationId = null;

        // Models
        this.assetLoader = new AssetLoader();
        this.pedestalModel = new PedestalModel(config.pedestalNames);

        // Views
        this.loaderOverlay = new LoaderOverlayView('#loader');
        this.rendererView = new RendererView(canvas, config.lighting);
        this.sceneView = new SceneView(config.camera, config.lighting);
        this.lightView = new LightView(config.lighting, config.sceneCenter);

        // Camera Controller
        this.cameraController = new CameraController(
            this.sceneView.camera,
            this.rendererView.domElement,
            config.camera
        );

        // Bind resize handler so we can remove it later if needed
        this.onResize = () => this.rendererView.handleResize(this.sceneView.camera);
    }

    async init() {
        window.addEventListener('resize', this.onResize);

        try {
            // Load HDRI and GLB in parallel
            const [hdriTexture, model] = await Promise.all([
                this.assetLoader.loadHDRI(this.config.exrPath),
                this.assetLoader.loadGLB(this.config.glbPath, (percent) => {
                    this.loaderOverlay.updateProgress(percent);
                }),
            ]);

            // Apply environment, shadows, lights, and pedestal markers
            this.sceneView.setEnvironment(hdriTexture, this.rendererView.renderer);
            hdriTexture.dispose();

            this.sceneView.enableShadowsOnModel(model);
            this.lightView.configureLights(model, this.sceneView.scene);
            this.sceneView.add(model);
            this.pedestalModel.registerPedestals(model, this.sceneView.scene);

            // Hide loader and start animation loop
            this.loaderOverlay.hide();
            this.start();
        } catch (error) {
            console.error('Error initializing scene:', error);
            this.loaderOverlay.showError(
                'Error loading 3D assets. Check paths in sceneConfig.js.'
            );
        }
    }

    start() {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            const elapsed = this.clock.getElapsedTime();

            this.pedestalModel.update(elapsed);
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
        this.cameraController.dispose();
        this.pedestalModel.dispose();
        this.sceneView.dispose();
        this.rendererView.dispose();
    }
}