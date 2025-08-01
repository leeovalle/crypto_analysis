import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CoinChart from "./CoinChart";
const API_KEY = import.meta.env.VITE_APP_API_KEY;

const CoinDetail = () => {
  const { symbol } = useParams();
  const [fullDetails, setFullDetails] = useState(null);
  const [price, setPrice] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCoinDetail = async () => {
      try {
        // First API call for general info
        const generalResponse = await fetch(
          `https://min-api.cryptocompare.com/data/coin/generalinfo?fsyms=${symbol}&tsym=USD&api_key=${API_KEY}`
        );
        if (!generalResponse.ok) {
          throw new Error('Failed to fetch coin details');
        }
        const generalData = await generalResponse.json();
        if (generalData.Response === "Error") {
          throw new Error(generalData.Message);
        }

        // Second API call for additional details including description
        const detailResponse = await fetch(
          `https://min-api.cryptocompare.com/data/all/coinlist`
        );
        if (!detailResponse.ok) {
          throw new Error('Failed to fetch coin details');
        }
        const detailData = await detailResponse.json();
        
        // Get the coin data from the detail response
        const coinData = detailData.Data[symbol.toUpperCase()];
        
        if (!coinData) {
          throw new Error('Coin details not found');
        }

        // Third API call for current price
        const priceResponse = await fetch(
          `https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=${API_KEY}`
        );
        if (!priceResponse.ok) {
          throw new Error('Failed to fetch price');
        }
        const priceData = await priceResponse.json();
        setPrice(priceData.USD);

        // Combine data from both API calls
        const combinedData = {
          ...generalData.Data[0].CoinInfo,
          Description: coinData.Description,
          Url: coinData.Url,
          TotalCoinSupply: coinData.TotalCoinSupply,
          ProofType: coinData.ProofType
        };
        
        setFullDetails(combinedData);
      } catch (error) {
        console.error("Error fetching coin details:", error);
        setError(error.message);
      }
    };
    getCoinDetail();
  }, [symbol]);

  if (error) {
    return <div className="error-message">Failed to load coin details: {error}</div>;
  }

  return fullDetails ? (
    <div className="coin-detail">
      <h1>{fullDetails.Name} ({fullDetails.FullName})</h1>
      <img 
        src={`https://www.cryptocompare.com${fullDetails.ImageUrl}`} 
        alt={fullDetails.Name} 
        className="coin-detail-image"
      />
      <p className="coin-description">{fullDetails.Description || "No description available."}</p>
      <table className="coin-info-table">
        <thead>
          <tr>
            <th>Property</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Current Price</td>
            <td>${price ? price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "Unknown"} USD</td>
          </tr>
          <tr>
            <td>Launch Date</td>
            <td>{fullDetails.AssetLaunchDate || "Unknown"}</td>
          </tr>
          <tr>
            <td>Website</td>
            <td>
              {fullDetails.Url ? (
                <a href={fullDetails.Url} target="_blank" rel="noopener noreferrer">
                  {fullDetails.Url}
                </a>
              ) : "Not available"}
            </td>
          </tr>
          <tr>
            <td>Algorithm</td>
            <td>{fullDetails.Algorithm || "Unknown"}</td>
          </tr>
          <tr>
            <td>Total Supply</td>
            <td>{fullDetails.TotalCoinSupply || "Unknown"}</td>
          </tr>
          <tr>
            <td>Proof Type</td>
            <td>{fullDetails.ProofType || "Unknown"}</td>
          </tr>
        </tbody>
      </table>
      <CoinChart symbol={symbol} />
    </div>
  ) : (
    <div className="loading-message">Loading coin details...</div>
  );
};

export default CoinDetail; 