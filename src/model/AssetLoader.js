import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

export class AssetLoader {
    constructor() {
        this.gltfLoader = new GLTFLoader();
        this.exrLoader = new EXRLoader();
        this.dracoLoader = new DRACOLoader();
        this.dracoLoader.setDecoderPath(
            'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'
        );
        this.gltfLoader.setDRACOLoader(this.dracoLoader);
    }

    /**
     * Loads a .glb/.gltf model and calls onProgress(percent) while downloading.
     */
    loadGLB(path, onProgress = null) {
        return new Promise((resolve, reject) => {
            this.gltfLoader.load(
                path,
                (gltf) => resolve(gltf.scene),
                (xhr) => {
                    if (xhr.total && onProgress) {
                        const percent = Math.round((xhr.loaded / xhr.total) * 100);
                        onProgress(percent);
                    }
                },
                (error) => reject(error)
            );
        });
    }

    /**
     * Loads an .hdr environment texture.
     */
    loadHDRI(path) {
        return new Promise((resolve, reject) => {
            this.exrLoader.load(
                path,
                (texture) => resolve(texture),
                undefined,
                (error) => reject(error)
            );
        });
    }
}