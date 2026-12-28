import * as THREE from 'three';

export class PedestalModel {
    constructor(pedestalNames) {
        this.pedestalNames = pedestalNames;
        this.markers = [];

        this.markerGeo = new THREE.SphereGeometry(0.18, 16, 16);
        this.markerMat = new THREE.MeshStandardMaterial({
            color: 0x00d4ff,
            emissive: 0x0077ff,
            emissiveIntensity: 1.5,
            roughness: 0.2,
            metalness: 0.5,
        });
    }

    /**
     * Finds pedestals inside the loaded glTF model and adds markers above them.
     * Returns the created marker meshes so the scene can add them.
     */
    registerPedestals(model, scene) {
        this.markers = [];

        model.traverse((child) => {
            if (this.pedestalNames.includes(child.name)) {
                const box = new THREE.Box3().setFromObject(child);
                const center = new THREE.Vector3();
                box.getCenter(center);

                const marker = new THREE.Mesh(this.markerGeo, this.markerMat);
                marker.position.set(center.x, box.max.y + 0.45, center.z);
                marker.userData.baseY = marker.position.y;
                marker.name = `marker_${child.name}`;

                scene.add(marker);
                this.markers.push(marker);
            }
        });

        return this.markers;
    }

    /**
     * Gently floats the markers up and down every frame.
     */
    update(elapsed) {
        this.markers.forEach((marker, i) => {
            marker.position.y = marker.userData.baseY + Math.sin(elapsed * 2 + i) * 0.08;
        });
    }

    dispose() {
        this.markerGeo.dispose();
        this.markerMat.dispose();
    }
}