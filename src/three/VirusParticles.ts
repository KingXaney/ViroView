import * as THREE from 'three';
import type { OrganId } from '../types';
import { ORGAN_DATA } from '../data/organs';

const MAX_PARTICLES = 250;

interface Particle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  phase: number;
  targetOrgan: number; // index into targetOrgans
}

export class VirusParticles {
  private mesh: THREE.InstancedMesh;
  private particles: Particle[] = [];
  private _matrix = new THREE.Matrix4();
  private material: THREE.MeshBasicMaterial;

  constructor() {
    const geo = new THREE.SphereGeometry(0.04, 5, 5);
    this.material = new THREE.MeshBasicMaterial({ color: 0xff6633 });
    this.mesh = new THREE.InstancedMesh(geo, this.material, MAX_PARTICLES);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          Math.random() * 3,
          (Math.random() - 0.5) * 1.5
        ),
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.01,
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.008
        ),
        phase: Math.random() * Math.PI * 2,
        targetOrgan: Math.floor(Math.random() * 3),
      });
    }

    // Initially hide all
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this._matrix.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, this._matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  setColor(hex: number) {
    this.material.color.setHex(hex);
  }

  setTargetOrgans(organIds: OrganId[]) {
    const positions = organIds.map(id => {
      const meta = ORGAN_DATA[id];
      return new THREE.Vector3(...meta.position);
    });
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      p.targetOrgan = i % positions.length;
      const target = positions[p.targetOrgan];
      // Reinitialize near target organ
      p.pos.set(
        target.x + (Math.random() - 0.5) * 0.8,
        target.y + (Math.random() - 0.5) * 0.8,
        target.z + (Math.random() - 0.5) * 0.6
      );
    }
  }

  update(time: number, viralLoad: number, targetOrgans: OrganId[]) {
    const visibleCount = Math.round(viralLoad * MAX_PARTICLES);
    const positions = targetOrgans.map(id => {
      const meta = ORGAN_DATA[id];
      return new THREE.Vector3(...meta.position);
    });

    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (i >= visibleCount) {
        this._matrix.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, this._matrix);
        continue;
      }

      const p = this.particles[i];
      const target = positions[p.targetOrgan % positions.length] || new THREE.Vector3(0, 1, 0);

      // Drift toward target organ with sinusoidal motion
      const dx = target.x - p.pos.x;
      const dy = target.y - p.pos.y;
      const dz = target.z - p.pos.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      // Gentle pull toward organ
      if (dist > 0.8) {
        p.pos.x += dx * 0.002;
        p.pos.y += dy * 0.002;
        p.pos.z += dz * 0.002;
      }

      // Sinusoidal drift
      p.pos.x += Math.sin(time * 0.6 + p.phase) * 0.006;
      p.pos.y += Math.cos(time * 0.4 + p.phase * 1.3) * 0.004;
      p.pos.z += Math.sin(time * 0.5 + p.phase * 0.7) * 0.005;

      // Bounce back if too far from target
      if (dist > 1.5) {
        p.pos.x += dx * 0.01;
        p.pos.y += dy * 0.01;
        p.pos.z += dz * 0.01;
      }

      this._matrix.makeTranslation(p.pos.x, p.pos.y, p.pos.z);
      this.mesh.setMatrixAt(i, this._matrix);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
  }

  get object3D(): THREE.InstancedMesh { return this.mesh; }
}
