import './TickerBar.css';

const tickers = [
  { pair: 'BTC/USDT', price: '64,281.90', change: '+2.41%', up: true },
  { pair: 'ETH/USDT', price: '3,492.12',  change: '+1.38%', up: true },
  { pair: 'AET/USDT', price: '124.05',    change: '+2.41%', up: true },
  { pair: 'SOL/USDT', price: '145.67',    change: '-0.52%', up: false },
  { pair: 'BNB/USDT', price: '587.34',    change: '+0.91%', up: true },
  { pair: 'XRP/USDT', price: '0.6121',    change: '+1.14%', up: true },
  { pair: 'ADA/USDT', price: '0.4893',    change: '-0.27%', up: false },
];

export default function TickerBar() {
  const items = [...tickers, ...tickers]; // duplicate for seamless loop
  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-pair">{t.pair}</span>
            <span className="ticker-price">{t.price}</span>
            <span className={`ticker-change ${t.up ? 'up' : 'down'}`}>{t.change}</span>
            <span className="ticker-sep">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
