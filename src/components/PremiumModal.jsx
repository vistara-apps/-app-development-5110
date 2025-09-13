import React from 'react';
import { Crown, X, Check, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PremiumModal = ({ onClose, onUpgrade }) => {
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      await createSession();
      onUpgrade();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const features = [
    'Unlimited technical indicators',
    'Save chart configurations',
    'Advanced drawing tools',
    'Priority support',
    'Export charts',
    'Real-time alerts',
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="glass-card max-w-md w-full p-6 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-black" />
            </div>
            <h2 className="text-xl font-bold text-white">Upgrade to Premium</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Pricing */}
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-white mb-2">
            $4.99<span className="text-lg text-gray-400">/month</span>
          </div>
          <p className="text-gray-400">Unlock all features and supercharge your trading</p>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-success flex-shrink-0" />
              <span className="text-white">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="space-y-3">
          <button 
            onClick={handlePayment}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Upgrade Now
          </button>
          <button 
            onClick={onClose}
            className="btn-secondary w-full"
          >
            Maybe Later
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">
          Cancel anytime. No hidden fees.
        </p>
      </div>
    </div>
  );
};

export default PremiumModal;