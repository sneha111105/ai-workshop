import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OrderStatus = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [latestOrder, setLatestOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const statuses = ['Pending', 'Accepted', 'Delivering', 'Delivered'];
  const statusLabels = {
    'Pending': 'Order Placed',
    'Accepted': 'Preparing Food',
    'Delivering': 'On the Way',
    'Delivered': 'Delivered'
  };

  const fetchLatestOrder = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/orders/customer/${user?.email}`);
      const data = await response.json();
      if (data.length > 0) {
        setLatestOrder(data[0]);
      }
    } catch (error) {
      console.error("Error fetching status:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatestOrder();
    // Poll every 5 seconds for updates
    const interval = setInterval(fetchLatestOrder, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const getCurrentStep = () => {
    return statuses.indexOf(latestOrder?.status) || 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!latestOrder) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-8 text-center">
        <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-orange-100 max-w-md">
          <div className="text-6xl mb-6">🕵️‍♂️</div>
          <h2 className="text-3xl font-black mb-4">No active orders</h2>
          <p className="text-gray-500 font-medium mb-8">You haven't placed any orders yet. Ready to grab some food?</p>
          <Link to="/customer-dashboard" className="bg-primary-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg block">Browse Restaurants</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 font-sans p-6 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <Link to="/customer-dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-xl font-bold italic">F</span>
            </div>
            <span className="text-2xl font-black text-gray-800">Track Order</span>
          </Link>
          <div className="bg-white px-6 py-2 rounded-full border border-orange-100 font-bold text-gray-500 shadow-sm">
            Order #{latestOrder.id}
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl p-10 lg:p-16 border border-orange-50 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
            <div 
              className="h-full bg-primary-500 transition-all duration-1000 ease-in-out" 
              style={{ width: `${(getCurrentStep() / (statuses.length - 1)) * 100}%` }}
            ></div>
          </div>

          <div className="text-center mb-16">
            <div className="text-6xl mb-6 animate-bounce-slow">
              {latestOrder.status === 'Pending' && '🛒'}
              {latestOrder.status === 'Accepted' && '👨‍🍳'}
              {latestOrder.status === 'Delivering' && '🛵'}
              {latestOrder.status === 'Delivered' && '✅'}
            </div>
            <h1 className="text-5xl font-black text-gray-900 mb-4">{statusLabels[latestOrder.status]}</h1>
            <p className="text-gray-500 text-lg font-medium">Estimated Arrival: <span className="text-primary-600 font-black">25-35 mins</span></p>
          </div>

          {/* Progress Stepper */}
          <div className="relative flex justify-between items-start mb-20 max-w-2xl mx-auto">
            {statuses.map((s, idx) => {
              const isActive = idx <= getCurrentStep();
              const isCurrent = idx === getCurrentStep();
              return (
                <div key={s} className="flex flex-col items-center relative z-10">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                    isActive ? 'bg-primary-500 border-primary-100 text-white shadow-lg shadow-primary-200' : 'bg-white border-gray-100 text-gray-300'
                  } ${isCurrent ? 'scale-125' : ''}`}>
                    {isActive ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className="font-black text-sm">{idx + 1}</span>
                    )}
                  </div>
                  <span className={`mt-4 text-xs font-black uppercase tracking-widest ${isActive ? 'text-primary-600' : 'text-gray-300'}`}>
                    {s}
                  </span>
                </div>
              );
            })}
            <div className="absolute top-6 left-0 w-full h-1 bg-gray-100 -z-0"></div>
          </div>

          <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100">
            <h3 className="text-xl font-black text-gray-900 mb-6">Order Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-gray-600 font-bold">
                <span>Total Paid</span>
                <span className="text-gray-900 font-black text-2xl">${latestOrder.total_amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600 font-medium border-t border-orange-100 pt-4">
                <span>Delivery Address</span>
                <span className="text-gray-900 font-bold">123 Street Name, City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link to="/customer-dashboard" className="text-gray-500 font-bold hover:text-primary-500 transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s infinite; }
      `}} />
    </div>
  );
};

export default OrderStatus;
