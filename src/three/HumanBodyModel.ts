import * as THREE from 'three';

export class HumanBodyModel {
  private group: THREE.Group;

  constructor() {
    this.group = new THREE.Group();

    const bodyMat = new THREE.MeshPhongMaterial({
      color: 0x88aacc,
      transparent: true,
      opacity: 0.08,
      shininess: 10,
      depthWrite: false,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x4466aa,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });

    // Torso
    const torsoGeo = new THREE.CylinderGeometry(0.65, 0.55, 2.8, 12);
    const torso = new THREE.Mesh(torsoGeo, bodyMat.clone());
    torso.position.y = 0.6;
    this.group.add(torso);
    const torsoWire = new THREE.Mesh(torsoGeo, wireMat.clone());
    torsoWire.position.y = 0.6;
    this.group.add(torsoWire);

    // Head
    const headGeo = new THREE.SphereGeometry(0.38, 12, 12);
    const head = new THREE.Mesh(headGeo, bodyMat.clone());
    head.position.y = 2.4;
    this.group.add(head);

    // Neck
    const neckGeo = new THREE.CylinderGeometry(0.15, 0.18, 0.4, 8);
    const neck = new THREE.Mesh(neckGeo, bodyMat.clone());
    neck.position.y = 2.0;
    this.group.add(neck);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.1, 0.12, 1.6, 8);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(armGeo, bodyMat.clone());
      arm.position.set(side * 0.85, 0.9, 0);
      arm.rotation.z = side * 0.15;
      this.group.add(arm);
    }

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.15, 0.12, 2.0, 8);
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, bodyMat.clone());
      leg.position.set(side * 0.28, -1.8, 0);
      this.group.add(leg);
    }

    // Spine line (subtle)
    const spineGeo = new THREE.CylinderGeometry(0.02, 0.02, 2.5, 4);
    const spineMat = new THREE.MeshBasicMaterial({
      color: 0x6688bb,
      transparent: true,
      opacity: 0.15,
    });
    const spine = new THREE.Mesh(spineGeo, spineMat);
    spine.position.set(0, 0.6, -0.35);
    this.group.add(spine);
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
