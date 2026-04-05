import type { VirusDefinition } from '../types';

interface Props {
  virus: VirusDefinition;
  currentStage: number;
  stageProgress: number;
  isPlaying: boolean;
  playbackSpeed: number;
  currentDay: number;
  totalDays: number;
  onTogglePlay: () => void;
  onSetSpeed: (speed: number) => void;
  onJumpToStage: (index: number) => void;
}

const panelStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 20,
  left: '50%',
  transform: 'translateX(-50%)',
  background: 'rgba(5, 15, 35, 0.85)',
  border: '1px solid rgba(100,160,255,0.2)',
  borderRadius: 14,
  padding: '14px 20px',
  backdropFilter: 'blur(12px)',
  zIndex: 100,
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  minWidth: 600,
  maxWidth: '90vw',
};

const STAGE_COLORS = ['#44aa88', '#ffaa33', '#ff8844', '#ff4444', '#6688cc'];

export function Timeline({
  virus, currentStage, stageProgress, isPlaying, playbackSpeed,
  currentDay, totalDays, onTogglePlay, onSetSpeed, onJumpToStage,
}: Props) {
  // Calculate overall progress
  const overallProgress = (() => {
    let completed = 0;
    for (let i = 0; i < currentStage; i++) {
      const s = virus.stages[i];
      completed += s.dayRange[1] - s.dayRange[0];
    }
    const current = virus.stages[currentStage];
    const currentDays = current.dayRange[1] - current.dayRange[0];
    completed += currentDays * stageProgress;
    return completed / totalDays;
  })();

  return (
    <div style={panelStyle}>
      {/* Day counter and controls row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
      }}>
        <div style={{ color: '#7090c0', fontSize: 12 }}>
          Day <span style={{ color: '#e0eaff', fontWeight: 700, fontSize: 14 }}>
            {currentDay.toFixed(1)}
          </span>
          <span style={{ color: '#506080' }}> / {totalDays}</span>
        </div>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {/* Play/Pause */}
          <button
            onClick={onTogglePlay}
            style={{
              background: isPlaying
                ? 'rgba(255,100,100,0.15)'
                : 'rgba(100,200,100,0.15)',
              border: `1px solid ${isPlaying ? 'rgba(255,100,100,0.4)' : 'rgba(100,200,100,0.4)'}`,
              color: isPlaying ? '#ff8888' : '#88cc88',
              padding: '5px 14px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>

          {/* Speed buttons */}
          {[1, 2, 5].map(s => (
            <button
              key={s}
              onClick={() => onSetSpeed(s)}
              style={{
                background: playbackSpeed === s
                  ? 'rgba(100,160,255,0.15)'
                  : 'transparent',
                border: `1px solid ${playbackSpeed === s ? 'rgba(100,160,255,0.4)' : 'rgba(100,160,255,0.15)'}`,
                color: playbackSpeed === s ? '#aaccff' : '#506080',
                padding: '5px 10px',
                borderRadius: 6,
                fontSize: 11,
                cursor: 'pointer',
                fontWeight: playbackSpeed === s ? 600 : 400,
              }}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        height: 6,
        borderRadius: 3,
        background: 'rgba(255,255,255,0.06)',
        marginBottom: 12,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${overallProgress * 100}%`,
          background: 'linear-gradient(90deg, #4488cc, #66aaff)',
          borderRadius: 3,
          transition: 'width 0.1s linear',
        }} />
      </div>

      {/* Stage markers */}
      <div style={{ display: 'flex', gap: 4 }}>
        {virus.stages.map((stage, i) => {
          const isActive = i === currentStage;
          const isPast = i < currentStage;
          return (
            <button
              key={stage.id}
              onClick={() => onJumpToStage(i)}
              style={{
                flex: 1,
                padding: '6px 4px',
                borderRadius: 8,
                border: isActive
                  ? `1px solid ${STAGE_COLORS[i]}60`
                  : '1px solid transparent',
                background: isActive
                  ? `${STAGE_COLORS[i]}18`
                  : 'transparent',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <div style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: isPast || isActive ? STAGE_COLORS[i] : '#334455',
                margin: '0 auto 4px',
                boxShadow: isActive ? `0 0 8px ${STAGE_COLORS[i]}80` : 'none',
              }} />
              <div style={{
                fontSize: 10,
                color: isActive ? '#e0eaff' : isPast ? '#7090c0' : '#405060',
                fontWeight: isActive ? 600 : 400,
                lineHeight: 1.2,
              }}>
                {stage.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
