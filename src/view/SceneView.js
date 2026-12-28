import * as THREE from 'three';

export class SceneView {
    constructor(cameraConfig, lightingConfig) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0f1218);
        this.scene.backgroundIntensity = lightingConfig.backgroundIntensity;
        this.scene.environmentIntensity = lightingConfig.environmentIntensity;

        this.camera = new THREE.PerspectiveCamera(
            cameraConfig.fov,
            window.innerWidth / window.innerHeight,
            cameraConfig.near,
            cameraConfig.far
        );
        this.camera.position.set(
            cameraConfig.startPos.x,
            cameraConfig.startPos.y,
            cameraConfig.startPos.z
        );
    }

    setEnvironment(hdriTexture, renderer) {
        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        hdriTexture.mapping = THREE.EquirectangularReflectionMapping;

        this.scene.background = hdriTexture;
        this.scene.environment = pmremGenerator.fromEquirectangular(hdriTexture).texture;

        pmremGenerator.dispose();
    }

    add(object) {
        this.scene.add(object);
    }

    enableShadowsOnModel(model) {
        model.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });
    }

    dispose() {
        this.scene.clear();
    }
}