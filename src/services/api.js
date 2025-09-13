import axios from 'axios';

const COINGECKO_API_BASE = 'https://api.coingecko.com/api/v3';

export const fetchBonkData = async (days = 'max') => {
  try {
    const response = await axios.get(
      `${COINGECKO_API_BASE}/coins/bonk/market_chart`,
      {
        params: {
          vs_currency: 'usd',
          days: days,
          interval: days === '1' ? 'hourly' : 'daily'
        }
      }
    );
    
    return {
      prices: response.data.prices,
      market_caps: response.data.market_caps,
      total_volumes: response.data.total_volumes
    };
  } catch (error) {
    console.error('Error fetching BONK data:', error);
    
    // Fallback with mock data for demo purposes
    const mockData = generateMockData();
    return mockData;
  }
};

// Generate mock data for demonstration
const generateMockData = () => {
  const now = Date.now();
  const oneHour = 60 * 60 * 1000;
  const prices = [];
  
  let basePrice = 0.00001234; // Mock BONK price
  
  for (let i = 720; i >= 0; i--) { // 30 days of hourly data
    const timestamp = now - (i * oneHour);
    const volatility = (Math.random() - 0.5) * 0.1;
    const price = basePrice * (1 + volatility);
    basePrice = price;
    
    prices.push([timestamp, price]);
  }
  
  return {
    prices,
    market_caps: prices.map(([time, price]) => [time, price * 1000000000]),
    total_volumes: prices.map(([time, price]) => [time, price * 100000000])
  };
};

export const fetchCurrentPrice = async () => {
  try {
    const response = await axios.get(
      `${COINGECKO_API_BASE}/simple/price`,
      {
        params: {
          ids: 'bonk',
          vs_currencies: 'usd',
          include_24hr_change: 'true'
        }
      }
    );
    
    return response.data.bonk;
  } catch (error) {
    console.error('Error fetching current price:', error);
    return {
      usd: 0.00001234,
      usd_24h_change: 5.67
    };
  }
};