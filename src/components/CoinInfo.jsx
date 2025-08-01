import React from 'react';
import { Link } from 'react-router-dom';

const CoinInfo = ({ image, name, symbol, price, priceChange }) => (
  <Link to={`/coinDetails/${symbol.toLowerCase()}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <li className="coin-item">
      <img 
        src={image} 
        alt={`${name} logo`} 
        className="coin-logo" 
      />
      <div className="coin-info">
        <h2>{name} ({symbol.toUpperCase()})</h2>
        <p className="coin-price">${price ? price.toLocaleString() : 'N/A'}</p>
        <p className={`price-change ${priceChange >= 0 ? 'positive' : 'negative'}`}>
          24h: {priceChange ? priceChange.toFixed(2) : '0.00'}%
        </p>
      </div>
    </li>
  </Link>
);

export default CoinInfo;
