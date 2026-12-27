import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 1. Scène & Rendu ---
const canvas = document.querySelector('#scene');
const loaderEl = document.querySelector('#loader');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1f);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// Position initiale au centre du cercle formé par tes 5 piédestaux
camera.position.set(4.13, 3.8, -3.27);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

// --- 2. Contrôles temporaires (souris pour inspecter la scène) ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
// Regarde légèrement vers le premier piédestal
controls.target.set(3.66, 2.64, -11.11);
controls.update();

// --- 3. Éclairage ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
dirLight.position.set(10, 15, 10);
scene.add(dirLight);

// --- 4. Coordonnées exactes de tes 5 piédestaux ---
const pedestals = [
    { name: 'Pedestal_low',     pos: [3.66,  2.64, -11.11] },
    { name: 'Pedestal_low.001', pos: [12.44, 2.64, -5.87] },
    { name: 'Pedestal_low.002', pos: [-4.15, 2.64, -5.88] },
    { name: 'Pedestal_low.003', pos: [12.70, 2.64,  3.21] },
    { name: 'Pedestal_low.004', pos: [-3.99, 2.64,  3.29] }
];

// Repères visuels temporaires (petites sphères flottantes) pour vérifier l'alignement
const markerGeo = new THREE.SphereGeometry(0.18, 16, 16);
const markerMat = new THREE.MeshStandardMaterial({
    color: 0x00d4ff,
    emissive: 0x0055ff,
    emissiveIntensity: 0.6
});

pedestals.forEach((p) => {
    const marker = new THREE.Mesh(markerGeo, markerMat);
    marker.position.set(p.pos[0], p.pos[1] + 0.5, p.pos[2]);
    marker.name = `marker_${p.name}`;
    scene.add(marker);
});

// --- 5. Chargement du modèle 3D ---
const gltfLoader = new GLTFLoader();
gltfLoader.load(
    './assets/gallery.glb',
    (gltf) => {
        const model = gltf.scene;
        scene.add(model);
        loaderEl.classList.add('hidden');
        console.log('Galerie chargée !', model);
    },
    (xhr) => {
        if (xhr.total) {
            const percent = Math.round((xhr.loaded / xhr.total) * 100);
            loaderEl.textContent = `Chargement de la galerie… ${percent}%`;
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

// --- 7. Boucle d'animation ---
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();