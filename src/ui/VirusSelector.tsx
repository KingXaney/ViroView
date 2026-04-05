import type { VirusId } from '../types';
import { VIRUS_LIST } from '../data/viruses';

interface Props {
  selected: VirusId;
  onSelect: (id: VirusId) => void;
}

const panelStyle: React.CSSProperties = {
  position: 'absolute',
  top: 20,
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: 8,
  background: 'rgba(5, 15, 35, 0.82)',
  border: '1px solid rgba(100,160,255,0.2)',
  borderRadius: 14,
  padding: '8px 12px',
  backdropFilter: 'blur(12px)',
  zIndex: 100,
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
};

export function VirusSelector({ selected, onSelect }: Props) {
  return (
    <div style={panelStyle}>
      {VIRUS_LIST.map(v => {
        const isActive = v.id === selected;
        return (
          <button
            key={v.id}
            onClick={() => onSelect(v.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 16px',
              borderRadius: 10,
              border: isActive
                ? '1px solid rgba(100,160,255,0.5)'
                : '1px solid transparent',
              background: isActive
                ? 'rgba(100,160,255,0.12)'
                : 'transparent',
              color: isActive ? '#e0eaff' : '#7090c0',
              fontSize: 13,
              fontWeight: isActive ? 600 : 400,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(100,160,255,0.06)';
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
              }
            }}
          >
            <div style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: `#${v.color.toString(16).padStart(6, '0')}`,
              boxShadow: isActive ? `0 0 8px #${v.color.toString(16).padStart(6, '0')}80` : 'none',
            }} />
            {v.name}
          </button>
        );
      })}
    </div>
  );
}
