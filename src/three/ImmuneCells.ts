import * as THREE from 'three';
import type { OrganId } from '../types';
import { ORGAN_DATA } from '../data/organs';

const MAX_CELLS = 120;

interface Cell {
  pos: THREE.Vector3;
  phase: number;
  speed: number;
  targetOrgan: number;
}

export class ImmuneCells {
  private mesh: THREE.InstancedMesh;
  private cells: Cell[] = [];
  private _matrix = new THREE.Matrix4();

  constructor() {
    const geo = new THREE.SphereGeometry(0.025, 4, 4);
    const mat = new THREE.MeshBasicMaterial({ color: 0x44aaff });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX_CELLS);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    for (let i = 0; i < MAX_CELLS; i++) {
      this.cells.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 3,
          Math.random() * 4 - 1,
          (Math.random() - 0.5) * 2
        ),
        phase: Math.random() * Math.PI * 2,
        speed: 0.003 + Math.random() * 0.005,
        targetOrgan: Math.floor(Math.random() * 3),
      });
      this._matrix.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, this._matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  update(time: number, immuneActivity: number, targetOrgans: OrganId[]) {
    const visibleCount = Math.round(immuneActivity * MAX_CELLS);
    const positions = targetOrgans.map(id => {
      const meta = ORGAN_DATA[id];
      return new THREE.Vector3(...meta.position);
    });

    for (let i = 0; i < MAX_CELLS; i++) {
      if (i >= visibleCount) {
        this._matrix.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, this._matrix);
        continue;
      }

      const c = this.cells[i];
      const target = positions[c.targetOrgan % positions.length] || new THREE.Vector3(0, 1, 0);

      // Converge toward infected organs
      const dx = target.x - c.pos.x;
      const dy = target.y - c.pos.y;
      const dz = target.z - c.pos.z;

      c.pos.x += dx * c.speed + Math.sin(time * 1.2 + c.phase) * 0.004;
      c.pos.y += dy * c.speed + Math.cos(time * 0.8 + c.phase * 1.5) * 0.003;
      c.pos.z += dz * c.speed + Math.sin(time * 0.9 + c.phase * 0.8) * 0.004;

      // Orbit near target when close
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 0.4) {
        c.pos.x += Math.cos(time * 2 + c.phase) * 0.008;
        c.pos.y += Math.sin(time * 1.5 + c.phase) * 0.006;
        c.pos.z += Math.cos(time * 1.8 + c.phase * 1.2) * 0.007;
      }

      this._matrix.makeTranslation(c.pos.x, c.pos.y, c.pos.z);
      this.mesh.setMatrixAt(i, this._matrix);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
  }

  get object3D(): THREE.InstancedMesh { return this.mesh; }
}
