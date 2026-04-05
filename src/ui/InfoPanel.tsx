import type { VirusDefinition, OrganId } from '../types';
import { ORGAN_DATA } from '../data/organs';

interface Props {
  virus: VirusDefinition;
  currentStage: number;
  stageProgress: number;
  showScientific: boolean;
  onToggleScientific: () => void;
  focusedOrgan: OrganId | null;
  computeOrganEffects: () => Record<OrganId, { inflammation: number; viralLoad: number; damageLevel: number; glowIntensity: number; glowColor: number }>;
}

function Bar({ value, color, label }: { value: number; color: string; label: string }) {
  const pct = Math.round(value * 100);
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3, fontSize: 11 }}>
        <span style={{ color: '#aabbd8' }}>{label}</span>
        <span style={{ color: '#e0eaff', fontWeight: 600 }}>{pct}%</span>
      </div>
      <div style={{
        height: 6, borderRadius: 3,
        background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: color,
          borderRadius: 3,
          transition: 'width 0.3s ease',
        }} />
      </div>
    </div>
  );
}

export function InfoPanel({
  virus, currentStage, showScientific, onToggleScientific,
  focusedOrgan, computeOrganEffects,
}: Props) {
  const stage = virus.stages[currentStage];
  const effects = computeOrganEffects();

  return (
    <div style={{
      position: 'absolute',
      top: 80,
      right: 20,
      background: 'rgba(5, 15, 35, 0.85)',
      border: '1px solid rgba(100,160,255,0.2)',
      borderRadius: 14,
      padding: '16px 20px',
      color: '#ccd6f0',
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      fontSize: 13,
      width: 280,
      maxHeight: 'calc(100vh - 180px)',
      overflowY: 'auto',
      backdropFilter: 'blur(12px)',
      zIndex: 100,
    }}>
      {/* Virus header */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#e8f0ff' }}>
          {virus.name}
        </div>
        <div style={{ fontSize: 11, color: '#5878a0', fontStyle: 'italic' }}>
          {virus.scientificName}
        </div>
      </div>

      {/* Current stage */}
      <div style={{
        padding: '8px 12px',
        borderRadius: 8,
        background: 'rgba(255,255,255,0.04)',
        marginBottom: 14,
      }}>
        <div style={{ fontSize: 12, color: '#88aadd', fontWeight: 600, marginBottom: 4 }}>
          Stage: {stage.name}
        </div>
        <div style={{ fontSize: 12, color: '#8899bb', lineHeight: 1.5 }}>
          {showScientific ? stage.scientificDescription : stage.description}
        </div>
      </div>

      {/* Simple/Scientific toggle */}
      <button
        onClick={onToggleScientific}
        style={{
          width: '100%',
          padding: '6px',
          borderRadius: 6,
          border: '1px solid rgba(100,160,255,0.2)',
          background: showScientific ? 'rgba(100,160,255,0.1)' : 'transparent',
          color: '#7090c0',
          fontSize: 11,
          cursor: 'pointer',
          marginBottom: 14,
        }}
      >
        {showScientific ? 'Show Simple' : 'Show Scientific'}
      </button>

      {/* Affected organs */}
      <div style={{ fontSize: 12, color: '#7090c0', fontWeight: 600, marginBottom: 8 }}>
        Affected Organs
      </div>
      {virus.targetOrgans.map(organId => {
        const organ = ORGAN_DATA[organId];
        const effect = effects[organId];
        const isFocused = focusedOrgan === organId;
        return (
          <div key={organId} style={{
            padding: '8px 10px',
            borderRadius: 8,
            background: isFocused ? 'rgba(100,160,255,0.08)' : 'transparent',
            border: isFocused ? '1px solid rgba(100,160,255,0.2)' : '1px solid transparent',
            marginBottom: 6,
          }}>
            <div style={{ fontSize: 12, color: '#aaccee', fontWeight: 600, marginBottom: 6 }}>
              {organ.name}
            </div>
            <Bar value={effect?.inflammation || 0} color="#FF9800" label="Inflammation" />
            <Bar value={effect?.viralLoad || 0} color="#F44336" label="Viral Load" />
            <Bar value={effect?.damageLevel || 0} color="#9C27B0" label="Tissue Damage" />
          </div>
        );
      })}

      {/* Symptoms */}
      <div style={{
        marginTop: 14,
        paddingTop: 12,
        borderTop: '1px solid rgba(100,160,255,0.12)',
      }}>
        <div style={{ fontSize: 12, color: '#7090c0', fontWeight: 600, marginBottom: 8 }}>
          Symptoms
        </div>
        {virus.symptoms.map((symptom, i) => {
          const showActive = currentStage >= Math.floor(i * 5 / virus.symptoms.length) + 1;
          return (
            <div key={symptom} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '3px 0',
              opacity: showActive ? 1 : 0.35,
            }}>
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: showActive ? '#ff8844' : '#334455',
              }} />
              <span style={{ fontSize: 11, color: showActive ? '#ccd6f0' : '#506080' }}>
                {symptom}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
