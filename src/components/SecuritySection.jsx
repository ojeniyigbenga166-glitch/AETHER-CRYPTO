import { useEffect, useRef } from 'react';
import './SecuritySection.css';

/* ─────────────────────────────────────────────────────────
   Floating-coin canvas — 360° orbit + float animation
───────────────────────────────────────────────────────── */
function CoinOrbitCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width  = rect.width;
      canvas.height = rect.height;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);

    /* ── Coin class ─────────────────────────────────────── */
    class OrbitCoin {
      constructor(index, total) {
        this.index   = index;
        this.total   = total;
        this.isGold  = index % 2 === 0;

        /* Each coin gets its own orbit radius + speed */
        this.orbitR   = 80 + (index % 3) * 55 + Math.random() * 40; // 80-235 px
        this.orbitSpd = (0.004 + Math.random() * 0.008) * (Math.random() > 0.5 ? 1 : -1);
        this.angle    = (Math.PI * 2 * index) / total + Math.random() * 0.5;

        /* Gentle bob on top of orbit */
        this.bobAmp   = 6 + Math.random() * 10;
        this.bobFreq  = 0.8 + Math.random() * 1.2;
        this.bobPhase = Math.random() * Math.PI * 2;

        /* Coin self-spin */
        this.spin     = Math.random() * Math.PI * 2;
        this.spinSpd  = 0.04 + Math.random() * 0.08;

        /* Size */
        this.size     = 14 + Math.random() * 14;

        /* Life for fade-in */
        this.life     = Math.random() * 200; // start at random phase
      }

      update(t) {
        this.angle  += this.orbitSpd;
        this.spin   += this.spinSpd;
        this.life++;
      }

      draw(t, cx, cy) {
        const bx = Math.cos(this.angle) * this.orbitR;
        const by = Math.sin(this.angle) * this.orbitR * 0.42; // perspective flatten
        const bob = Math.sin(t * this.bobFreq + this.bobPhase) * this.bobAmp;

        const x = cx + bx;
        const y = cy + by + bob;
        const s = this.size;

        /* Depth-based alpha (coins "behind" the centre are dimmer) */
        const depth = (Math.sin(this.angle) + 1) / 2; // 0 = far, 1 = near
        const alpha = 0.35 + depth * 0.65;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x, y);
        ctx.rotate(this.spin);

        /* Scale with depth for 3-D feel */
        const sc = 0.55 + depth * 0.45;
        ctx.scale(sc, sc);

        if (this.isGold) {
          /* Gold coin */
          const g = ctx.createRadialGradient(-s * 0.28, -s * 0.18, 0, 0, 0, s);
          g.addColorStop(0,    '#FFF5A0');
          g.addColorStop(0.25, '#FFD700');
          g.addColorStop(0.6,  '#FFA500');
          g.addColorStop(1,    '#7A3500');
          ctx.fillStyle   = g;
          ctx.shadowColor = '#FFD700';
          ctx.shadowBlur  = 20 * depth;
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,230,80,0.7)';
          ctx.lineWidth   = 1.5;
          ctx.stroke();
          /* Label */
          ctx.fillStyle    = 'rgba(100,40,0,0.9)';
          ctx.font         = `bold ${Math.max(6, s * 0.36)}px Arial`;
          ctx.textAlign    = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('GOLD', 0, 0);
        } else {
          /* Silver coin */
          const g = ctx.createRadialGradient(-s * 0.28, -s * 0.18, 0, 0, 0, s);
          g.addColorStop(0,   '#FFFFFF');
          g.addColorStop(0.3, '#D8E8F0');
          g.addColorStop(0.7, '#8AACBE');
          g.addColorStop(1,   '#2A4A60');
          ctx.fillStyle   = g;
          ctx.shadowColor = '#A0D0F0';
          ctx.shadowBlur  = 14 * depth;
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(180,220,240,0.6)';
          ctx.lineWidth   = 1.5;
          ctx.stroke();
          ctx.fillStyle    = 'rgba(30,60,90,0.85)';
          ctx.font         = `bold ${Math.max(5, s * 0.3)}px Arial`;
          ctx.textAlign    = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('SILVER', 0, 0);
        }

        /* Shine streak */
        ctx.globalAlpha = alpha * 0.35;
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth   = 1;
        ctx.beginPath();
        ctx.moveTo(-s * 0.4, -s * 0.1);
        ctx.lineTo(-s * 0.1,  s * 0.08);
        ctx.stroke();

        ctx.restore();
      }
    }

    /* ── Sparkle class ──────────────────────────────────── */
    class Sparkle {
      constructor(cx, cy) {
        this.reset(cx, cy, true);
      }
      reset(cx, cy, initial = false) {
        const angle = Math.random() * Math.PI * 2;
        const r     = 40 + Math.random() * 180;
        this.x      = cx + Math.cos(angle) * r;
        this.y      = cy + Math.sin(angle) * r * 0.5;
        this.vx     = (Math.random() - 0.5) * 0.6;
        this.vy     = -(0.2 + Math.random() * 0.6);
        this.radius = 1 + Math.random() * 2;
        this.life   = initial ? Math.random() * 80 : 0;
        this.maxLife = 50 + Math.random() * 60;
        this.isGold = Math.random() > 0.45;
        this._cx    = cx;
        this._cy    = cy;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        if (this.life > this.maxLife) this.reset(this._cx, this._cy);
      }
      draw() {
        const a = Math.sin((this.life / this.maxLife) * Math.PI);
        ctx.save();
        ctx.globalAlpha  = a * 0.85;
        ctx.fillStyle    = this.isGold ? '#FFD700' : '#60D8FF';
        ctx.shadowColor  = this.isGold ? '#FFD700' : '#00BFFF';
        ctx.shadowBlur   = 8;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const NUM_COINS    = 10;
    const NUM_SPARKLES = 35;
    let   coins        = [];
    let   sparkles     = [];
    let   t            = 0;

    const buildParticles = () => {
      const cx = canvas.width  / 2;
      const cy = canvas.height / 2;
      coins    = Array.from({ length: NUM_COINS },    (_, i) => new OrbitCoin(i, NUM_COINS));
      sparkles = Array.from({ length: NUM_SPARKLES }, ()     => new Sparkle(cx, cy));
    };
    buildParticles();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width  / 2;
      const cy = canvas.height / 2;

      /* Sort coins by depth so near ones draw on top */
      const sorted = [...coins].sort(
        (a, b) => Math.sin(a.angle) - Math.sin(b.angle)
      );

      sparkles.forEach(s => { s.update(); s.draw(); });
      sorted.forEach(c  => { c.update(t); c.draw(t, cx, cy); });

      t += 0.016;
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="sec-coin-canvas"
    />
  );
}

/* ─────────────────────────────────────────────────────────
   Main SecuritySection component
───────────────────────────────────────────────────────── */
export default function SecuritySection() {
  return (
    <section className="security-section">
      <div className="security-bg" />

      <div className="security-inner">

        {/* ── LEFT: Visual ── */}
        <div className="security-visual">
          {/* Outer dashed orbit ring */}
          <div className="hex-ring" />
          <div className="hex-ring hex-ring--2" />

          {/* Glowing accent dots */}
          <span className="dot dot-tl" />
          <span className="dot dot-tr" />
          <span className="dot dot-br" />
          <span className="dot dot-bl" />

          {/* Canvas orbit animation lives here — coins orbit around the card */}
          <div className="sec-canvas-wrap">
            <CoinOrbitCanvas />

            {/* The actual image card sits in the centre */}
            <div className="coin-card">
              <img
                src="/coins-chart.png"
                alt="Gold and Silver Coins Rising Chart"
                className="coin-card-img"
              />
              {/* Inner glow overlay */}
              <div className="coin-card-glow" />
            </div>
          </div>
        </div>

        {/* ── RIGHT: Text ── */}
        <div className="security-content">
          <p className="sec-eyebrow">MARKET INTELLIGENCE V4.0</p>

          <h2 className="sec-headline">
            Gold &amp; Silver-Backed<br />
            Assets For Every<br />
            <span className="sec-highlight">Investor.</span>
          </h2>

          <p className="sec-body">
            Our platform integrates multi-asset commodity vaults with real-time
            market intelligence to ensure your portfolio grows. Precious metal
            backing means stability you can trust — with zero single points of failure.
          </p>

          <ul className="sec-features">
            <li className="sec-feature">
              <span className="feature-icon">✦</span>
              <div>
                <strong>ISO 4217 Commodity Standard</strong>
                <p>Continuous auditing by certified global commodity exchanges.</p>
              </div>
            </li>
            <li className="sec-feature">
              <span className="feature-icon feature-icon--gold">✦</span>
              <div>
                <strong>Non-Custodial Architecture</strong>
                <p>You retain 100% control over your assets and private keys.</p>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
