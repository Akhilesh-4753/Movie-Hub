import React, { useState } from 'react';
import { Check, Sparkles, CreditCard, Lock, Calendar, User, X } from 'lucide-react';

export default function SubscriptionPage({ user, onSubscribeSuccess }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '$7.99',
      billing: 'month',
      badge: '',
      features: [
        'Watch on 1 screen at a time',
        '720p (HD) Streaming quality',
        'Watch on Mobile, Tablet & Laptop',
        'Unlimited movies & TV shows',
        'Support tickets available'
      ]
    },
    {
      id: 'standard',
      name: 'Standard Plan',
      price: '$13.99',
      billing: 'month',
      badge: 'Popular',
      features: [
        'Watch on 2 screens at once',
        '1080p (Full HD) Video quality',
        'Watch on Mobile, Tablet, Laptop & TV',
        'Unlimited movies & TV shows',
        'Download to watch offline (15 titles)',
        'Priority support chat'
      ]
    },
    {
      id: 'premium',
      name: 'Premium 4K',
      price: '$19.99',
      billing: 'month',
      badge: 'Best Value',
      features: [
        'Watch on 4 screens at once',
        '4K Ultra HD & HDR Video quality',
        'Watch on all devices (with Dolby Atmos)',
        'Unlimited movies & TV shows',
        'Unlimited offline downloads',
        '24/7 dedicated concierge support'
      ]
    }
  ];

  const handlePay = (e) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPaymentSuccess(true);
      if (onSubscribeSuccess) {
        onSubscribeSuccess(selectedPlan.name);
      }
    }, 2000);
  };

  const handleClosePayment = () => {
    setSelectedPlan(null);
    setPaymentSuccess(false);
    setCardNumber('');
    setExpiry('');
    setCvv('');
  };

  return (
    <div className="pt-28 pb-12 container mx-auto px-4 md:px-8 min-h-[80vh] flex flex-col items-center animate-in fade-in duration-500">
      <div className="text-center max-w-[800px] mb-12">
        <h2 className="text-3xl md:text-5xl font-extrabold text-text-main leading-tight mb-4 font-display">
          Choose the Plan That's Right for You
        </h2>
        <p className="text-text-muted text-sm md:text-base leading-relaxed font-body">
          Subscribe to MovieHub and stream unlimited high-definition movie trailers, check viewer analytics, and access offline content on any device. Cancel anytime.
        </p>
      </div>

      {/* Plans Listing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-[1200px] mb-16">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`bg-surface border border-text-main/10 rounded-2xl p-8 flex flex-col gap-6 relative transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-[0_12px_30px_rgba(0,0,0,0.3),0_0_15px_rgba(225,29,72,0.25)] ${
              plan.badge ? 'border-primary shadow-[0_8px_24px_rgba(225,29,72,0.15)]' : ''
            }`}
          >
            {plan.badge && (
              <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider font-display">
                {plan.badge}
              </span>
            )}
            <h3 className="text-lg font-bold text-text-main font-display">{plan.name}</h3>
            <div className="text-4xl font-extrabold text-primary flex items-baseline gap-1 font-display">
              {plan.price}
              <span className="text-sm text-text-muted font-normal font-body">/{plan.billing}</span>
            </div>
            
            <ul className="flex flex-col gap-4 list-none mt-4 mb-auto">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-sm text-text-muted font-body">
                  <Check size={16} className="text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer ${
                plan.badge 
                  ? 'bg-primary hover:bg-primary-hover border border-primary text-white shadow-md shadow-primary/25' 
                  : 'bg-text-main/5 border border-text-main/10 hover:bg-primary hover:border-primary text-text-main hover:text-white'
              }`}
              onClick={() => setSelectedPlan(plan)}
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>

      {/* Simulated Checkout Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[1000] flex items-center justify-center p-6 animate-in fade-in duration-300" onClick={handleClosePayment}>
          <div 
            className="w-full max-w-[440px] p-8 bg-surface border border-text-main/10 rounded-2xl relative shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button 
              className="absolute top-4 right-4 text-text-muted hover:text-primary transition-colors cursor-pointer p-1 rounded-full hover:bg-text-main/5" 
              onClick={handleClosePayment} 
              aria-label="Close checkout"
            >
              <X size={20} />
            </button>

            {paymentSuccess ? (
              /* Success Page State */
              <div className="text-center py-6 flex flex-col gap-4 items-center animate-in fade-in duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-500">
                  <Sparkles size={26} />
                </div>
                <h2 className="text-2xl font-bold text-text-main font-display">Payment Successful!</h2>
                <p className="text-text-muted text-sm leading-relaxed font-body">
                  Thank you! You are now subscribed to the <strong>{selectedPlan.name}</strong>. Enjoy unlimited streaming on MovieHub.
                </p>
                <button 
                  className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-bold transition-colors cursor-pointer mt-2" 
                  onClick={handleClosePayment}
                >
                  Start Watching
                </button>
              </div>
            ) : (
              /* Form State */
              <>
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-text-main font-display flex items-center justify-center gap-2">
                    <Lock size={20} className="text-primary" />
                    <span>Secure Checkout</span>
                  </h2>
                  <p className="text-text-muted text-xs font-body mt-1">Completing subscription for <strong>{selectedPlan.name}</strong> ({selectedPlan.price}/mo)</p>
                </div>

                <form className="flex flex-col gap-4" onSubmit={handlePay}>
                  {/* Account Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-text-muted">Cardholder Name</label>
                    <div className="relative flex items-center">
                      <User size={16} className="absolute left-3 text-text-dim" />
                      <input 
                        type="text" 
                        className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20" 
                        required 
                        placeholder={user ? user.name : "John Doe"}
                      />
                    </div>
                  </div>

                  {/* Card Number */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-text-muted">Card Number</label>
                    <div className="relative flex items-center">
                      <CreditCard size={16} className="absolute left-3 text-text-dim" />
                      <input 
                        type="text" 
                        className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20" 
                        required 
                        maxLength={19}
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                          let matches = v.match(/\d{4,16}/g);
                          let match = (matches && matches[0]) || '';
                          let parts = [];
                          for (let i=0, len=match.length; i<len; i+=4) {
                            parts.push(match.substring(i, i+4));
                          }
                          if (parts.length > 0) {
                            setCardNumber(parts.join(' '));
                          } else {
                            setCardNumber(v);
                          }
                        }}
                      />
                    </div>
                  </div>

                  {/* Expiry and CVV Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-text-muted">Expiration Date</label>
                      <div className="relative flex items-center">
                        <Calendar size={16} className="absolute left-3 text-text-dim" />
                        <input 
                          type="text" 
                          className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20" 
                          required 
                          maxLength={5}
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
                            if (val.length > 2) {
                              setExpiry(val.substring(0, 2) + '/' + val.substring(2, 4));
                            } else {
                              setExpiry(val);
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-text-muted">CVV/CVC</label>
                      <div className="relative flex items-center">
                        <Lock size={16} className="absolute left-3 text-text-dim" />
                        <input 
                          type="password" 
                          className="w-full bg-text-main/5 border border-text-main/10 text-text-main pl-10 pr-4 py-2.5 rounded-lg outline-none focus:border-primary text-sm font-body focus:ring-1 focus:ring-primary/20" 
                          required 
                          maxLength={3}
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/gi, ''))}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-bold mt-4 shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center"
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? 'Processing Transaction...' : `Pay & Subscribe (${selectedPlan.price})`}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
