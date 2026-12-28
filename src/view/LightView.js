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

    configureLights(model, scene) {
        model.traverse((child) => {
            if (child.isLight && child.isDirectionalLight) {
                child.intensity *= this.config.sunIntensityMultiplier;

                const sunDir = new THREE.Vector3(0, 0, -1)
                    .applyQuaternion(child.getWorldQuaternion(new THREE.Quaternion()))
                    .normalize();

                child.target.position.copy(this.sceneCenter);
                scene.add(child.target);
                child.position.copy(this.sceneCenter).addScaledVector(sunDir, -25);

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