import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
const API_KEY = import.meta.env.VITE_APP_API_KEY;

const CoinChart = ({ symbol }) => {
  const [histData, setHistData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCoinHist = async () => {
      try {
        const response = await fetch(
          `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${symbol}&tsym=USD&limit=30&api_key=${API_KEY}`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch price history');
        }
        const data = await response.json();
        if (data.Response === "Error") {
          throw new Error(data.Message);
        }
        setHistData(data.Data.Data);
      } catch (error) {
        console.error("Error fetching price history:", error);
        setError(error.message);
      }
    };
    getCoinHist();
  }, [symbol]);

  const cleanData = (data) => {
    return data.map(item => ({
      date: new Date(item.time * 1000).toLocaleDateString(),
      price: item.open.toFixed(2)
    }));
  };

  if (error) {
    return <div className="error-message">Failed to load price history: {error}</div>;
  }

  return histData ? (
    <div className="chart-container">
      <h3>30-Day Price History</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={cleanData(histData)} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date" 
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2a71d0"
            name="Price (USD)"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  ) : (
    <div className="loading-message">Loading price history...</div>
  );
};

export default CoinChart; 