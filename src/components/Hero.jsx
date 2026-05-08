import CoinCanvas from './HeroCanvas';
import TickerBar from './TickerBar';
import heroImage from '../assets/hero.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">

      {/* ── Full-width background image with float animation ── */}
      <div className="hero-bg-wrap">
        <img src="/hero-bg.png" alt="" className="hero-bg-img" />
      </div>

      {/* ── Dark gradient overlay for text readability ── */}
      <div className="hero-overlay" />

      {/* ── Coin animation canvas (on top of image) ── */}
      <CoinCanvas />

      {/* ── Rotating coin image ── */}
      <img src={heroImage} alt="Rotating Coin" className="rotating-coin" />

      {/* ── Text Content ── */}
      <div className="hero-content">
        <p className="hero-eyebrow">DECENTRALIZED FINANCE PROTOCOL</p>
        <h1 className="hero-headline">
          <span className="headline-white">INSTITUTIONAL</span>
          <span className="headline-cyan">PRIME LIQUIDITY</span>
        </h1>
        <p className="hero-subtitle">
          The frontier of decentralized finance. Ultra-low latency execution paired with cinematic security for the world's most sophisticated investors.
        </p>
        <div className="hero-ctas">
          <button className="cta-primary">START TRADING</button>
          <button className="cta-ghost">DOCUMENTATION</button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-val">$48.2B</span>
            <span className="stat-label">Total Volume</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-val">0.004s</span>
            <span className="stat-label">Avg. Latency</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-val">340+</span>
            <span className="stat-label">Institutions</span>
          </div>
        </div>
      </div>

      <TickerBar />
    </section>
  );
}
