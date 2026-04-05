import { useState, useCallback } from 'react';
import { LandingPage } from './ui/LandingPage';
import { BodyScene } from './three/BodyScene';
import { VirusSelector } from './ui/VirusSelector';
import { Timeline } from './ui/Timeline';
import { InfoPanel } from './ui/InfoPanel';
import { LayerToggles } from './ui/LayerToggles';
import { OrganTooltip } from './ui/OrganTooltip';
import { useSimulationState } from './state/useSimulationState';
import type { OrganId, VirusId } from './types';
import './App.css';

type AppView = 'landing' | 'simulation';

function App() {
  const [view, setView] = useState<AppView>('landing');
  const [hoveredOrgan, setHoveredOrgan] = useState<OrganId | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [showHint, setShowHint] = useState(true);

  const sim = useSimulationState();

  const handleStart = useCallback(() => {
    setView('simulation');
    // Hide the interaction hint after 6s
    setTimeout(() => setShowHint(false), 6000);
  }, []);

  const handleBackToLanding = useCallback(() => {
    setView('landing');
  }, []);

  const handleOrganClick = useCallback((organId: OrganId | null) => {
    sim.setFocusedOrgan(organId);
  }, [sim]);

  const handleOrganHover = useCallback((organId: OrganId | null, x: number, y: number) => {
    setHoveredOrgan(organId);
    setHoverPos({ x, y });
  }, []);

  const handleVirusSelect = useCallback((id: VirusId) => {
    sim.setSelectedVirus(id);
  }, [sim]);

  // Landing page
  if (view === 'landing') {
    return (
      <div className="app landing-enter">
        <LandingPage onStart={handleStart} />
      </div>
    );
  }

  // Simulation view
  return (
    <div className="app scene-enter">
      {/* Full-viewport 3D scene */}
      <div className="scene-container">
        <BodyScene
          stageRef={sim.stageRef}
          progressRef={sim.progressRef}
          virusRef={sim.virusRef}
          playingRef={sim.playingRef}
          speedRef={sim.speedRef}
          layersRef={sim.layersRef}
          computeOrganEffects={sim.computeOrganEffects}
          computeTotalViralLoad={sim.computeTotalViralLoad}
          computeImmuneActivity={sim.computeImmuneActivity}
          setStageProgress={sim.setStageProgress}
          setCurrentStage={sim.setCurrentStage}
          onOrganClick={handleOrganClick}
          onOrganHover={handleOrganHover}
          focusedOrgan={sim.focusedOrgan}
        />
      </div>

      {/* Logo watermark */}
      <div className="logo-watermark">
        <div>
          <div className="logo-text">ViroView</div>
          <div className="logo-sub">Virus Visualization</div>
        </div>
      </div>

      {/* UI Controls Overlay */}
      <div className="controls-overlay">
        {/* Virus selector (top center) */}
        <VirusSelector
          selected={sim.selectedVirus}
          onSelect={handleVirusSelect}
        />

        {/* Layer toggles (top left, below logo) */}
        <LayerToggles
          activeLayers={sim.activeLayers}
          onToggle={sim.toggleLayer}
        />

        {/* Info panel (right side) */}
        <InfoPanel
          virus={sim.virus}
          currentStage={sim.currentStage}
          stageProgress={sim.stageProgress}
          showScientific={sim.showScientific}
          onToggleScientific={() => sim.setShowScientific(!sim.showScientific)}
          focusedOrgan={sim.focusedOrgan}
          computeOrganEffects={sim.computeOrganEffects}
        />

        {/* Timeline (bottom center) */}
        <Timeline
          virus={sim.virus}
          currentStage={sim.currentStage}
          stageProgress={sim.stageProgress}
          isPlaying={sim.isPlaying}
          playbackSpeed={sim.playbackSpeed}
          currentDay={sim.currentDay}
          totalDays={sim.totalDays}
          onTogglePlay={sim.togglePlayback}
          onSetSpeed={sim.setPlaybackSpeed}
          onJumpToStage={sim.jumpToStage}
        />

        {/* Organ hover tooltip */}
        <OrganTooltip
          organId={hoveredOrgan}
          x={hoverPos.x}
          y={hoverPos.y}
        />
      </div>

      {/* Interaction hint (fades out) */}
      {showHint && (
        <div className="help-hint">
          🖱️ Drag to rotate &nbsp;·&nbsp; Scroll to zoom &nbsp;·&nbsp; Click organs to explore
        </div>
      )}

      {/* Back button */}
      <button className="back-button" onClick={handleBackToLanding}>
        ← Back
      </button>
    </div>
  );
}

export default App;
