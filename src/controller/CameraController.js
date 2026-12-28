import * as THREE from 'three';

export class CameraController {
    constructor(camera, domElement, cameraConfig) {
        this.camera = camera;
        this.domElement = domElement;

        // Position de départ et direction initiale (vers la statue)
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

        // Angles courants (extraits de l'orientation initiale)
        const euler = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ');
        this.yaw = euler.y;
        this.pitch = euler.x;

        // Réglages de confort
        this.deadzone = 0.12;        // Zone neutre au centre (12% autour du milieu)
        this.maxYawSpeed = 0.032;    // Vitesse max gauche / droite
        this.maxPitchSpeed = 0.02;   // Vitesse max haut / bas
        this.minPitch = -Math.PI / 4; // Limite regard vers le bas (-45°)
        this.maxPitch = Math.PI / 4;  // Limite regard vers le haut (+45°)

        // Position normalisée de la souris (-1 à +1)
        this.mouseX = 0;
        this.mouseY = 0;
        this.pointerActive = false;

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

    /**
     * Remet la valeur à 0 dans la deadzone puis l'échelonne de 0 à ±1 en dehors.
     */
    applyDeadzone(value) {
        const abs = Math.abs(value);
        if (abs < this.deadzone) return 0;
        const normalized = (abs - this.deadzone) / (1 - this.deadzone);
        return Math.sign(value) * normalized;
    }

    update() {
        // Met en pause la caméra si une carte holographique est ouverte
        const overlay = document.querySelector('#holo-overlay');
        const pauseMenu = document.querySelector('#pause-menu');
        const isModalOpen = overlay && overlay.classList.contains('active');
        const isMenuOpen = pauseMenu && pauseMenu.classList.contains('active');
        if (!this.pointerActive || isModalOpen || isMenuOpen) return;

        const dx = this.applyDeadzone(this.mouseX);
        const dy = this.applyDeadzone(this.mouseY);

        if (dx === 0 && dy === 0) return;

        // Déplacer la souris à droite tourne la caméra vers la droite (yaw diminue en Three.js)
        this.yaw -= dx * this.maxYawSpeed;
        // Déplacer la souris vers le haut lève la caméra (pitch augmente)
        this.pitch -= dy * this.maxPitchSpeed;
        this.pitch = THREE.MathUtils.clamp(this.pitch, this.minPitch, this.maxPitch);

        this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    }

    dispose() {
        this.domElement.removeEventListener('pointermove', this.onPointerMove);
        this.domElement.removeEventListener('pointerleave', this.onPointerLeave);
    }
}