export type VirusId = 'covid19' | 'influenza' | 'hiv' | 'ebola';
export type OrganId = 'lungs' | 'heart' | 'liver' | 'brain' | 'kidneys' | 'intestines';
export type StageId = 'entry' | 'replication' | 'immune_response' | 'symptom_onset' | 'outcome';
export type LayerId = 'viral_particles' | 'immune_system' | 'organ_systems' | 'symptoms';

export interface OrganStageEffect {
  inflammation: number;   // 0-1
  viralLoad: number;      // 0-1
  damageLevel: number;    // 0-1
  glowIntensity: number;  // 0-1
  glowColor: number;      // hex
}

export interface StageDefinition {
  id: StageId;
  name: string;
  dayRange: [number, number];
  description: string;
  scientificDescription: string;
  organEffects: Partial<Record<OrganId, OrganStageEffect>>;
}

export interface VirusDefinition {
  id: VirusId;
  name: string;
  scientificName: string;
  description: string;
  color: number;
  particleSize: number;
  targetOrgans: OrganId[];
  stages: StageDefinition[];
  symptoms: string[];
}

export interface OrganMeta {
  id: OrganId;
  name: string;
  position: [number, number, number];
  baseColor: number;
  description: string;
}
