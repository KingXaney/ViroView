import * as THREE from 'three';

export class LungsOrgan {
  private leftLung: THREE.Mesh;
  private rightLung: THREE.Mesh;
  private trachea: THREE.Mesh;
  private leftBronchus: THREE.Mesh;
  private rightBronchus: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0xff9999);
  private inflameColor = new THREE.Color(0xcc1111);

  constructor() {
    this.group = new THREE.Group();

    const airwayMat = new THREE.MeshPhongMaterial({
      color: 0xffccbb,
      transparent: true,
      opacity: 0.92,
      shininess: 40,
      emissive: 0xff9988,
      emissiveIntensity: 0.15,
    });

    // Trachea
    const tracheaGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.7, 12);
    this.trachea = new THREE.Mesh(tracheaGeo, airwayMat.clone());
    this.trachea.position.set(0, 0.9, 0);
    this.group.add(this.trachea);

    // Bronchi
    const bronchusGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.45, 8);
    this.leftBronchus = new THREE.Mesh(bronchusGeo, airwayMat.clone());
    this.leftBronchus.position.set(-0.28, 0.47, 0);
    this.leftBronchus.rotation.z = Math.PI / 5;
    this.group.add(this.leftBronchus);

    this.rightBronchus = new THREE.Mesh(bronchusGeo, airwayMat.clone());
    this.rightBronchus.position.set(0.28, 0.47, 0);
    this.rightBronchus.rotation.z = -Math.PI / 5;
    this.group.add(this.rightBronchus);

    // Lungs
    const lungGeo = new THREE.SphereGeometry(0.5, 16, 16);
    const lungMat = new THREE.MeshPhongMaterial({
      color: 0xff9999,
      transparent: true,
      opacity: 0.92,
      shininess: 35,
      emissive: 0xff6666,
      emissiveIntensity: 0.2,
    });

    this.leftLung = new THREE.Mesh(lungGeo, lungMat.clone());
    this.leftLung.scale.set(0.85, 1.3, 0.65);
    this.leftLung.position.set(-0.5, 0.15, 0);
    this.group.add(this.leftLung);

    this.rightLung = new THREE.Mesh(lungGeo, lungMat.clone());
    this.rightLung.scale.set(0.95, 1.35, 0.7);
    this.rightLung.position.set(0.5, 0.15, 0);
    this.group.add(this.rightLung);

    this.group.position.set(0, 1.2, 0);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    for (const lung of [this.leftLung, this.rightLung]) {
      const mat = lung.material as THREE.MeshPhongMaterial;
      mat.color.copy(color);
      mat.opacity = 0.88 + t * 0.1;
    }
  }

  setGlow(intensity: number, color: number) {
    for (const lung of [this.leftLung, this.rightLung]) {
      const mat = lung.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(intensity > 0.05 ? color : 0xff6666);
      mat.emissiveIntensity = Math.max(0.2, intensity * 0.4);
    }
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    for (const lung of [this.leftLung, this.rightLung]) {
      const mat = lung.material as THREE.MeshPhongMaterial;
      mat.opacity = 0.92 - level * 0.15;
    }
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
