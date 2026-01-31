import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart, removeFromCart, clearCart } from '../store/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);

  const handleIncrease = (item) => {
    dispatch(addToCart(item));
  };

  const handleDecrease = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart());
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-lg shadow-lg p-12">
              <svg className="w-24 h-24 mx-auto text-gray-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h2 className="text-3xl font-bold mb-4 text-gray-800">Your Cart is Empty</h2>
              <p className="text-gray-600 mb-8">Add some products to get started!</p>
              <Link
                to="/"
                className="inline-block bg-gradient-to-r from-secondary to-primary hover:from-primary hover:to-secondary text-white px-8 py-3 rounded-lg font-semibold transition-all duration-500 shadow-md border-none"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-800">
          Shopping <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Cart</span>
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} in your cart
        </p>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
            {/* Table Header */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 bg-gradient-to-r from-secondary/10 to-primary/10 p-4 font-semibold text-gray-700">
              <div className="col-span-5">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-gray-200">
              {items.map((item) => (
                <div key={item.id} className="p-4 md:grid md:grid-cols-12 gap-4 items-center hover:bg-gray-50 transition-colors duration-500">
                  {/* Product Info */}
                  <div className="col-span-5 flex items-center gap-4 mb-4 md:mb-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-10 h-10 text-primary opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-500">Product ID: {item.id}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-center mb-2 md:mb-0">
                    <span className="md:hidden font-semibold text-gray-700">Price: </span>
                    <span className="text-secondary font-bold">${item.price.toFixed(2)}</span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="col-span-3 flex items-center justify-center gap-4 mb-2 md:mb-0">
                    <button
                      onClick={() => handleDecrease(item.id)}
                      className="w-8 h-8 bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-110 text-white rounded-full flex items-center justify-center transition-all duration-500 font-bold border-none"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-semibold text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrease(item)}
                      className="w-8 h-8 bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-110 text-white rounded-full flex items-center justify-center transition-all duration-500 font-bold border-none"
                    >
                      +
                    </button>
                  </div>

                  {/* Total */}
                  <div className="col-span-2 text-right">
                    <span className="md:hidden font-semibold text-gray-700">Total: </span>
                    <span className="text-lg font-bold text-gray-800">${item.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Summary */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Actions</h3>
              <div className="space-y-4">
                <Link
                  to="/"
                  className="block w-full text-center bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition-all duration-500"
                >
                  Continue Shopping
                </Link>
                <button
                  onClick={handleClearCart}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-all duration-500 border-none"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary/5 via-primary/5 to-secondary/5 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({totalQuantity} items)</span>
                  <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="border-t-2 border-gray-300 pt-4 flex justify-between text-xl font-bold text-gray-800">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
              <Link
                to="/checkout"
                className="block w-full text-center bg-[linear-gradient(to_right,theme(colors.secondary),theme(colors.primary),theme(colors.secondary),theme(colors.secondary))] bg-[length:300%_100%] bg-left hover:bg-right hover:scale-105 text-white py-4 rounded-lg font-bold text-lg transition-all duration-500 shadow-lg border-none"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
