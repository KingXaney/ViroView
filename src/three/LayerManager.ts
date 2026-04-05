import type { LayerId } from '../types';
import type { VirusParticles } from './VirusParticles';
import type { ImmuneCells } from './ImmuneCells';
import type { DamageOverlay } from './DamageOverlay';
import type { HumanBodyModel } from './HumanBodyModel';
import type { OrganInstance } from './organs/OrganFactory';

export class LayerManager {
  private virusParticles: VirusParticles;
  private immuneCells: ImmuneCells;
  private damageOverlay: DamageOverlay;
  private bodyModel: HumanBodyModel;
  private organs: Map<string, OrganInstance>;

  constructor(
    virusParticles: VirusParticles,
    immuneCells: ImmuneCells,
    damageOverlay: DamageOverlay,
    bodyModel: HumanBodyModel,
    organs: Map<string, OrganInstance>,
  ) {
    this.virusParticles = virusParticles;
    this.immuneCells = immuneCells;
    this.damageOverlay = damageOverlay;
    this.bodyModel = bodyModel;
    this.organs = organs;
  }

  setLayerActive(layerId: LayerId, active: boolean) {
    switch (layerId) {
      case 'viral_particles':
        this.virusParticles.object3D.visible = active;
        break;
      case 'immune_system':
        this.immuneCells.object3D.visible = active;
        break;
      case 'organ_systems':
        this.bodyModel.setVisible(active);
        for (const organ of this.organs.values()) {
          organ.setVisible(active);
        }
        break;
      case 'symptoms':
        this.damageOverlay.setVisible(active);
        break;
    }
  }
}
