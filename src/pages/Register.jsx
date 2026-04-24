import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'customer'
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName) tempErrors.fullName = "Full Name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email format is invalid";
    }
    if (!formData.password) {
      tempErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      await register({
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role
      });
      alert("Registration successful! Please login.");
      navigate('/login');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-100 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-200 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl opacity-30"></div>

      <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl p-10 relative z-10 border border-orange-100 animate-fade-in-up">
        {/* Logo/Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-200 mx-auto mb-4 transform hover:rotate-12 transition-transform">
            <span className="text-white text-3xl font-bold italic">F</span>
          </div>
          <h2 className="text-3xl font-black text-gray-900">Join FoodDash</h2>
          <p className="text-gray-500 mt-2 font-medium">Start your delicious journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Full Name */}
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className={`w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 outline-none transition-all focus:bg-white ${
                errors.fullName ? 'border-red-400 focus:ring-red-100' : 'border-transparent focus:border-primary-500 focus:ring-4 focus:ring-primary-100'
              }`}
            />
            {errors.fullName && <p className="text-red-500 text-xs font-bold ml-1">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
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
            <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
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

          {/* Role */}
          <div className="space-y-1">
            <label className="text-sm font-bold text-gray-700 ml-1">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'customer' })}
                className={`py-3 rounded-xl font-bold transition-all border-2 ${
                  formData.role === 'customer' 
                    ? 'bg-primary-500 text-white border-primary-500 shadow-lg shadow-primary-200' 
                    : 'bg-gray-50 text-gray-500 border-transparent hover:bg-gray-100'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'restaurant' })}
                className={`py-3 rounded-xl font-bold transition-all border-2 ${
                  formData.role === 'restaurant' 
                    ? 'bg-primary-500 text-white border-primary-500 shadow-lg shadow-primary-200' 
                    : 'bg-gray-50 text-gray-500 border-transparent hover:bg-gray-100'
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
            Create Account
          </button>
        </form>

        <p className="text-center mt-8 text-gray-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 font-bold hover:underline">
            Log In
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

export default Register;
