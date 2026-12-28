import * as THREE from 'three';

export class LightView {
    constructor(lightingConfig, sceneCenter) {
        this.config = lightingConfig;
        this.sceneCenter = new THREE.Vector3(
            sceneCenter.x,
            sceneCenter.y,
            sceneCenter.z
        );
    }

    /**
     * Finds the directional light (Sun) inside the glTF model,
     * centers its shadow box on the pedestals, and cleans up shadow acne.
     */
    configureLights(model, scene) {
        model.traverse((child) => {
            if (child.isLight && child.isDirectionalLight) {
                child.intensity *= this.config.sunIntensityMultiplier;

                // Keep the exact sun direction from Blender
                const sunDir = new THREE.Vector3(0, 0, -1)
                    .applyQuaternion(child.getWorldQuaternion(new THREE.Quaternion()))
                    .normalize();

                // Aim the sun directly at the center of the pedestals
                child.target.position.copy(this.sceneCenter);
                scene.add(child.target);
                child.position.copy(this.sceneCenter).addScaledVector(sunDir, -25);

                // Configure shadows
                child.castShadow = true;
                const size = this.config.shadowMapSize;
                const bounds = this.config.shadowBounds;

                child.shadow.mapSize.set(size, size);
                child.shadow.camera.near = 1;
                child.shadow.camera.far = 60;
                child.shadow.camera.left = -bounds;
                child.shadow.camera.right = bounds;
                child.shadow.camera.top = bounds;
                child.shadow.camera.bottom = -bounds;
                child.shadow.camera.updateProjectionMatrix();

                child.shadow.bias = this.config.shadowBias;
                child.shadow.normalBias = this.config.shadowNormalBias;
            }
        });
    }
}