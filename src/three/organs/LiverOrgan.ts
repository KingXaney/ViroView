import * as THREE from 'three';

export class LiverOrgan {
  private mainLobe: THREE.Mesh;
  private smallLobe: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0x884433);
  private inflameColor = new THREE.Color(0xcc2211);

  constructor() {
    this.group = new THREE.Group();

    const liverMat = new THREE.MeshPhongMaterial({
      color: 0x884433,
      transparent: true,
      opacity: 0.8,
      shininess: 25,
    });

    // Right lobe (larger)
    const mainGeo = new THREE.SphereGeometry(0.4, 16, 16);
    this.mainLobe = new THREE.Mesh(mainGeo, liverMat.clone());
    this.mainLobe.scale.set(1.3, 0.7, 0.8);
    this.mainLobe.position.set(0.1, 0, 0);
    this.group.add(this.mainLobe);

    // Left lobe (smaller)
    const smallGeo = new THREE.SphereGeometry(0.25, 14, 14);
    this.smallLobe = new THREE.Mesh(smallGeo, liverMat.clone());
    this.smallLobe.scale.set(1.1, 0.65, 0.75);
    this.smallLobe.position.set(-0.35, 0.05, 0);
    this.group.add(this.smallLobe);

    this.group.position.set(0.9, 0.3, 0.2);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    for (const mesh of [this.mainLobe, this.smallLobe]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.color.copy(color);
      mat.opacity = 0.75 + t * 0.2;
    }
  }

  setGlow(intensity: number, color: number) {
    for (const mesh of [this.mainLobe, this.smallLobe]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(color);
      mat.emissiveIntensity = intensity * 0.4;
    }
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    for (const mesh of [this.mainLobe, this.smallLobe]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.opacity = 0.8 - level * 0.25;
    }
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
