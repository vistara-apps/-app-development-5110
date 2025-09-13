import React, { useRef, useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { calculateSMA, calculateRSI, calculateMACD } from '../utils/indicators';
import { Maximize2, Download, Save } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);

const ChartCanvas = ({ data, activeIndicators, isPremium }) => {
  const chartRef = useRef();
  const [chartInstance, setChartInstance] = useState(null);
  const [timeframe, setTimeframe] = useState('24h');

  useEffect(() => {
    if (chartRef.current) {
      setChartInstance(chartRef.current);
    }
  }, []);

  if (!data || !data.prices) {
    return (
      <div className="glass-card p-8 h-96 flex items-center justify-center">
        <p className="text-gray-400">No chart data available</p>
      </div>
    );
  }

  // Process data based on timeframe
  const processedData = React.useMemo(() => {
    let prices = data.prices;
    
    switch (timeframe) {
      case '1h':
        prices = prices.slice(-60);
        break;
      case '24h':
        prices = prices.slice(-24 * 60);
        break;
      case '7d':
        prices = prices.slice(-7 * 24 * 60);
        break;
      case '30d':
        prices = prices.slice(-30 * 24 * 60);
        break;
      default:
        prices = prices;
    }
    
    return prices;
  }, [data.prices, timeframe]);

  // Prepare chart data with indicators
  const chartData = React.useMemo(() => {
    const labels = processedData.map(point => new Date(point[0]));
    const prices = processedData.map(point => point[1]);
    
    const datasets = [
      {
        label: 'BONK/USD',
        data: prices,
        borderColor: 'hsl(142, 90%, 50%)',
        backgroundColor: 'hsla(142, 90%, 50%, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.1,
        pointRadius: 0,
        pointHoverRadius: 6,
      }
    ];

    // Add indicators
    if (activeIndicators.includes('SMA20')) {
      const sma20 = calculateSMA(prices, 20);
      datasets.push({
        label: 'SMA 20',
        data: sma20,
        borderColor: 'hsl(39, 100%, 50%)',
        borderWidth: 1,
        fill: false,
        pointRadius: 0,
      });
    }

    if (activeIndicators.includes('SMA50')) {
      const sma50 = calculateSMA(prices, 50);
      datasets.push({
        label: 'SMA 50',
        data: sma50,
        borderColor: 'hsl(231, 48%, 48%)',
        borderWidth: 1,
        fill: false,
        pointRadius: 0,
      });
    }

    return { labels, datasets };
  }, [processedData, activeIndicators]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'white',
          usePointStyle: true,
          padding: 20,
        }
      },
      tooltip: {
        backgroundColor: 'hsla(224, 23%, 36%, 0.95)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'hsl(142, 90%, 50%)',
        borderWidth: 1,
        displayColors: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: $${context.parsed.y.toFixed(8)}`;
          }
        }
      },
    },
    scales: {
      x: {
        type: 'time',
        grid: {
          color: 'hsla(224, 23%, 36%, 0.3)',
        },
        ticks: {
          color: 'hsl(0, 0%, 60%)',
        }
      },
      y: {
        grid: {
          color: 'hsla(224, 23%, 36%, 0.3)',
        },
        ticks: {
          color: 'hsl(0, 0%, 60%)',
          callback: function(value) {
            return '$' + value.toFixed(8);
          }
        }
      }
    },
    elements: {
      point: {
        hoverBackgroundColor: 'hsl(142, 90%, 50%)',
      }
    }
  };

  const timeframes = [
    { key: '1h', label: '1H' },
    { key: '24h', label: '24H' },
    { key: '7d', label: '7D' },
    { key: '30d', label: '30D' },
    { key: 'max', label: 'MAX' },
  ];

  return (
    <div className="glass-card p-4 sm:p-6">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h2 className="text-xl font-bold text-white">BONK/USD Chart</h2>
        
        <div className="flex items-center gap-3">
          {/* Timeframe Selector */}
          <div className="flex bg-surface rounded-md p-1">
            {timeframes.map(tf => (
              <button
                key={tf.key}
                onClick={() => setTimeframe(tf.key)}
                className={`px-3 py-1 text-sm font-medium rounded transition-all ${
                  timeframe === tf.key
                    ? 'bg-primary text-black'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          {/* Chart Actions */}
          <div className="flex gap-2">
            {isPremium && (
              <button className="p-2 rounded-md bg-surface hover:bg-opacity-80 transition-all">
                <Save className="w-4 h-4 text-white" />
              </button>
            )}
            <button className="p-2 rounded-md bg-surface hover:bg-opacity-80 transition-all">
              <Download className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 rounded-md bg-surface hover:bg-opacity-80 transition-all">
              <Maximize2 className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-96 sm:h-[500px] w-full">
        <Line ref={chartRef} data={chartData} options={options} />
      </div>

      {/* Chart Stats */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="text-center">
          <p className="text-sm text-gray-400">24h High</p>
          <p className="text-lg font-bold text-success">
            ${Math.max(...processedData.map(p => p[1])).toFixed(8)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">24h Low</p>
          <p className="text-lg font-bold text-error">
            ${Math.min(...processedData.map(p => p[1])).toFixed(8)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Volume</p>
          <p className="text-lg font-bold text-white">
            ${(Math.random() * 1000000).toLocaleString()}
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-400">Market Cap</p>
          <p className="text-lg font-bold text-white">
            ${(Math.random() * 1000000000).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChartCanvas;