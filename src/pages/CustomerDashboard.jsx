import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import RestaurantCard from '../components/RestaurantCard';

const CustomerDashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { setIsCartOpen, cartCount } = useCart();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/restaurants');
        const data = await response.json();
        setRestaurants(data);
      } catch (error) {
        console.error("Failed to fetch restaurants:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <nav className="bg-white/80 backdrop-blur-md border-b border-orange-100 px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
            <span className="text-white text-xl font-bold italic">F</span>
          </div>
          <span className="text-2xl font-black text-gray-800">
            Food<span className="text-primary-500">Dash</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-primary-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
          <div className="hidden md:flex flex-col items-end border-l border-orange-100 pl-6">
            <span className="text-gray-900 font-bold text-sm">Welcome back!</span>
            <span className="text-primary-600 text-xs font-black">{user?.email}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="bg-white border-2 border-primary-100 text-gray-700 hover:border-primary-500 hover:text-primary-600 px-6 py-2 rounded-xl font-bold transition-all shadow-sm"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto">
        <header className="mb-12 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-100 rounded-full blur-3xl opacity-40 -z-10"></div>
          <h1 className="text-5xl font-black text-gray-900 leading-tight">
            Browse Local <span className="text-primary-500 underline decoration-orange-200 decoration-8 underline-offset-4">Flavors</span> 🍕
          </h1>
          <p className="text-gray-500 mt-4 text-xl font-medium max-w-2xl">
            Discover the best food and drinks from top-rated restaurants in your area.
          </p>
        </header>

        {/* Search & Filter Placeholder */}
        <div className="flex flex-col md:row gap-4 mb-12">
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="Search for restaurants or dishes..." 
              className="w-full pl-14 pr-6 py-4 bg-white border-2 border-transparent focus:border-primary-500 rounded-2xl outline-none shadow-xl shadow-orange-100/50 transition-all font-medium"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="flex gap-4">
            {['Rating', 'Fast Delivery', 'Offers'].map(filter => (
              <button key={filter} className="px-6 py-4 bg-white rounded-2xl font-bold text-gray-600 border-2 border-transparent hover:border-primary-200 hover:text-primary-600 transition-all shadow-lg shadow-orange-100/50">
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {loading ? (
            <div className="col-span-full text-center py-20">
              <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500 font-bold">Loading local flavors...</p>
            </div>
          ) : restaurants.length > 0 ? (
            restaurants.map((res) => (
              <RestaurantCard 
                key={res.id} 
                id={res.id}
                name={res.name}
                category={res.category}
                rating={res.rating}
                deliveryTime={res.delivery_time}
                image={res.image_url}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-gray-500 font-bold">No restaurants found. Please start the backend!</p>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 py-10 text-center text-gray-400 font-medium border-t border-orange-100">
        <p>&copy; 2024 FoodDash. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default CustomerDashboard;
