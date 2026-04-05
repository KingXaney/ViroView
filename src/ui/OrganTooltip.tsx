import type { OrganId } from '../types';
import { ORGAN_DATA } from '../data/organs';

interface Props {
  organId: OrganId | null;
  x: number;
  y: number;
}

export function OrganTooltip({ organId, x, y }: Props) {
  if (!organId) return null;

  const organ = ORGAN_DATA[organId];

  return (
    <div style={{
      position: 'absolute',
      left: x + 15,
      top: y - 10,
      background: 'rgba(5, 15, 35, 0.9)',
      border: '1px solid rgba(100,160,255,0.3)',
      borderRadius: 8,
      padding: '8px 12px',
      backdropFilter: 'blur(8px)',
      zIndex: 200,
      pointerEvents: 'none',
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      whiteSpace: 'nowrap',
    }}>
      <div style={{ fontSize: 13, color: '#e0eaff', fontWeight: 600 }}>
        {organ.name}
      </div>
      <div style={{ fontSize: 11, color: '#7090c0', marginTop: 2 }}>
        Click to focus
      </div>
    </div>
  );
}
