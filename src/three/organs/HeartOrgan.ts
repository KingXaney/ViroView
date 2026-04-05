import * as THREE from 'three';

export class HeartOrgan {
  private body: THREE.Mesh;
  private aorta: THREE.Mesh;
  private group: THREE.Group;
  private baseColor = new THREE.Color(0xff4444);
  private inflameColor = new THREE.Color(0xff1111);
  constructor() {
    this.group = new THREE.Group();

    const heartMat = new THREE.MeshPhongMaterial({
      color: 0xff4444,
      transparent: true,
      opacity: 0.95,
      shininess: 40,
      emissive: 0xcc2222,
      emissiveIntensity: 0.25,
    });

    // Main heart body - slightly pointed sphere
    const bodyGeo = new THREE.SphereGeometry(0.28, 16, 16);
    this.body = new THREE.Mesh(bodyGeo, heartMat.clone());
    this.body.scale.set(1, 1.15, 0.85);
    this.body.rotation.z = -0.15;
    this.group.add(this.body);

    // Aorta
    const aortaGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.35, 8);
    const aortaMat = new THREE.MeshPhongMaterial({
      color: 0xdd5555,
      transparent: true,
      opacity: 0.9,
      shininess: 30,
      emissive: 0xaa3333,
      emissiveIntensity: 0.15,
    });
    this.aorta = new THREE.Mesh(aortaGeo, aortaMat);
    this.aorta.position.set(0.05, 0.25, 0);
    this.aorta.rotation.z = 0.2;
    this.group.add(this.aorta);

    // Pulmonary artery
    const paGeo = new THREE.CylinderGeometry(0.04, 0.06, 0.25, 8);
    const pa = new THREE.Mesh(paGeo, aortaMat.clone());
    pa.position.set(-0.08, 0.22, 0.05);
    pa.rotation.z = -0.3;
    this.group.add(pa);

    this.group.position.set(0.3, 1.5, 0.3);
  }

  update(time: number) {
    // Heartbeat pulse
    const beat = 1 + Math.sin(time * 4.5) * 0.04 + Math.sin(time * 9) * 0.015;
    this.body.scale.set(beat, beat * 1.15, beat * 0.85);
  }

  setInflammation(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    const color = new THREE.Color();
    color.lerpColors(this.baseColor, this.inflameColor, t);
    const mat = this.body.material as THREE.MeshPhongMaterial;
    mat.color.copy(color);
    mat.opacity = 0.9 + t * 0.08;
  }

  setGlow(intensity: number, color: number) {
    const mat = this.body.material as THREE.MeshPhongMaterial;
    mat.emissive.setHex(intensity > 0.05 ? color : 0xcc2222);
    mat.emissiveIntensity = Math.max(0.25, intensity * 0.4);
  }

  setDamage(level: number) {
    level = THREE.MathUtils.clamp(level, 0, 1);
    const mat = this.body.material as THREE.MeshPhongMaterial;
    mat.opacity = 0.95 - level * 0.15;
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
