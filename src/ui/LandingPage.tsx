import { useEffect, useRef } from 'react';

interface Props {
  onStart: () => void;
}

export function LandingPage({ onStart }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Floating particle animation on landing
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; hue: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3,
        size: 1.5 + Math.random() * 2.5,
        opacity: 0.1 + Math.random() * 0.3,
        hue: 200 + Math.random() * 40,
      });
    }

    const animate = () => {
      animId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 60%, 60%, ${p.opacity})`;
        ctx.fill();

        // Glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 60%, 60%, ${p.opacity * 0.15})`;
        ctx.fill();
      }

      // Draw connections between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(215, 50%, 55%, ${0.08 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at 30% 50%, #0c1a30 0%, #060d1a 60%, #030812 100%)',
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Particle background */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      {/* Decorative rings */}
      <div style={{
        position: 'absolute',
        width: 500,
        height: 500,
        border: '1px solid rgba(100,160,255,0.06)',
        borderRadius: '50%',
        animation: 'ringPulse 6s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        width: 380,
        height: 380,
        border: '1px solid rgba(100,160,255,0.09)',
        borderRadius: '50%',
        animation: 'ringPulse 6s ease-in-out infinite 1.5s',
      }} />
      <div style={{
        position: 'absolute',
        width: 260,
        height: 260,
        border: '1px solid rgba(100,160,255,0.04)',
        borderRadius: '50%',
        animation: 'ringPulse 6s ease-in-out infinite 3s',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <div style={{
          fontSize: 12,
          letterSpacing: 5,
          color: 'rgba(100,160,255,0.5)',
          textTransform: 'uppercase',
          marginBottom: 12,
          fontWeight: 500,
        }}>
          Interactive 3D Visualization
        </div>

        <h1 style={{
          fontSize: 80,
          fontWeight: 800,
          color: '#e8f0ff',
          margin: 0,
          letterSpacing: -3,
          textShadow: '0 0 60px rgba(80, 140, 255, 0.25), 0 0 120px rgba(80, 140, 255, 0.08)',
          lineHeight: 1,
        }}>
          ViroView
        </h1>

        <p style={{
          fontSize: 16,
          color: 'rgba(130, 160, 210, 0.7)',
          maxWidth: 480,
          textAlign: 'center',
          lineHeight: 1.7,
          margin: '20px auto 36px',
          fontWeight: 400,
        }}>
          Explore how viruses affect the human body through real-time
          3D visualization. Watch infection progression, examine organ impacts,
          and understand biological mechanisms visually.
        </p>

        <button
          id="start-button"
          onClick={onStart}
          style={{
            background: 'linear-gradient(135deg, rgba(60,130,255,0.2), rgba(60,130,255,0.08))',
            border: '1px solid rgba(100,160,255,0.35)',
            color: '#b8d4ff',
            padding: '14px 44px',
            borderRadius: 12,
            fontSize: 16,
            fontWeight: 600,
            cursor: 'pointer',
            letterSpacing: 0.5,
            backdropFilter: 'blur(8px)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(60,130,255,0.35), rgba(60,130,255,0.15))';
            e.currentTarget.style.borderColor = 'rgba(100,160,255,0.65)';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 40px rgba(60,130,255,0.2), 0 0 0 1px rgba(100,160,255,0.1)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(60,130,255,0.2), rgba(60,130,255,0.08))';
            e.currentTarget.style.borderColor = 'rgba(100,160,255,0.35)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Start Exploring →
        </button>

        {/* Virus cards preview */}
        <div style={{
          display: 'flex',
          gap: 20,
          marginTop: 50,
          justifyContent: 'center',
        }}>
          {[
            { name: 'COVID-19', color: '#ff6633', icon: '🦠' },
            { name: 'Influenza', color: '#44bb66', icon: '🫁' },
            { name: 'HIV', color: '#aa44ff', icon: '🧬' },
            { name: 'Ebola', color: '#ff2244', icon: '🩸' },
          ].map(v => (
            <div key={v.name} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 10,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              fontSize: 12,
              color: 'rgba(180, 200, 230, 0.5)',
              fontWeight: 500,
            }}>
              <span>{v.icon}</span>
              <span>{v.name}</span>
              <div style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: v.color,
                opacity: 0.6,
                boxShadow: `0 0 6px ${v.color}50`,
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: 'absolute',
        bottom: 24,
        fontSize: 11,
        color: 'rgba(80, 110, 160, 0.35)',
        letterSpacing: 0.5,
      }}>
        Educational 3D Virus Simulator — Built with Three.js & React
      </div>

      <style>{`
        @keyframes ringPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.08); opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
