import * as THREE from 'three';

export class RendererView {
    constructor(canvas, lightingConfig) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.renderer.toneMapping = THREE.AgXToneMapping;
        this.renderer.toneMappingExposure = lightingConfig.exposure;

        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    render(scene, camera) {
        this.renderer.render(scene, camera);
    }

    handleResize(camera) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    get domElement() {
        return this.renderer.domElement;
    }

    dispose() {
        this.renderer.dispose();
    }
}