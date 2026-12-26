import * as THREE from "three";

/* The points and triangles. Bigger numbers are smoother but cost more. */
export function makeGeometry() {
  return new THREE.TorusKnotGeometry(0.7, 0.24, 160, 24);
}

/* How the surface meets light. */
export function makeMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0x43c6a6, roughness: 0.35, metalness: 0.1 });
}

/* Shape and surface together make something you can see. */
export function makeShape() {
  const shape = new THREE.Mesh(makeGeometry(), makeMaterial());
  shape.position.y = 1.2;
  shape.castShadow = true;
  return shape;
}

export function makeFloor() {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.MeshStandardMaterial({ color: 0x323a4b }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  return floor;
}
