import * as THREE from "three";

export function makeScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x151923);
  return scene;
}

/* 45 degrees of view. Nothing nearer than 0.1 or further than 100 is drawn. */
export function makeCamera(aspect) {
  const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);
  camera.position.set(3, 2.5, 5);
  return camera;
}
