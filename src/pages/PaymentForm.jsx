import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { clearCart } from '../store/cartSlice';

const PaymentForm = () => {
  const { method } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { totalAmount, totalQuantity } = useSelector((state) => state.cart);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    secondPhone: '',
    email: '',
    address: '',
    notes: '',
  });

  const paymentInfo = {
    cod: {
      title: 'Cash on Delivery',
      description: 'Pay when you receive your order at your doorstep',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      ),
    },
    instapay: {
      title: 'InstaPay',
      description: 'Fast and secure instant payment service',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      ),
    },
    vodafone: {
      title: 'Vodafone Cash',
      description: 'Pay using your Vodafone wallet balance',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      ),
    },
  };

  const currentPayment = paymentInfo[method] || paymentInfo.cod;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate order processing
    alert(`Order placed successfully!\n\nPayment Method: ${currentPayment.title}\nTotal: $${totalAmount.toFixed(2)}\n\nThank you for your purchase!`);
    
    // Clear cart and redirect
    dispatch(clearCart());
    navigate('/');
  };

  if (totalQuantity === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          Complete Your <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Order</span>
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Fill in your details to complete the purchase
        </p>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Order Info Sidebar */}
          <div className="md:col-span-1">
            {/* Payment Method Card */}
            <div className="bg-gradient-to-br from-secondary to-primary rounded-lg shadow-lg p-6 text-white mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {currentPayment.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{currentPayment.title}</h3>
                  <p className="text-sm opacity-90">{currentPayment.description}</p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Order Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Items ({totalQuantity})</span>
                  <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="border-t-2 border-gray-300 pt-3 flex justify-between text-xl font-bold">
                  <span className="text-gray-800">Total</span>
                  <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-800">Shipping Information</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      First Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-500"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Last Name <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-500"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                {/* Phone Fields */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Phone Number <span className="text-secondary">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-500"
                      placeholder="+20 123 456 7890"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Second Phone Number
                    </label>
                    <input
                      type="tel"
                      name="secondPhone"
                      value={formData.secondPhone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-500"
                      placeholder="+20 123 456 7890"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email Address <span className="text-secondary">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-500"
                    placeholder="john.doe@example.com"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Shipping Address <span className="text-secondary">*</span>
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none transition-colors duration-500"
                    placeholder="Street, Building, Apartment, City, Postal Code"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none transition-colors duration-500"
                    placeholder="Any special instructions for delivery..."
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => navigate('/checkout')}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-lg font-semibold transition-all duration-500 border-none"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-secondary to-primary hover:from-primary hover:to-secondary text-white py-4 rounded-lg font-bold text-lg transition-all duration-500 shadow-lg border-none"
                  >
                    Place Order - ${totalAmount.toFixed(2)}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
