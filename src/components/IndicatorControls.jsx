import React, { useState } from 'react';
import { TrendingUp, BarChart3, Activity, Crown, Lock } from 'lucide-react';

const IndicatorControls = ({ activeIndicators, onIndicatorToggle, isPremium }) => {
  const [showTooltip, setShowTooltip] = useState(null);

  const indicators = [
    {
      id: 'SMA20',
      name: 'SMA 20',
      description: 'Simple Moving Average (20 periods)',
      icon: TrendingUp,
      premium: false,
    },
    {
      id: 'SMA50',
      name: 'SMA 50',
      description: 'Simple Moving Average (50 periods)', 
      icon: TrendingUp,
      premium: false,
    },
    {
      id: 'RSI',
      name: 'RSI',
      description: 'Relative Strength Index',
      icon: Activity,
      premium: true,
    },
    {
      id: 'MACD',
      name: 'MACD',
      description: 'Moving Average Convergence Divergence',
      icon: BarChart3,
      premium: true,
    },
    {
      id: 'BB',
      name: 'Bollinger Bands',
      description: 'Volatility indicator',
      icon: Activity,
      premium: true,
    },
    {
      id: 'FIB',
      name: 'Fibonacci',
      description: 'Fibonacci retracement levels',
      icon: TrendingUp,
      premium: true,
    },
  ];

  const freeIndicatorsActive = activeIndicators.filter(id => 
    !indicators.find(ind => ind.id === id)?.premium
  ).length;

  return (
    <div className="space-y-6">
      {/* Premium Status */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-3 mb-3">
          <Crown className={`w-5 h-5 ${isPremium ? 'text-accent' : 'text-gray-400'}`} />
          <h3 className="font-semibold text-white">
            {isPremium ? 'Premium Active' : 'Free Plan'}
          </h3>
        </div>
        <p className="text-sm text-gray-400 mb-4">
          {isPremium 
            ? 'Unlimited indicators and features' 
            : `${freeIndicatorsActive}/2 free indicators used`
          }
        </p>
        {!isPremium && (
          <button className="btn-primary w-full text-sm">
            Upgrade to Premium
          </button>
        )}
      </div>

      {/* Technical Indicators */}
      <div className="glass-card p-4">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Technical Indicators
        </h3>
        
        <div className="space-y-3">
          {indicators.map((indicator) => {
            const IconComponent = indicator.icon;
            const isActive = activeIndicators.includes(indicator.id);
            const isLocked = indicator.premium && !isPremium;
            const canToggle = isPremium || !indicator.premium || freeIndicatorsActive < 2 || isActive;

            return (
              <div
                key={indicator.id}
                className="relative"
                onMouseEnter={() => setShowTooltip(indicator.id)}
                onMouseLeave={() => setShowTooltip(null)}
              >
                <button
                  onClick={() => canToggle && onIndicatorToggle(indicator.id)}
                  disabled={isLocked && !canToggle}
                  className={`w-full flex items-center justify-between p-3 rounded-md transition-all ${
                    isActive
                      ? 'bg-primary bg-opacity-20 border border-primary'
                      : isLocked
                      ? 'bg-surface bg-opacity-50 cursor-not-allowed'
                      : 'bg-surface hover:bg-opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComponent className={`w-4 h-4 ${
                      isActive ? 'text-primary' : isLocked ? 'text-gray-500' : 'text-white'
                    }`} />
                    <span className={`font-medium ${
                      isActive ? 'text-primary' : isLocked ? 'text-gray-500' : 'text-white'
                    }`}>
                      {indicator.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {indicator.premium && !isPremium && (
                      <Lock className="w-4 h-4 text-gray-500" />
                    )}
                    <div className={`w-4 h-4 rounded border-2 transition-all ${
                      isActive
                        ? 'bg-primary border-primary'
                        : 'border-gray-500'
                    }`}>
                      {isActive && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-black rounded-sm"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </button>

                {/* Tooltip */}
                {showTooltip === indicator.id && (
                  <div className="absolute left-full ml-2 top-0 z-10 w-48 p-2 bg-surface border border-gray-600 rounded-md shadow-popover">
                    <p className="text-sm text-white font-medium">{indicator.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{indicator.description}</p>
                    {indicator.premium && (
                      <p className="text-xs text-accent mt-1">Premium Feature</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Drawing Tools */}
      <div className="glass-card p-4">
        <h3 className="font-semibold text-white mb-4">Drawing Tools</h3>
        <div className="space-y-2">
          <button 
            className={`w-full p-2 text-left rounded-md transition-all ${
              isPremium ? 'bg-surface hover:bg-opacity-80 text-white' : 'bg-surface bg-opacity-50 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isPremium}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">Trendlines</span>
              {!isPremium && <Lock className="w-4 h-4" />}
            </div>
          </button>
          <button 
            className={`w-full p-2 text-left rounded-md transition-all ${
              isPremium ? 'bg-surface hover:bg-opacity-80 text-white' : 'bg-surface bg-opacity-50 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isPremium}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm">Annotations</span>
              {!isPremium && <Lock className="w-4 h-4" />}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IndicatorControls;