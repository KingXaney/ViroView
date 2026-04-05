interface Props {
  onStart: () => void;
}

export function LandingPage({ onStart }: Props) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at center, #0a1628 0%, #060d1a 70%)',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      {/* Decorative rings */}
      <div style={{
        position: 'absolute',
        width: 400,
        height: 400,
        border: '1px solid rgba(100,160,255,0.08)',
        borderRadius: '50%',
        animation: 'pulse 4s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        width: 300,
        height: 300,
        border: '1px solid rgba(100,160,255,0.12)',
        borderRadius: '50%',
        animation: 'pulse 4s ease-in-out infinite 1s',
      }} />

      <div style={{
        fontSize: 14,
        letterSpacing: 6,
        color: '#4488cc',
        textTransform: 'uppercase',
        marginBottom: 16,
      }}>
        Interactive 3D Visualization
      </div>

      <h1 style={{
        fontSize: 72,
        fontWeight: 800,
        color: '#e8f0ff',
        margin: 0,
        letterSpacing: -2,
        textShadow: '0 0 40px rgba(100,160,255,0.3)',
      }}>
        ViroView
      </h1>

      <p style={{
        fontSize: 18,
        color: '#7090c0',
        maxWidth: 500,
        textAlign: 'center',
        lineHeight: 1.6,
        margin: '16px 0 40px',
      }}>
        Explore how viruses affect the human body through real-time
        3D visualization. Select a virus, watch infection progression,
        and understand biological mechanisms visually.
      </p>

      <button
        onClick={onStart}
        style={{
          background: 'linear-gradient(135deg, rgba(60,130,255,0.25), rgba(60,130,255,0.1))',
          border: '1px solid rgba(100,160,255,0.4)',
          color: '#aaccff',
          padding: '16px 48px',
          borderRadius: 12,
          fontSize: 18,
          fontWeight: 600,
          cursor: 'pointer',
          letterSpacing: 1,
          backdropFilter: 'blur(8px)',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(60,130,255,0.4), rgba(60,130,255,0.2))';
          e.currentTarget.style.borderColor = 'rgba(100,160,255,0.7)';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 32px rgba(60,130,255,0.2)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(60,130,255,0.25), rgba(60,130,255,0.1))';
          e.currentTarget.style.borderColor = 'rgba(100,160,255,0.4)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        Start Exploring
      </button>

      <div style={{
        position: 'absolute',
        bottom: 30,
        fontSize: 12,
        color: '#405070',
      }}>
        COVID-19 &middot; Influenza &middot; HIV &middot; Ebola
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
