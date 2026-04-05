import * as THREE from 'three';

export class BrainOrgan {
  private leftHemi: THREE.Mesh;
  private rightHemi: THREE.Mesh;
  private stem: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0xddaaaa);
  private inflameColor = new THREE.Color(0xff6644);

  constructor() {
    this.group = new THREE.Group();

    const brainMat = new THREE.MeshPhongMaterial({
      color: 0xddaaaa,
      transparent: true,
      opacity: 0.8,
      shininess: 15,
    });

    // Left hemisphere
    const hemiGeo = new THREE.SphereGeometry(0.3, 16, 16);
    this.leftHemi = new THREE.Mesh(hemiGeo, brainMat.clone());
    this.leftHemi.scale.set(0.9, 0.85, 1.05);
    this.leftHemi.position.set(-0.15, 0, 0);
    this.group.add(this.leftHemi);

    // Right hemisphere
    this.rightHemi = new THREE.Mesh(hemiGeo, brainMat.clone());
    this.rightHemi.scale.set(0.9, 0.85, 1.05);
    this.rightHemi.position.set(0.15, 0, 0);
    this.group.add(this.rightHemi);

    // Wrinkle overlay (torus rings for texture)
    const wrinkleMat = new THREE.MeshBasicMaterial({
      color: 0xcc9999,
      transparent: true,
      opacity: 0.2,
      wireframe: true,
    });
    for (let i = 0; i < 3; i++) {
      const tGeo = new THREE.TorusGeometry(0.22 - i * 0.04, 0.01, 4, 12);
      const torus = new THREE.Mesh(tGeo, wrinkleMat);
      torus.position.y = -0.1 + i * 0.08;
      torus.rotation.x = Math.PI / 2;
      this.group.add(torus);
    }

    // Brain stem
    const stemGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.25, 8);
    this.stem = new THREE.Mesh(stemGeo, brainMat.clone());
    this.stem.position.set(0, -0.35, -0.05);
    this.group.add(this.stem);

    this.group.position.set(0, 3.8, 0);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    for (const mesh of [this.leftHemi, this.rightHemi]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.color.copy(color);
      mat.opacity = 0.75 + t * 0.2;
    }
  }

  setGlow(intensity: number, color: number) {
    for (const mesh of [this.leftHemi, this.rightHemi]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(color);
      mat.emissiveIntensity = intensity * 0.4;
    }
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    for (const mesh of [this.leftHemi, this.rightHemi]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.opacity = 0.8 - level * 0.2;
    }
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
