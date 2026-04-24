import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer'
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const validate = () => {
    let tempErrors = {};
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email format is invalid";
    }
    if (!formData.password) tempErrors.password = "Password is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await fetch('http://localhost:8000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, password: formData.password, role: formData.role })
        });

        if (!response.ok) {
          const errData = await response.json();
          throw new Error(errData.detail || "Login failed");
        }

        const data = await response.json();
        // Pass user and access_token to the context login
        login(data.user, data.access_token);

        if (data.user.role === 'customer') navigate('/customer-dashboard');
        else navigate('/restaurant-dashboard');
      } catch (err) {
        setErrors({ form: err.message });
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-100 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-200 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl opacity-30"></div>

      <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl p-10 relative z-10 border border-orange-100 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-block mb-6">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-200 mx-auto transition-transform hover:rotate-6">
              <span className="text-white text-3xl font-bold italic">F</span>
            </div>
          </Link>
          <h2 className="text-3xl font-black text-gray-900">Welcome Back</h2>
          <p className="text-gray-500 mt-2 font-medium">Delivering happiness to your door</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 outline-none transition-all focus:bg-white ${
                errors.email ? 'border-red-400 focus:ring-red-100' : 'border-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs font-bold ml-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-bold text-gray-700">Password</label>
              <a href="#" className="text-xs font-bold text-primary-600 hover:underline">Forgot?</a>
            </div>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 outline-none transition-all focus:bg-white ${
                errors.password ? 'border-red-400 focus:ring-red-100' : 'border-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
              }`}
            />
            {errors.password && <p className="text-red-500 text-xs font-bold ml-1">{errors.password}</p>}
          </div>

          {/* Role Selection (Simplified for Login) */}
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Login as</label>
            <div className="flex bg-gray-50 p-1.5 rounded-2xl gap-1">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'customer' })}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  formData.role === 'customer' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'restaurant' })}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  formData.role === 'restaurant' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Restaurant
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary-500 hover:bg-primary-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary-100 transition-all hover:scale-[1.02] active:scale-95 mt-4"
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-10 text-gray-500 font-medium">
          New to FoodDash?{' '}
          <Link to="/register" className="text-primary-600 font-bold hover:underline">
            Create Account
          </Link>
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
};

export default Login;
