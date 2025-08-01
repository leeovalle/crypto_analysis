# Crypto Analysis Dashboard 📊

<img src='/src/assets/images/lab6.png' title='Video Walkthrough' width='' alt='Video Walkthrough' />

A comprehensive cryptocurrency analysis web application built with React that provides real-time market data, search functionality, and detailed insights into various cryptocurrencies. The application leverages multiple REST APIs to deliver accurate and up-to-date information for traders and crypto enthusiasts.

## 🎯 Use Case

This application serves cryptocurrency traders, investors, and enthusiasts who need:
- **Real-time market data** for top cryptocurrencies by market capitalization
- **Advanced search capabilities** to find specific coins and tokens
- **Detailed technical information** including algorithm types, supply metrics, and proof mechanisms
- **Historical price analysis** with interactive charts for trend identification
- **Professional-grade interface** suitable for market analysis and research

## 🏗️ Technical Architecture

### Frontend Stack
- **React 19** - Modern JavaScript framework with hooks and functional components
- **React Router DOM** - Client-side routing with nested routes and dynamic parameters
- **Recharts** - Data visualization library for interactive price charts
- **Vite** - Fast build tool and development server
- **CSS3** - Custom styling with responsive design principles

### API Integration
The application integrates with two major cryptocurrency APIs:

#### 1. CoinGecko API (Primary Data Source)
- **Base URL**: `https://api.coingecko.com/api/v3/`
- **Endpoints Used**:
  - `/coins/markets` - Fetches top cryptocurrencies by market cap with pricing data
  - `/search` - Provides cryptocurrency search functionality
- **Data Retrieved**: Name, symbol, current price, 24h price change, market cap, logo images
- **Rate Limiting**: Public API with generous limits for development

#### 2. CryptoCompare API (Historical Data)
- **Base URL**: `https://min-api.cryptocompare.com/data/`
- **Endpoints Used**:
  - `/coin/generalinfo` - General cryptocurrency information
  - `/all/coinlist` - Comprehensive coin database with technical details
  - `/price` - Real-time price data
  - `/v2/histoday` - Historical daily price data (30-day period)
- **Authentication**: API key required (stored in environment variables)
- **Data Retrieved**: Historical prices, technical specifications, descriptions, launch dates

## 🚀 Core Features

### 1. Market Overview Dashboard
- Displays top 5 cryptocurrencies by market capitalization
- Real-time price updates with 24-hour percentage changes
- Color-coded price indicators (green for gains, red for losses)
- Responsive grid layout with cryptocurrency logos

### 2. Advanced Search System
- **Fuzzy search** across cryptocurrency names and symbols
- **Real-time results** with debounced API calls
- **Auto-complete suggestions** based on user input
- **Error handling** for invalid searches and API failures

### 3. Detailed Coin Analysis Pages
Each cryptocurrency has a dedicated detail page (`/coinDetails/:symbol`) featuring:
- **Current market price** with proper formatting
- **Technical specifications**: Algorithm type, proof mechanism, total supply
- **Fundamental data**: Launch date, official website links
- **Comprehensive descriptions** of the cryptocurrency's purpose and technology

### 4. Interactive Price Charts
- **30-day historical price visualization** using Recharts
- **Responsive design** that adapts to different screen sizes
- **Tooltips and legends** for enhanced data interpretation
- **Clean, minimalist styling** focused on data clarity

### 5. Routing & Navigation
- **Single Page Application (SPA)** architecture
- **Nested routing** with React Router DOM
- **Direct URL access** to specific cryptocurrency pages
- **404 error handling** for invalid routes
- **Breadcrumb navigation** with home button

## 🔧 Key Functions & Components

### State Management (App.jsx:6-12)
```javascript
const [searchInput, setSearchInput] = useState("");
const [coins, setCoins] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
```

### API Integration Functions

#### Top Coins Fetcher (App.jsx:16-42)
- Fetches top 5 cryptocurrencies by market cap
- Implements proper error handling and loading states
- Uses async/await pattern for clean asynchronous code

#### Search Implementation (App.jsx:48-94)
- Two-stage API calls: search query → detailed coin data
- Encodes search terms for URL safety
- Handles empty results gracefully

#### Historical Data Retrieval (CoinChart.jsx:10-29)
- Fetches 30 days of historical price data
- Transforms Unix timestamps to readable dates
- Implements data cleaning and formatting

### Component Architecture

#### CoinInfo Component (CoinInfo.jsx:4-21)
- Reusable card component for cryptocurrency display
- Handles price formatting and change indicators
- Implements React Router Link for navigation

#### CoinDetail Component (CoinDetail.jsx:6-129)
- Multiple API calls for comprehensive data gathering
- Dynamic image loading from CryptoCompare CDN
- Structured data presentation in table format

#### CoinChart Component (CoinChart.jsx:5-70)
- Data visualization using Recharts LineChart
- Responsive container for mobile compatibility
- Custom styling and tooltip configuration

## 🛡️ Security & Best Practices

- **Environment variables** for API key management (`VITE_APP_API_KEY`)
- **Input validation** and sanitization for search queries
- **Error boundaries** to prevent application crashes
- **HTTPS-only API calls** for secure data transmission
- **No sensitive data logging** in production builds

## 🎨 User Experience Features

- **Loading states** with visual feedback during API calls
- **Error messaging** with user-friendly explanations
- **Responsive design** optimized for desktop and mobile
- **Accessible navigation** with proper ARIA labels
- **Clean, professional interface** suitable for financial applications

## 📱 Development & Deployment

### Available Scripts
- `npm run dev` - Development server with hot reloading
- `npm run build` - Production build optimization
- `npm run lint` - Code quality and style checking
- `npm run preview` - Preview production build locally

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── CoinInfo.jsx    # Cryptocurrency list item
│   ├── CoinChart.jsx   # Price history visualization
│   └── CoinDetail.jsx  # Detailed coin information
├── routes/             # Route-specific components
│   ├── Layout.jsx      # Application layout wrapper
│   ├── DetailView.jsx  # Coin detail page container
│   └── NotFound.jsx    # 404 error page
├── assets/             # Static resources
└── App.jsx            # Main application component
```
---

**Built with modern web technologies for professional cryptocurrency analysis and research.**