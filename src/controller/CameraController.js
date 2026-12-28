import * as THREE from 'three';

export class CameraController {
    constructor(camera, domElement, cameraConfig) {
        this.camera = camera;
        this.domElement = domElement;

        this.camera.position.set(
            cameraConfig.startPos.x,
            cameraConfig.startPos.y,
            cameraConfig.startPos.z
        );
        this.camera.rotation.order = 'YXZ';
        this.camera.lookAt(
            cameraConfig.lookAtTarget.x,
            cameraConfig.lookAtTarget.y,
            cameraConfig.lookAtTarget.z
        );

        const euler = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ');
        this.yaw = euler.y;
        this.pitch = euler.x;

        // Réglages de confort
        this.deadzone = 0.12;
        this.maxYawSpeed = 0.032;
        this.maxPitchSpeed = 0.02;
        this.minPitch = -Math.PI / 4;
        this.maxPitch = Math.PI / 4;

        this.mouseX = 0;
        this.mouseY = 0;
        this.pointerActive = false;
        this.paused = false;

        this.onPointerMove = (e) => {
            const rect = this.domElement.getBoundingClientRect();
            this.mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            this.pointerActive = true;
        };

        this.onPointerLeave = () => {
            this.pointerActive = false;
            this.mouseX = 0;
            this.mouseY = 0;
        };

        this.domElement.addEventListener('pointermove', this.onPointerMove);
        this.domElement.addEventListener('pointerleave', this.onPointerLeave);
    }

    setPaused(isPaused) {
        this.paused = isPaused;
    }

    applyDeadzone(value) {
        const abs = Math.abs(value);
        if (abs < this.deadzone) return 0;
        const normalized = (abs - this.deadzone) / (1 - this.deadzone);
        return Math.sign(value) * normalized;
    }

    update() {
        if (this.paused || !this.pointerActive) return;

        const dx = this.applyDeadzone(this.mouseX);
        const dy = this.applyDeadzone(this.mouseY);

        if (dx === 0 && dy === 0) return;

        this.yaw -= dx * this.maxYawSpeed;
        this.pitch -= dy * this.maxPitchSpeed;
        this.pitch = THREE.MathUtils.clamp(this.pitch, this.minPitch, this.maxPitch);

        this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }

    dispose() {
        this.domElement.removeEventListener('pointermove', this.onPointerMove);
        this.domElement.removeEventListener('pointerleave', this.onPointerLeave);
    }
}