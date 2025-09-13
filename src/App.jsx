import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import ChartCanvas from './components/ChartCanvas';
import IndicatorControls from './components/IndicatorControls';
import PremiumModal from './components/PremiumModal';
import { fetchBonkData } from './services/api';

function App() {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeIndicators, setActiveIndicators] = useState([]);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(null);

  useEffect(() => {
    loadBonkData();
  }, []);

  const loadBonkData = async () => {
    try {
      setLoading(true);
      const data = await fetchBonkData();
      setChartData(data);
      if (data.prices && data.prices.length > 0) {
        setCurrentPrice(data.prices[data.prices.length - 1][1]);
      }
    } catch (error) {
      console.error('Failed to load BONK data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleIndicatorToggle = (indicator) => {
    if (!isPremium && activeIndicators.length >= 2) {
      setShowPremiumModal(true);
      return;
    }
    
    setActiveIndicators(prev => 
      prev.includes(indicator)
        ? prev.filter(i => i !== indicator)
        : [...prev, indicator]
    );
  };

  const handlePremiumUpgrade = () => {
    setIsPremium(true);
    setShowPremiumModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="glass-card p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg">Loading BONK data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <AppShell currentPrice={currentPrice} onRefresh={loadBonkData} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <IndicatorControls 
              activeIndicators={activeIndicators}
              onIndicatorToggle={handleIndicatorToggle}
              isPremium={isPremium}
            />
          </div>
          
          {/* Main Chart */}
          <div className="lg:col-span-3">
            <ChartCanvas 
              data={chartData}
              activeIndicators={activeIndicators}
              isPremium={isPremium}
            />
          </div>
        </div>
      </div>

      {showPremiumModal && (
        <PremiumModal 
          onClose={() => setShowPremiumModal(false)}
          onUpgrade={handlePremiumUpgrade}
        />
      )}
    </div>
  );
}

export default App;