import React from 'react';
import { TrendingUp, RefreshCw, Zap } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const AppShell = ({ currentPrice, onRefresh }) => {
  const formatPrice = (price) => {
    if (!price) return '$0.000000';
    return `$${price.toFixed(8)}`;
  };

  const formatPriceChange = (price) => {
    // Mock price change calculation - in real app, calculate from historical data
    const change = ((Math.random() - 0.5) * 10).toFixed(2);
    const isPositive = change > 0;
    
    return (
      <span className={`flex items-center gap-1 ${isPositive ? 'text-success' : 'text-error'}`}>
        <TrendingUp className={`w-4 h-4 ${!isPositive && 'rotate-180'}`} />
        {isPositive ? '+' : ''}{change}%
      </span>
    );
  };

  return (
    <header className="glass-card mx-4 mt-4 sm:mx-6 lg:mx-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between py-4 gap-4">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">BonkViz</h1>
              <p className="text-sm text-gray-400 hidden sm:block">Visualize BONK like never before</p>
            </div>
          </div>

          {/* Price Ticker */}
          <div className="flex items-center gap-6">
            <div className="text-center sm:text-right">
              <div className="text-lg sm:text-xl font-bold text-white">
                BONK/USD
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(currentPrice)}
                </span>
                {formatPriceChange(currentPrice)}
              </div>
            </div>
            
            <button
              onClick={onRefresh}
              className="p-2 rounded-md bg-surface hover:bg-opacity-80 transition-all"
              title="Refresh data"
            >
              <RefreshCw className="w-5 h-5 text-white" />
            </button>

            <div className="hidden sm:block">
              <ConnectButton />
            </div>
          </div>
        </div>
        
        {/* Mobile wallet connect */}
        <div className="sm:hidden pb-4 flex justify-center">
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default AppShell;