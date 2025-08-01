import { useState, useEffect } from 'react'
import CoinInfo from './components/CoinInfo'
import './App.css'

function App() {
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);

  // Initial fetch of top coins
  useEffect(() => {
    const fetchTopCoins = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Using CoinGecko's /coins/markets endpoint to get top coins by market cap
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1'
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        
        const data = await response.json();
        setCoins(data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to fetch cryptocurrency data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTopCoins();
  }, []);

  // Fetch coins based on search term
  useEffect(() => {
    if (searchTerm === "") return;
    
    const fetchSearchResults = async () => {
      setIsSearching(true);
      setError(null);
      
      try {
        // Using CoinGecko's /search endpoint to get coins matching the search term
        const response = await fetch(
          `https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(searchTerm)}`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const searchData = await response.json();
        
        // Get the top 5 coin IDs from search results
        const topCoinIds = searchData.coins.slice(0, 5).map(coin => coin.id);
        
        if (topCoinIds.length === 0) {
          setCoins([]);
          setIsSearching(false);
          return;
        }
        
        // Fetch detailed data for these coins
        const idsParam = topCoinIds.join(',');
        const detailsResponse = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${idsParam}&order=market_cap_desc&per_page=5&page=1`
        );
        
        if (!detailsResponse.ok) {
          throw new Error(`HTTP error! Status: ${detailsResponse.status}`);
        }
        
        const detailedData = await detailsResponse.json();
        setCoins(detailedData);
      } catch (err) {
        console.error("Error searching for coins:", err);
        setError("Failed to search for cryptocurrencies. Please try again later.");
      } finally {
        setIsSearching(false);
      }
    };
    
    fetchSearchResults();
  }, [searchTerm]);

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleSearch = () => {
    if (searchInput.trim() !== "") {
      setSearchTerm(searchInput);
    } else {
      // If search is empty, reset to initial state
      setSearchTerm("");
      // Refetch top coins
      const fetchTopCoins = async () => {
        setIsLoading(true);
        try {
          const response = await fetch(
            'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1'
          );
          if (response.ok) {
            const data = await response.json();
            setCoins(data);
          }
        } catch (err) {
          console.error("Error fetching top coins:", err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchTopCoins();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="whole-page">
      <h1>Crypto Analysis</h1>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search cryptocurrencies..."
          value={searchInput}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button 
          onClick={handleSearch}
          className="search-button"
          aria-label="Search"
          disabled={isSearching}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>

      {isLoading && <p className="loading-message">Loading cryptocurrency data...</p>}
      {isSearching && <p className="loading-message">Searching for coins...</p>}
      {error && <p className="error-message">{error}</p>}
      
      {!isLoading && !isSearching && coins.length === 0 && searchTerm && (
        <p className="no-results">No cryptocurrencies found matching "{searchTerm}"</p>
      )}

      <ul className="coin-list">
        {coins.map((coin) => (
          <CoinInfo
            key={coin.id}
            image={coin.image}
            name={coin.name}
            symbol={coin.symbol}
            price={coin.current_price}
            priceChange={coin.price_change_percentage_24h || 0}
          />
        ))}
      </ul>
    </div>
  );
}

export default App
