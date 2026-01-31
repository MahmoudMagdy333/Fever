import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const navigate = useNavigate();
  const { totalAmount, totalQuantity } = useSelector((state) => state.cart);
  const [selectedPayment, setSelectedPayment] = useState('');

  const paymentMethods = [
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when you receive your order',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      ),
    },
    {
      id: 'instapay',
      name: 'InstaPay',
      description: 'Fast and secure instant payment',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      ),
    },
    {
      id: 'vodafone',
      name: 'Vodafone Cash',
      description: 'Pay using your Vodafone wallet',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      ),
    },
  ];

  const handlePaymentSelect = (method) => {
    setSelectedPayment(method);
  };

  const handleProceed = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    navigate(`/checkout/${selectedPayment}`);
  };

  if (totalQuantity === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          Choose <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Payment Method</span>
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Select how you'd like to pay for your order
        </p>

        <div className="max-w-4xl mx-auto">
          {/* Order Summary */}
          <div className="bg-gradient-to-r from-secondary via-primary to-secondary rounded-lg shadow-lg p-8 text-white mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between items-center text-lg">
                <span>Total Items: {totalQuantity}</span>
                <span className="text-3xl font-bold">${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                onClick={() => handlePaymentSelect(method.id)}
                className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all duration-500 hover:shadow-2xl ${
                  selectedPayment === method.id
                    ? 'ring-4 ring-primary scale-105'
                    : 'hover:scale-105'
                }`}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 ${
                  selectedPayment === method.id
                    ? 'bg-gradient-to-r from-secondary to-primary'
                    : 'bg-gradient-to-br from-secondary/20 to-primary/20'
                }`}>
                  <svg
                    className={`w-8 h-8 transition-colors duration-500 ${
                      selectedPayment === method.id ? 'text-white' : 'text-primary'
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {method.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-center mb-2 text-gray-800">
                  {method.name}
                </h3>
                <p className="text-center text-gray-600 text-sm">
                  {method.description}
                </p>
                {selectedPayment === method.id && (
                  <div className="mt-4 text-center">
                    <span className="inline-flex items-center gap-2 text-primary font-semibold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Selected
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/cart')}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-lg font-semibold transition-all duration-500 border-none"
            >
              Back to Cart
            </button>
            <button
              onClick={handleProceed}
              disabled={!selectedPayment}
              className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all duration-500 shadow-lg border-none ${
                selectedPayment
                  ? 'bg-gradient-to-r from-secondary to-primary hover:from-primary hover:to-secondary text-white cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Continue to Payment Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
