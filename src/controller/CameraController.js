import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraController {
    constructor(camera, domElement, cameraConfig) {
        this.controls = new OrbitControls(camera, domElement);
        this.controls.enableDamping = true;
        this.controls.enablePan = false;
        this.controls.enableZoom = false;
        this.controls.rotateSpeed = -0.4;

        // Place the target slightly in front of the camera so dragging looks around in place
        const startPos = new THREE.Vector3(
            cameraConfig.startPos.x,
            cameraConfig.startPos.y,
            cameraConfig.startPos.z
        );
        const lookTarget = new THREE.Vector3(
            cameraConfig.lookAtTarget.x,
            cameraConfig.lookAtTarget.y,
            cameraConfig.lookAtTarget.z
        );

        const lookDir = lookTarget.sub(startPos).normalize();
        this.controls.target.copy(startPos).addScaledVector(lookDir, 0.1);
        this.controls.update();
    }

    update() {
        this.controls.update();
    }

    dispose() {
        this.controls.dispose();
    }
}