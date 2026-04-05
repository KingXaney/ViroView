import * as THREE from 'three';

export class IntestinesOrgan {
  private coilMesh: THREE.Mesh;
  private outerMesh: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0xffcc99);
  private inflameColor = new THREE.Color(0xff5533);

  constructor() {
    this.group = new THREE.Group();

    // Small intestine - coiled tube
    const coilPoints: THREE.Vector3[] = [];
    const loops = 5;
    const segments = 80;
    for (let i = 0; i < segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * 2 * loops;
      const radius = 0.15 + t * 0.12;
      coilPoints.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        -t * 0.5,
        Math.sin(angle) * radius
      ));
    }
    const coilCurve = new THREE.CatmullRomCurve3(coilPoints);
    const coilGeo = new THREE.TubeGeometry(coilCurve, 60, 0.035, 6, false);
    const intestineMat = new THREE.MeshPhongMaterial({
      color: 0xffcc99,
      transparent: true,
      opacity: 0.92,
      shininess: 30,
      emissive: 0xcc8855,
      emissiveIntensity: 0.25,
    });
    this.coilMesh = new THREE.Mesh(coilGeo, intestineMat.clone());
    this.group.add(this.coilMesh);

    // Large intestine - U-shaped frame
    const outerPoints = [
      new THREE.Vector3(-0.4, 0.1, 0),
      new THREE.Vector3(-0.4, -0.3, 0),
      new THREE.Vector3(-0.2, -0.5, 0),
      new THREE.Vector3(0.2, -0.5, 0),
      new THREE.Vector3(0.4, -0.3, 0),
      new THREE.Vector3(0.4, 0.1, 0),
    ];
    const outerCurve = new THREE.CatmullRomCurve3(outerPoints);
    const outerGeo = new THREE.TubeGeometry(outerCurve, 30, 0.06, 8, false);
    this.outerMesh = new THREE.Mesh(outerGeo, intestineMat.clone());
    this.group.add(this.outerMesh);

    this.group.position.set(0, -0.7, 0.15);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    for (const mesh of [this.coilMesh, this.outerMesh]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.color.copy(color);
      mat.opacity = 0.88 + t * 0.1;
    }
  }

  setGlow(intensity: number, color: number) {
    for (const mesh of [this.coilMesh, this.outerMesh]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.emissive.setHex(intensity > 0.05 ? color : 0xcc8855);
      mat.emissiveIntensity = Math.max(0.25, intensity * 0.4);
    }
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    for (const mesh of [this.coilMesh, this.outerMesh]) {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      mat.opacity = 0.92 - level * 0.15;
    }
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
