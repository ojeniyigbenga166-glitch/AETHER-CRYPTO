import { useState, useEffect } from 'react';
import './MarketTable.css';

export default function MarketTable() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&sparkline=false');
        const data = await response.json();
        setCoins(data);
        setLoading(false);
      } catch (err) {
        console.error("API Error:", err);
        setLoading(false);
      }
    };

    fetchMarketData();
    // Refresh data every 60 seconds
    const interval = setInterval(fetchMarketData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="market-overview" className="market-section">
      <div className="section-header">
        <h2 className="section-title">Live Market Stats</h2>
        <p className="section-subtitle">Real-time data from global exchanges</p>
      </div>
      
      <div className="table-container">
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Fetching market data...</p>
          </div>
        ) : (
          <table className="market-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Price</th>
                <th>24h Change</th>
                <th>Market Cap</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {coins.map(coin => (
                <tr key={coin.id}>
                  <td className="coin-cell">
                    <img src={coin.image} alt={coin.name} className="coin-logo" />
                    <div className="coin-name-wrap">
                      <span className="coin-name">{coin.name}</span>
                      <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
                    </div>
                  </td>
                  <td className="price-cell">
                    ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className={`change-cell ${coin.price_change_percentage_24h > 0 ? 'positive' : 'negative'}`}>
                    {coin.price_change_percentage_24h > 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </td>
                  <td className="mcap-cell">
                    ${(coin.market_cap / 1000000000).toFixed(2)}B
                  </td>
                  <td>
                    <button className="trade-btn">Trade</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
