import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RestaurantDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Mocking the restaurant ID as 1 for demonstration
  const restaurantId = 1;

  const fetchMenu = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/restaurants/${restaurantId}/menu`);
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/restaurants/${restaurantId}/orders`);
      const data = await response.json();
      // Show all non-delivered orders
      setOrders(data.filter(o => o.status !== 'Delivered' && o.status !== 'Rejected'));
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  // ... (init and handleStatusUpdate)

  const getNextStatus = (currentStatus) => {
    const flow = {
      'Pending': 'Accepted',
      'Accepted': 'Delivering',
      'Delivering': 'Delivered'
    };
    return flow[currentStatus];
  };

  const getStatusButtonColor = (status) => {
    const colors = {
      'Pending': 'bg-green-500 hover:bg-green-600',
      'Accepted': 'bg-blue-500 hover:bg-blue-600',
      'Delivering': 'bg-purple-500 hover:bg-purple-600'
    };
    return colors[status] || 'bg-primary-500';
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await Promise.all([fetchMenu(), fetchOrders()]);
      setLoading(false);
    };
    init();
  }, []);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await fetch(`http://localhost:8000/api/orders/${orderId}/status?status=${status}`, {
        method: 'PATCH'
      });
      fetchOrders();
    } catch (error) {
      console.error("Status update failed:", error);
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400',
    restaurant_id: restaurantId
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingItem ? 'PUT' : 'POST';
    const url = editingItem 
      ? `http://localhost:8000/api/menu/${editingItem.id}` 
      : 'http://localhost:8000/api/menu';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setShowForm(false);
        setEditingItem(null);
        setFormData({ name: '', description: '', price: '', image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400', restaurant_id: restaurantId });
        fetchMenu();
      }
    } catch (error) {
      console.error("Operation failed:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await fetch(`http://localhost:8000/api/menu/${id}`, { method: 'DELETE' });
        fetchMenu();
      } catch (error) {
        console.error("Delete failed:", error);
      }
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      image_url: item.image_url,
      restaurant_id: restaurantId
    });
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-orange-50 font-sans">
      <nav className="bg-white border-b border-orange-100 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold italic">F</span>
          </div>
          <span className="text-xl font-black">FoodDash <span className="text-primary-500 text-sm font-bold">Restaurant</span></span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-gray-500 text-sm font-bold">{user?.email}</span>
          <button onClick={handleLogout} className="text-gray-600 font-bold hover:text-primary-600 transition-colors">Logout</button>
        </div>
      </nav>

      <main className="p-8 max-w-6xl mx-auto">
        {/* Active Orders Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
            <span className="animate-pulse w-3 h-3 bg-red-500 rounded-full"></span>
            Active Orders
          </h2>
          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-orange-100">
              <p className="text-gray-400 font-bold">No active orders at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-xs text-gray-400 font-black uppercase">Order #{order.id}</p>
                      <span className="text-[10px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">
                        {order.status}
                      </span>
                    </div>
                    <p className="font-bold text-gray-900">{order.customer_email}</p>
                    <p className="text-primary-600 font-black text-lg">${order.total_amount.toFixed(2)}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status))}
                      className={`${getStatusButtonColor(order.status)} text-white px-5 py-2 rounded-xl font-bold text-sm transition-all shadow-lg shadow-gray-200`}
                    >
                      {order.status === 'Pending' ? 'Accept' : 
                       order.status === 'Accepted' ? 'Start Delivery' : 
                       'Complete'}
                    </button>
                    {order.status === 'Pending' && (
                      <button 
                        onClick={() => handleStatusUpdate(order.id, 'Rejected')}
                        className="bg-red-50 text-red-500 px-5 py-2 rounded-xl font-bold text-sm hover:bg-red-100 transition-all"
                      >
                        Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-gray-900">Manage Your Business 🏪</h1>
            <p className="text-gray-600 mt-2 text-lg">Manage your dishes and orders</p>
          </div>
          <button 
            onClick={() => { setShowForm(true); setEditingItem(null); }}
            className="bg-primary-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary-100 hover:scale-105 transition-all"
          >
            + Add New Dish
          </button>
        </header>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-[40px] shadow-2xl p-10 w-full max-w-md animate-fade-in-up">
              <h2 className="text-2xl font-black mb-6">{editingItem ? 'Edit Dish' : 'Add New Dish'}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" placeholder="Dish Name" required
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 outline-none transition-all"
                />
                <input 
                  type="text" placeholder="Description" required
                  value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 outline-none transition-all"
                />
                <input 
                  type="number" step="0.01" placeholder="Price" required
                  value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})}
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-primary-500 outline-none transition-all"
                />
                <div className="flex gap-4 pt-4">
                  <button type="submit" className="flex-1 bg-primary-500 text-white py-3 rounded-xl font-bold shadow-lg">Save Dish</button>
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bg-white rounded-[40px] shadow-xl overflow-hidden border border-orange-50">
          <table className="w-full">
            <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-black tracking-widest">
              <tr>
                <th className="px-8 py-6 text-left">Dish</th>
                <th className="px-8 py-6 text-left">Category</th>
                <th className="px-8 py-6 text-left">Price</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan="4" className="text-center py-10 font-bold text-gray-400">Loading menu...</td></tr>
              ) : menuItems.map((item) => (
                <tr key={item.id} className="hover:bg-orange-50/50 transition-colors">
                  <td className="px-8 py-6 flex items-center gap-4">
                    <img src={item.image_url} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                    <span className="font-bold text-gray-900">{item.name}</span>
                  </td>
                  <td className="px-8 py-6 text-gray-500 font-medium">{item.description}</td>
                  <td className="px-8 py-6 font-black text-primary-600">${item.price.toFixed(2)}</td>
                  <td className="px-8 py-6 text-right space-x-4">
                    <button onClick={() => handleEdit(item)} className="text-blue-500 font-bold hover:underline">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 font-bold hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default RestaurantDashboard;
