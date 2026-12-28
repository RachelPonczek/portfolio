export const SceneConfig = {
    glbPath: './assets/island.glb',
    exrPath: './assets/decor.exr',

    camera: {
        fov: 65,
        near: 0.1,
        far: 1000,
        startPos: { x: 4.13, y: 7.0, z: -3.27 },
        lookAtTarget: { x: 4.42, y: 6.68, z: 6.84 },
    },

    sceneCenter: { x: 4.13, y: 2.64, z: -3.27 },

    lighting: {
        exposure: 1.0,
        backgroundIntensity: 2.5,
        environmentIntensity: 0.6,
        sunIntensityMultiplier: 0.002,
        shadowMapSize: 2048,
        shadowBounds: 25,
        shadowBias: -0.0005,
        shadowNormalBias: 0.05,
    },

    pedestalNames: [
        'P1',
        'P2',
        'P3',
        'P4',
        'P5',
    ],
};