import * as THREE from 'three';

export class KidneysOrgan {
  private leftKidney: THREE.Mesh;
  private rightKidney: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0xee7755);
  private inflameColor = new THREE.Color(0xff3322);

  constructor() {
    this.group = new THREE.Group();

    const kidneyMat = new THREE.MeshPhongMaterial({
      color: 0xee7755,
      transparent: true,
      opacity: 0.93,
      shininess: 35,
      emissive: 0xbb4433,
      emissiveIntensity: 0.25,
    });

    // Bean-shaped kidneys using scaled spheres
    const kidneyGeo = new THREE.SphereGeometry(0.18, 14, 14);

    this.leftKidney = new THREE.Mesh(kidneyGeo, kidneyMat.clone());
    this.leftKidney.scale.set(0.7, 1.2, 0.65);
    this.leftKidney.position.set(-0.55, 0, -0.15);
    this.group.add(this.leftKidney);

    this.rightKidney = new THREE.Mesh(kidneyGeo, kidneyMat.clone());
    this.rightKidney.scale.set(0.7, 1.2, 0.65);
    this.rightKidney.position.set(0.55, 0, -0.15);
    this.group.add(this.rightKidney);

    // Ureters (small tubes going down)
    const ureterGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6);
    const ureterMat = new THREE.MeshPhongMaterial({
      color: 0xee9977,
      transparent: true,
      opacity: 0.8,
      emissive: 0xaa5544,
      emissiveIntensity: 0.15,
    });
    const leftUreter = new THREE.Mesh(ureterGeo, ureterMat);
    leftUreter.position.set(-0.55, -0.25, -0.1);
    this.group.add(leftUreter);

    const rightUreter = new THREE.Mesh(ureterGeo, ureterMat.clone());
    rightUreter.position.set(0.55, -0.25, -0.1);
    this.group.add(rightUreter);

    this.group.position.set(0, -0.1, -0.3);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    for (const mesh of [this.leftKidney, this.rightKidney]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.color.copy(color);
      mat.opacity = 0.9 + t * 0.08;
    }
  }

  setGlow(intensity: number, color: number) {
    for (const mesh of [this.leftKidney, this.rightKidney]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(intensity > 0.05 ? color : 0xbb4433);
      mat.emissiveIntensity = Math.max(0.25, intensity * 0.4);
    }
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    for (const mesh of [this.leftKidney, this.rightKidney]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.opacity = 0.93 - level * 0.15;
    }
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
