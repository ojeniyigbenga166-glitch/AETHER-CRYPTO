import { useEffect, useRef } from 'react';

export default function CoinCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId, time = 0;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── COIN CLASS ─────────────────────────────────────────
    // Coins flow from the hand area (center-right of image) upward
    class Coin {
      constructor() { this.reset(true); }

      getHandCenter() {
        // Hand palm area in the image is roughly 48–62% x, 52–65% y
        return {
          x: canvas.width  * (0.48 + Math.random() * 0.14),
          y: canvas.height * (0.52 + Math.random() * 0.13),
        };
      }

      reset(initial = false) {
        const { x, y } = this.getHandCenter();
        this.x    = x;
        this.y    = initial ? canvas.height * (0.2 + Math.random() * 0.6) : y;
        this.vx   = (Math.random() - 0.45) * 0.6;
        this.vy   = -(0.9 + Math.random() * 1.4);
        this.size = 10 + Math.random() * 16;
        this.rot  = Math.random() * Math.PI * 2;
        this.rotSpd = 0.12; // 360-degree rotation - smooth continuous spin
        // Colors exactly from the image
        this.isGold = Math.random() > 0.3;
        this.alpha  = 0.75 + Math.random() * 0.25;
        this.life   = 0;
        this.maxLife = 80 + Math.random() * 80;
      }

      update() {
        this.x   += this.vx;
        this.y   += this.vy;
        this.rot += this.rotSpd;
        this.vy  *= 0.998; // slight deceleration
        this.life++;
        if (this.life > this.maxLife || this.y < -this.size * 2) this.reset();
      }

      draw() {
        const fadeIn  = Math.min(1, this.life / 12);
        const fadeOut = Math.max(0, 1 - (this.life / this.maxLife));
        const alpha   = this.alpha * fadeIn * fadeOut;
        if (alpha <= 0) return;

        const s = this.size;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.globalAlpha = alpha;

        if (this.isGold) {
          // Gold coin — exact colors from image: #FFD700, #FFA500, #E67E00
          const g = ctx.createRadialGradient(-s*0.28, -s*0.18, 0, 0, 0, s);
          g.addColorStop(0,   '#FFF5A0');
          g.addColorStop(0.25,'#FFD700');
          g.addColorStop(0.6, '#FFA500');
          g.addColorStop(1,   '#7A3500');
          ctx.fillStyle   = g;
          ctx.shadowColor = '#FFD700';
          ctx.shadowBlur  = 16;
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
          // Rim highlight
          ctx.strokeStyle = 'rgba(255,230,80,0.7)';
          ctx.lineWidth   = 1.2;
          ctx.stroke();
          // GOLD label (matching image text)
          ctx.fillStyle = 'rgba(100,40,0,0.85)';
          ctx.font = `bold ${Math.max(7, s * 0.38)}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('GOLD', 0, 0);
        } else {
          // Silver coin — exact colors: #E0E0E0, #A0A0A0, #606060
          const g = ctx.createRadialGradient(-s*0.28, -s*0.18, 0, 0, 0, s);
          g.addColorStop(0,   '#FFFFFF');
          g.addColorStop(0.3, '#D8E8F0');
          g.addColorStop(0.7, '#8AACBE');
          g.addColorStop(1,   '#2A4A60');
          ctx.fillStyle   = g;
          ctx.shadowColor = '#A0CCE0';
          ctx.shadowBlur  = 12;
          ctx.beginPath();
          ctx.ellipse(0, 0, s, s * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(180,220,240,0.6)';
          ctx.lineWidth   = 1.2;
          ctx.stroke();
        }

        // Inner shine streak
        ctx.globalAlpha = alpha * 0.4;
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth   = 1;
        ctx.beginPath();
        ctx.moveTo(-s * 0.4, -s * 0.12);
        ctx.lineTo(-s * 0.1,  s * 0.08);
        ctx.stroke();

        ctx.restore();
      }
    }

    // ── GOLDEN SPARKLES ───────────────────────────────────
    class Sparkle {
      constructor() { this.reset(true); }
      reset(initial = false) {
        this.x  = canvas.width  * (0.40 + Math.random() * 0.25);
        this.y  = canvas.height * (initial ? Math.random() : (0.50 + Math.random() * 0.20));
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(0.3 + Math.random() * 0.8);
        this.r  = 1 + Math.random() * 2.5;
        this.life = 0;
        this.maxLife = 40 + Math.random() * 60;
        this.isGold = Math.random() > 0.4;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        this.life++;
        if (this.life > this.maxLife) this.reset();
      }
      draw() {
        const a = Math.sin((this.life / this.maxLife) * Math.PI) * 0.9;
        ctx.save();
        ctx.globalAlpha  = a;
        ctx.shadowColor  = this.isGold ? '#FFD700' : '#00BFFF';
        ctx.shadowBlur   = 10;
        ctx.fillStyle    = this.isGold ? '#FFD700' : '#60D0FF';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const coins    = Array.from({ length: 28 }, () => new Coin());
    const sparkles = Array.from({ length: 40 }, () => new Sparkle());

    // ── MAIN LOOP ─────────────────────────────────────────
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparkles.forEach(s => { s.update(); s.draw(); });
      coins.forEach(c   => { c.update(); c.draw(); });
      time += 0.016;
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', display:'block', pointerEvents:'none' }}
    />
  );
}
