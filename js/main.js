import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';

// --- 1. Scène, Fond & Atmosphère ---
const canvas = document.querySelector('#scene');
const loaderEl = document.querySelector('#loader');

const scene = new THREE.Scene();
// Arrière-plan dégradé/sombre + léger brouillard pour la profondeur
scene.background = new THREE.Color(0x0f1218);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Position initiale au centre du cercle formé par tes 5 piédestaux
const startPos = new THREE.Vector3(4.13, 6.0, -3.27);
camera.position.copy(startPos);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.0;

// Éclaircit UNIQUEMENT le fond (planète, ciel, horizon) sans cramer la statue
scene.backgroundIntensity = 2; // Ajuste entre 1.8 et 3.5 selon ton goût

// Garde l'éclairage ambiant sur les objets plus doux pour éviter la statue surexposée
scene.environmentIntensity = 0.6;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const pmremGenerator = new THREE.PMREMGenerator(renderer);
const exrLoader = new EXRLoader();

exrLoader.load('./assets/decor.exr', (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;

    // Applique ton HDRI à la fois comme arrière-plan 360°...
    scene.background = texture;
    // ...et comme source d'éclairage et de reflets réalistes sur tes matériaux
    scene.environment = pmremGenerator.fromEquirectangular(texture).texture;

    texture.dispose();
    pmremGenerator.dispose();
});




// --- 3. Contrôles caméra : rotation sur place à 360° (comme une visite virtuelle) ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.enableZoom = false; // Désactive le zoom pour ne pas sortir de la pièce
controls.rotateSpeed = -0.4; // Sens naturel quand on regarde autour de soi

// Le secret : on place la cible à 0.1 unité devant la caméra (vers le premier piédestal)
// Ainsi, en bougeant la souris, la caméra pivote sur elle-même au lieu d'orbiter !
const lookDir = new THREE.Vector3(3.66, 3.6, -11.11).sub(startPos).normalize();
controls.target.copy(startPos).add(lookDir.multiplyScalar(0.1));
controls.update();

// --- 4. Liste des 5 piédestaux ---
const pedestalNames = [
    'Pedestal_low',
    'Pedestal_low.001',
    'Pedestal_low.002',
    'Pedestal_low.003',
    'Pedestal_low.004'
];

// Repères visuels lumineux (petites sphères flottantes)
const markerGeo = new THREE.SphereGeometry(0.18, 16, 16);
const markerMat = new THREE.MeshStandardMaterial({
    color: 0x00d4ff,
    emissive: 0x0077ff,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.5
});

const markers = [];

// --- 5. Chargement du modèle 3D ---
const gltfLoader = new GLTFLoader();
gltfLoader.load(
    './assets/gallery.glb',
    (gltf) => {
        const model = gltf.scene;

        // Active les ombres sur tous les maillages de la scène Blender
        model.traverse((child) => {
            if (child.isLight && child.isDirectionalLight) {
                child.intensity = child.intensity * 0.001;
                console.log('Soleil trouvé :', child.name, 'intensity =', child.intensity, 'pos =', child.position);

                // Direction exacte de ton soleil importé
                const sunDir = new THREE.Vector3(0, 0, -1).applyQuaternion(child.getWorldQuaternion(new THREE.Quaternion())).normalize();

                // Centre de tes 5 piédestaux
                const sceneCenter = new THREE.Vector3(4.13, 2.64, -3.27);

                // Place la cible du soleil sur le décor et le soleil en amont dans sa direction
                child.target.position.copy(sceneCenter);
                scene.add(child.target);
                child.position.copy(sceneCenter).addScaledVector(sunDir, -25);

                child.castShadow = true;
                child.shadow.mapSize.set(2048, 2048);

                // Boîte d'ombre large autour des piédestaux
                child.shadow.camera.near = 1;
                child.shadow.camera.far = 60;
                child.shadow.camera.left = -25;
                child.shadow.camera.right = 25;
                child.shadow.camera.top = 25;
                child.shadow.camera.bottom = -25;
                child.shadow.camera.updateProjectionMatrix();

                // Réduit les taches noires sur les côtés du piédestal
                child.shadow.bias = -0.0005;
                child.shadow.normalBias = 0.05;

                // Décommente cette ligne pour visualiser la zone d'ombre si besoin :
                // scene.add(new THREE.CameraHelper(child.shadow.camera));
            }
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }

            // Place une sphère EXACTEMENT au-dessus du sommet réel de chaque piédestal
            if (pedestalNames.includes(child.name)) {
                const box = new THREE.Box3().setFromObject(child);
                const center = new THREE.Vector3();
                box.getCenter(center);

                const marker = new THREE.Mesh(markerGeo, markerMat);
                // box.max.y = tout en haut du piédestal, + 0.45 pour flotter au-dessus
                marker.position.set(center.x, box.max.y + 0.45, center.z);
                marker.name = `marker_${child.name}`;
                scene.add(marker);
                markers.push(marker);
            }
        });

        scene.add(model);
        loaderEl.classList.add('hidden');
        console.log('Modèle chargé ! Repères placés :', markers.length);
    },
    (xhr) => {
        if (xhr.total) {
            const percent = Math.round((xhr.loaded / xhr.total) * 100);
            loaderEl.textContent = `Chargement… ${percent}%`;
        }
    },
    (error) => {
        console.error('Erreur de chargement du modèle 3D :', error);
        loaderEl.textContent = 'Erreur : vérifie que ./assets/gallery.glb existe.';
    }
);

// --- 6. Redimensionnement de la fenêtre ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- 7. Boucle d'animation (fait légèrement flotter les sphères) ---
const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    markers.forEach((m, i) => {
        m.position.y += Math.sin(elapsed * 2 + i) * 0.0015;
    });

    controls.update();
    renderer.render(scene, camera);
}
animate();