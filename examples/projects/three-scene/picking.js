import * as THREE from "three";

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();

/* Turns a click into a line going into the scene, and returns the first thing it hits. */
export function shapeUnder(event, camera, shapes) {
  pointer.set((event.clientX / innerWidth) * 2 - 1, -(event.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  return ray.intersectObjects(shapes)[0]?.object ?? null;
}

export function recolour(shape) {
  shape.material.color.setHSL(Math.random(), 0.55, 0.55);
}
