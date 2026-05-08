import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarketTable from './components/MarketTable';
import PriceChart from './components/PriceChart';
import NetworkPerformance from './components/NetworkPerformance';
import SecuritySection from './components/SecuritySection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <>
      <Navbar setView={setCurrentView} />
      <main>
        {currentView === 'home' && (
          <>
            <Hero />
            <NetworkPerformance />
            <SecuritySection />
            <CtaSection />
          </>
        )}
        
        {currentView === 'market-overview' && <MarketTable />}
        {currentView === 'price-charts' && <PriceChart />}
      </main>
      <Footer />
    </>
  );
}
