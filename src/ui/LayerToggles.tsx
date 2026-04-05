import type { LayerId } from '../types';

interface Props {
  activeLayers: Set<LayerId>;
  onToggle: (layerId: LayerId) => void;
}

const LAYERS: { id: LayerId; label: string; color: string }[] = [
  { id: 'viral_particles', label: 'Viral Particles', color: '#ff6633' },
  { id: 'immune_system', label: 'Immune System', color: '#44aaff' },
  { id: 'organ_systems', label: 'Organ Systems', color: '#88cc88' },
  { id: 'symptoms', label: 'Damage Overlay', color: '#cc44ff' },
];

export function LayerToggles({ activeLayers, onToggle }: Props) {
  return (
    <div style={{
      position: 'absolute',
      top: 80,
      left: 20,
      background: 'rgba(5, 15, 35, 0.82)',
      border: '1px solid rgba(100,160,255,0.2)',
      borderRadius: 12,
      padding: '12px 14px',
      backdropFilter: 'blur(12px)',
      zIndex: 100,
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    }}>
      <div style={{ fontSize: 11, color: '#5878a0', fontWeight: 600, marginBottom: 8, letterSpacing: 0.5 }}>
        LAYERS
      </div>
      {LAYERS.map(layer => {
        const active = activeLayers.has(layer.id);
        return (
          <button
            key={layer.id}
            onClick={() => onToggle(layer.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              width: '100%',
              padding: '6px 8px',
              marginBottom: 4,
              borderRadius: 8,
              border: 'none',
              background: active ? 'rgba(255,255,255,0.04)' : 'transparent',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            {/* Toggle indicator */}
            <div style={{
              width: 28,
              height: 16,
              borderRadius: 8,
              background: active ? `${layer.color}30` : 'rgba(255,255,255,0.06)',
              border: `1px solid ${active ? `${layer.color}60` : 'rgba(255,255,255,0.1)'}`,
              position: 'relative',
              transition: 'all 0.2s ease',
            }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: active ? layer.color : '#445566',
                position: 'absolute',
                top: 2,
                left: active ? 15 : 2,
                transition: 'all 0.2s ease',
                boxShadow: active ? `0 0 6px ${layer.color}80` : 'none',
              }} />
            </div>
            <span style={{
              fontSize: 12,
              color: active ? '#ccd6f0' : '#506080',
              fontWeight: active ? 500 : 400,
            }}>
              {layer.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
