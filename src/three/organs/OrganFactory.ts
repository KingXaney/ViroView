import * as THREE from 'three';
import type { OrganId } from '../../types';
import { LungsOrgan } from './LungsOrgan';
import { HeartOrgan } from './HeartOrgan';
import { LiverOrgan } from './LiverOrgan';
import { BrainOrgan } from './BrainOrgan';
import { KidneysOrgan } from './KidneysOrgan';
import { IntestinesOrgan } from './IntestinesOrgan';

export interface OrganInstance {
  object3D: THREE.Group;
  setInflammation(t: number): void;
  setGlow(intensity: number, color: number): void;
  setDamage(level: number): void;
  setVisible(visible: boolean): void;
  update?(time: number): void;
}

export function createOrgan(id: OrganId): OrganInstance {
  switch (id) {
    case 'lungs': return new LungsOrgan();
    case 'heart': return new HeartOrgan();
    case 'liver': return new LiverOrgan();
    case 'brain': return new BrainOrgan();
    case 'kidneys': return new KidneysOrgan();
    case 'intestines': return new IntestinesOrgan();
  }
}
