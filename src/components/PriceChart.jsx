import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './PriceChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function PriceChart() {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCoin, setSelectedCoin] = useState('bitcoin');

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${selectedCoin}/market_chart?vs_currency=usd&days=7`);
        const data = await response.json();
        
        const labels = data.prices.map(price => {
          const date = new Date(price[0]);
          return date.toLocaleDateString([], { weekday: 'short' });
        }).filter((_, index) => index % 12 === 0); // Decimate for cleaner labels

        const prices = data.prices.map(price => price[1]).filter((_, index) => index % 12 === 0);

        setChartData({
          labels,
          datasets: [
            {
              fill: true,
              label: `${selectedCoin.toUpperCase()} Price (USD)`,
              data: prices,
              borderColor: '#00d4ff',
              backgroundColor: 'rgba(0, 212, 255, 0.1)',
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 0,
              pointHoverRadius: 6,
            },
          ],
        });
        setLoading(false);
      } catch (err) {
        console.error("Chart Data Error:", err);
        setLoading(false);
      }
    };

    fetchHistory();
  }, [selectedCoin]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a1a2e',
        titleColor: '#00d4ff',
        bodyColor: '#fff',
        borderColor: '#00d4ff',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#666' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { 
          color: '#666',
          callback: (value) => '$' + value.toLocaleString()
        }
      },
    },
  };

  return (
    <section id="price-charts" className="chart-section">
      <div className="chart-container">
        <div className="chart-header">
          <div>
            <h2 className="chart-title">Market Analysis</h2>
            <p className="chart-subtitle">7-Day performance trends</p>
          </div>
          <div className="coin-selector">
            <button 
              className={selectedCoin === 'bitcoin' ? 'active' : ''} 
              onClick={() => setSelectedCoin('bitcoin')}
            >BTC</button>
            <button 
              className={selectedCoin === 'ethereum' ? 'active' : ''} 
              onClick={() => setSelectedCoin('ethereum')}
            >ETH</button>
            <button 
              className={selectedCoin === 'solana' ? 'active' : ''} 
              onClick={() => setSelectedCoin('solana')}
            >SOL</button>
          </div>
        </div>

        <div className="chart-canvas-wrap">
          {loading ? (
            <div className="chart-loader">Syncing market trends...</div>
          ) : (
            chartData && <Line data={chartData} options={options} />
          )}
        </div>
      </div>
    </section>
  );
}
