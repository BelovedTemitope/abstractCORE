import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { makeScene, makeCamera } from "./stage.js";
import { makeShape, makeFloor } from "./objects.js";
import { makeLights } from "./lights.js";
import { shapeUnder, recolour } from "./picking.js";

const scene = makeScene();
const camera = makeCamera(innerWidth / innerHeight);
const shape = makeShape();
scene.add(shape, makeFloor(), ...makeLights());

const renderer = makeRenderer();
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(shape.position);

function makeRenderer() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  document.body.append(renderer.domElement);
  return renderer;
}

/* Runs before every new picture on screen. */
function frame(time) {
  shape.rotation.y = time / 2000;
  controls.update();
  renderer.render(scene, camera);
}

function fitWindow() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

function onClick(event) {
  if (shapeUnder(event, camera, [shape])) recolour(shape);
}

addEventListener("resize", fitWindow);
renderer.domElement.addEventListener("click", onClick);
renderer.setAnimationLoop(frame);
