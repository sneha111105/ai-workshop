import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handlePlaceOrder = async () => {
    setIsOrdering(true);
    try {
      const orderData = {
        customer_email: user?.email || "guest@example.com",
        restaurant_id: cartItems[0]?.restaurant_id,
        total_amount: cartTotal,
        items: cartItems.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        }))
      };

      const response = await fetch('http://localhost:8000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        setOrderSuccess(true);
        clearCart();
        // Redirect after 3 seconds
        setTimeout(() => navigate('/order-status'), 3000);
      }
    } catch (error) {
      console.error("Order failed:", error);
    } finally {
      setIsOrdering(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6 text-center">
        <div className="bg-white rounded-[40px] shadow-2xl p-12 max-w-lg border border-orange-100 animate-fade-in-up">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="text-4xl font-black text-gray-900 mb-4">Order Placed!</h2>
          <p className="text-gray-600 text-lg mb-8 font-medium">
            Thank you for your order. We've sent a confirmation email to <span className="text-primary-600 font-bold">{user?.email}</span>.
          </p>
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div className="bg-primary-500 h-full animate-progress"></div>
          </div>
          <p className="text-gray-400 text-sm mt-4 italic">Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 font-sans p-6 lg:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <Link to="/customer-dashboard" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
              <span className="text-white text-xl font-bold italic">F</span>
            </div>
            <span className="text-2xl font-black text-gray-800">Checkout</span>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[40px] shadow-xl p-10 border border-orange-50">
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <span className="bg-orange-100 p-2 rounded-xl text-xl">📋</span>
                Order Summary
              </h2>
              
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                    <div className="flex gap-4 items-center">
                      <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm">
                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.name}</h4>
                        <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-black text-primary-600">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                {cartItems.length === 0 && (
                   <p className="text-center py-10 text-gray-400 font-bold">Your cart is empty.</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-[40px] shadow-xl p-10 border border-orange-50">
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                <span className="bg-orange-100 p-2 rounded-xl text-xl">📍</span>
                Delivery Address
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-primary-50 border-2 border-primary-500 rounded-2xl flex items-center gap-4">
                  <div className="text-2xl">🏠</div>
                  <div>
                    <p className="font-bold">Current Address</p>
                    <p className="text-sm text-gray-500">123 Street Name, City, Country</p>
                  </div>
                </div>
                <button className="w-full py-4 border-2 border-dashed border-orange-200 text-orange-400 rounded-2xl font-bold hover:bg-orange-50 transition-colors">
                  + Add New Address
                </button>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="space-y-8">
            <div className="bg-white rounded-[40px] shadow-2xl p-10 border border-orange-50 sticky top-28">
              <h2 className="text-2xl font-black text-gray-900 mb-8">Payment</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500 font-bold">
                  <span>Delivery Fee</span>
                  <span>$2.50</span>
                </div>
                <div className="border-t border-orange-100 pt-4 flex justify-between items-center">
                  <span className="text-xl font-black text-gray-900">Total</span>
                  <span className="text-3xl font-black text-primary-600">${(cartTotal + 2.5).toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={isOrdering || cartItems.length === 0}
                className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all flex items-center justify-center gap-3 ${
                  isOrdering || cartItems.length === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                    : 'bg-primary-500 hover:bg-primary-600 text-white shadow-primary-200 hover:scale-[1.02] active:scale-95'
                }`}
              >
                {isOrdering ? (
                  <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    Place Order
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-progress { animation: progress 3s linear forwards; }
      `}} />
    </div>
  );
};

export default Checkout;
