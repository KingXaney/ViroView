import { useState, useRef, useCallback } from 'react';
import type { VirusId, OrganId, LayerId, OrganStageEffect } from '../types';
import { VIRUSES } from '../data/viruses';

const DEFAULT_LAYERS: LayerId[] = ['viral_particles', 'immune_system', 'organ_systems', 'symptoms'];

export function useSimulationState() {
  const [selectedVirus, setSelectedVirusState] = useState<VirusId>('covid19');
  const [currentStage, setCurrentStage] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [activeLayers, setActiveLayers] = useState<Set<LayerId>>(new Set(DEFAULT_LAYERS));
  const [focusedOrgan, setFocusedOrgan] = useState<OrganId | null>(null);
  const [showScientific, setShowScientific] = useState(false);

  // Refs for animation loop access (avoid re-renders)
  const stageRef = useRef(currentStage);
  const progressRef = useRef(stageProgress);
  const virusRef = useRef(selectedVirus);
  const playingRef = useRef(isPlaying);
  const speedRef = useRef(playbackSpeed);
  const layersRef = useRef(activeLayers);

  stageRef.current = currentStage;
  progressRef.current = stageProgress;
  virusRef.current = selectedVirus;
  playingRef.current = isPlaying;
  speedRef.current = playbackSpeed;
  layersRef.current = activeLayers;

  const virus = VIRUSES[selectedVirus];

  const setSelectedVirus = useCallback((id: VirusId) => {
    setSelectedVirusState(id);
    setCurrentStage(0);
    setStageProgress(0);
    setIsPlaying(false);
    setFocusedOrgan(null);
  }, []);

  const toggleLayer = useCallback((layerId: LayerId) => {
    setActiveLayers(prev => {
      const next = new Set(prev);
      if (next.has(layerId)) next.delete(layerId);
      else next.add(layerId);
      return next;
    });
  }, []);

  const jumpToStage = useCallback((stageIndex: number) => {
    setCurrentStage(stageIndex);
    setStageProgress(0);
  }, []);

  const togglePlayback = useCallback(() => {
    setIsPlaying(p => !p);
  }, []);

  // Compute interpolated organ effects for current point in timeline
  const computeOrganEffects = useCallback((): Record<OrganId, OrganStageEffect> => {
    const v = VIRUSES[virusRef.current];
    const stage = v.stages[stageRef.current];
    const nextStage = v.stages[Math.min(stageRef.current + 1, v.stages.length - 1)];
    const t = progressRef.current;

    const result: Partial<Record<OrganId, OrganStageEffect>> = {};
    const allOrgans: OrganId[] = ['lungs', 'heart', 'liver', 'brain', 'kidneys', 'intestines'];

    for (const organId of allOrgans) {
      const current = stage.organEffects[organId];
      const next = nextStage.organEffects[organId];

      if (!current && !next) {
        result[organId] = { inflammation: 0, viralLoad: 0, damageLevel: 0, glowIntensity: 0, glowColor: 0x000000 };
        continue;
      }

      const c = current || { inflammation: 0, viralLoad: 0, damageLevel: 0, glowIntensity: 0, glowColor: 0x000000 };
      const n = next || c;

      result[organId] = {
        inflammation: c.inflammation + (n.inflammation - c.inflammation) * t,
        viralLoad: c.viralLoad + (n.viralLoad - c.viralLoad) * t,
        damageLevel: c.damageLevel + (n.damageLevel - c.damageLevel) * t,
        glowIntensity: c.glowIntensity + (n.glowIntensity - c.glowIntensity) * t,
        glowColor: c.glowColor, // Don't interpolate color hex, use current stage's
      };
    }

    return result as Record<OrganId, OrganStageEffect>;
  }, []);

  // Compute total viral load across all organs (for particle count)
  const computeTotalViralLoad = useCallback((): number => {
    const effects = computeOrganEffects();
    const v = VIRUSES[virusRef.current];
    let total = 0;
    for (const organId of v.targetOrgans) {
      total += effects[organId]?.viralLoad || 0;
    }
    return Math.min(total / v.targetOrgans.length, 1);
  }, [computeOrganEffects]);

  // Compute immune activity (peaks during immune_response stage)
  const computeImmuneActivity = useCallback((): number => {
    const effects = computeOrganEffects();
    const v = VIRUSES[virusRef.current];
    let total = 0;
    for (const organId of v.targetOrgans) {
      total += effects[organId]?.inflammation || 0;
    }
    return Math.min(total / v.targetOrgans.length, 1);
  }, [computeOrganEffects]);

  // Current day calculation
  const currentDay = (() => {
    const stage = virus.stages[currentStage];
    const daySpan = stage.dayRange[1] - stage.dayRange[0];
    return stage.dayRange[0] + daySpan * stageProgress;
  })();

  const totalDays = virus.stages[virus.stages.length - 1].dayRange[1];

  return {
    selectedVirus,
    setSelectedVirus,
    currentStage,
    setCurrentStage,
    stageProgress,
    setStageProgress,
    isPlaying,
    setIsPlaying,
    togglePlayback,
    playbackSpeed,
    setPlaybackSpeed,
    activeLayers,
    toggleLayer,
    focusedOrgan,
    setFocusedOrgan,
    showScientific,
    setShowScientific,
    jumpToStage,
    virus,
    currentDay,
    totalDays,
    // Refs for animation loop
    stageRef,
    progressRef,
    virusRef,
    playingRef,
    speedRef,
    layersRef,
    // Computed values
    computeOrganEffects,
    computeTotalViralLoad,
    computeImmuneActivity,
  };
}
