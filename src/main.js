import { SceneConfig } from './model/sceneConfig.js';
import { GalleryController } from './controller/GalleryController.js';

const canvas = document.querySelector('#scene');
const app = new GalleryController(canvas, SceneConfig);
app.init();