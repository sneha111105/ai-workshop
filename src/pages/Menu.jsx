import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToCart, setIsCartOpen, cartCount } = useCart();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        // Fetch restaurant details
        const resResponse = await fetch(`http://localhost:8000/api/restaurants/${id}`);
        const resData = await resResponse.json();
        setRestaurant(resData);

        // Fetch menu items
        const menuResponse = await fetch(`http://localhost:8000/api/restaurants/${id}/menu`);
        const menuData = await menuResponse.json();
        setMenuItems(menuData);
      } catch (error) {
        console.error("Error fetching menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, [id]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <nav className="bg-white/80 backdrop-blur-md border-b border-orange-100 px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <Link to="/customer-dashboard" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
            <span className="text-white text-xl font-bold italic">F</span>
          </div>
          <span className="text-2xl font-black text-gray-800">
            Food<span className="text-primary-500">Dash</span>
          </span>
        </Link>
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
          <button 
            onClick={handleLogout}
            className="text-gray-600 font-bold hover:text-primary-600 transition-colors border-l border-orange-100 pl-6"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="h-64 relative overflow-hidden">
        <img 
          src={restaurant?.image_url} 
          alt={restaurant?.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-black mb-2">{restaurant?.name}</h1>
            <p className="text-lg font-bold opacity-90">{restaurant?.category} • ★ {restaurant?.rating}</p>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto p-8 -mt-10 relative z-10">
        <div className="bg-white rounded-[40px] shadow-2xl p-10 border border-orange-50">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black text-gray-900">Menu Items</h2>
            <div className="bg-orange-100 text-primary-700 px-6 py-2 rounded-full font-bold">
              {menuItems.length} Choices Available
            </div>
          </div>

          <div className="space-y-8">
            {menuItems.map((item) => (
              <div key={item.id} className="group flex flex-col md:flex-row gap-8 items-center p-6 rounded-3xl hover:bg-orange-50 transition-all duration-300 border border-transparent hover:border-orange-100">
                <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden shadow-lg">
                  <img 
                    src={item.image_url} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-black text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <span className="text-3xl font-black text-primary-600">${item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addToCart({ ...item, restaurant_id: restaurant.id })}
                      className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-primary-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="py-20 text-center text-gray-400 font-medium">
        <p>&copy; 2024 FoodDash. Deliciously Yours.</p>
      </footer>
    </div>
  );
};

export default Menu;
