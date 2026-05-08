import { useState, useEffect, useRef } from 'react';
import './Navbar.css';

export default function Navbar({ setView }) {
  const [showMarketsDropdown, setShowMarketsDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const handleMarketsClick = () => {
    setShowMarketsDropdown(!showMarketsDropdown);
  };

  const handleDropdownItemClick = (view) => {
    setShowMarketsDropdown(false);
    if (setView) setView(view);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowMarketsDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => handleDropdownItemClick('home')} style={{ cursor: 'pointer' }}>
        AETHER CRYPTO
      </div>
      <ul className="nav-links">
        <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('home'); }}>HOME</a></li>
        <li className="nav-item dropdown" ref={dropdownRef}>
          <a href="#" onClick={(e) => { e.preventDefault(); handleMarketsClick(); }}>
            MARKETS <span className={`arrow ${showMarketsDropdown ? 'up' : 'down'}`}>▾</span>
          </a>
          {showMarketsDropdown && (
            <ul className="dropdown-menu">
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('market-overview'); }}>Market Overview</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('market-overview'); }}>Trending Tokens</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('price-charts'); }}>Price Charts</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('market-overview'); }}>Exchange Rates</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('market-overview'); }}>Portfolio Tracker</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleDropdownItemClick('market-overview'); }}>Watchlist</a></li>
            </ul>
          )}
        </li>
        <li><a href="#governance">GOVERNANCE</a></li>
        <li><a href="#staking">STAKING</a></li>
        <li><a href="#institutional">INSTITUTIONAL</a></li>
      </ul>
      <div className="nav-actions">
        <button className="btn-outline">CONNECT WALLET</button>
        <button className="btn-solid">LAUNCH APP</button>
      </div>
    </nav>
  );
}