import * as THREE from "three";

/* Soft light from the sky, and one strong light that casts the shadow. */
export function makeLights() {
  const sky = new THREE.HemisphereLight(0xffffff, 0x20242e, 1.2);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.position.set(4, 6, 3);
  sun.castShadow = true;
  return [sky, sun];
}
