import { useEffect, useRef } from 'react';
import './CtaSection.css';

/* ── subtle particle field behind the card ── */
function CtaParticles() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 55 }, () => ({
      x:    Math.random() * canvas.width,
      y:    Math.random() * canvas.height,
      r:    0.6 + Math.random() * 1.4,
      vx:   (Math.random() - 0.5) * 0.25,
      vy:   (Math.random() - 0.5) * 0.25,
      a:    Math.random(),
      gold: Math.random() > 0.6,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.save();
        ctx.globalAlpha  = 0.25 + Math.abs(Math.sin(Date.now() * 0.001 + p.a)) * 0.4;
        ctx.fillStyle    = p.gold ? '#FFD700' : '#00e5ff';
        ctx.shadowColor  = p.gold ? '#FFD700' : '#00e5ff';
        ctx.shadowBlur   = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(render);
    };
    render();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="cta-particles" />;
}

export default function CtaSection() {
  return (
    <section className="cta-section">
      <CtaParticles />

      {/* border glow lines top & bottom */}
      <div className="cta-line cta-line--top" />
      <div className="cta-line cta-line--bottom" />

      <div className="cta-card">
        {/* inner card border pulse */}
        <div className="cta-card-border" />

        <h2 className="cta-headline">The Future of Finance is Here.</h2>

        <p className="cta-sub">
          Join the thousands of institutional investors and traders already leveraging the<br />
          Aether ecosystem for superior returns and uncompromised security.
        </p>

        <button className="cta-btn">
          <span className="cta-btn-text">GET STARTED NOW</span>
          <span className="cta-btn-glow" />
        </button>
      </div>
    </section>
  );
}
