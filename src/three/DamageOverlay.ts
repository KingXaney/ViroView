import * as THREE from 'three';
import type { OrganId } from '../types';
import { ORGAN_DATA } from '../data/organs';

interface DamageNode {
  mesh: THREE.Mesh;
  organId: OrganId;
}

export class DamageOverlay {
  private nodes: DamageNode[] = [];
  private group: THREE.Group;

  constructor() {
    this.group = new THREE.Group();

    // Create a damage overlay sphere for each organ
    const geo = new THREE.SphereGeometry(0.5, 12, 12);
    for (const [id, meta] of Object.entries(ORGAN_DATA)) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x220000,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...meta.position);
      mesh.scale.setScalar(0.6);
      this.group.add(mesh);
      this.nodes.push({ mesh, organId: id as OrganId });
    }
  }

  setDamage(organId: OrganId, level: number) {
    const node = this.nodes.find(n => n.organId === organId);
    if (!node) return;
    const mat = node.mesh.material as THREE.MeshBasicMaterial;
    mat.opacity = level * 0.3;
    // Shift color from dark red to bright red with damage
    const r = 0.3 + level * 0.7;
    mat.color.setRGB(r, 0, 0);
  }

  setVisible(visible: boolean) {
    this.group.visible = visible;
  }

  get object3D(): THREE.Group { return this.group; }
}
