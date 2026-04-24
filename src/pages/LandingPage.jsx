import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-4 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
            <span className="text-white text-xl font-bold italic">F</span>
          </div>
          <span className="text-2xl font-black tracking-tight text-gray-800">
            Food<span className="text-primary-500">Dash</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-600">
          <a href="#" className="hover:text-primary-500 transition-colors">Home</a>
          <a href="#" className="hover:text-primary-500 transition-colors">Restaurants</a>
          <a href="#" className="hover:text-primary-500 transition-colors">Offers</a>
          <a href="#" className="hover:text-primary-500 transition-colors">About</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden sm:block px-6 py-2.5 font-bold text-gray-700 hover:text-primary-600 transition-all">
            Login
          </Link>
          <Link to="/register" className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary-200 transition-all hover:scale-105 active:scale-95">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-20 min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-50 rounded-l-[100px] -z-10 hidden lg:block"></div>
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-primary-700 px-4 py-2 rounded-full font-bold text-sm">
              <span className="animate-pulse">🔥</span> 50% Off your first order
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight text-gray-900">
              Delicious Food <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-orange-600">
                Delivered Faster.
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
              Order your favorite meals from the best restaurants near you and enjoy lightning-fast delivery right to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/register" className="bg-primary-500 hover:bg-primary-600 text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-primary-200 transition-all hover:scale-105 flex items-center justify-center gap-2">
                Explore Menu
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <button className="bg-white border-2 border-primary-500 text-primary-500 px-10 py-4 rounded-2xl font-black text-lg hover:bg-primary-50 transition-all flex items-center justify-center">
                Download App
              </button>
            </div>
            
            <div className="flex items-center gap-6 pt-8">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="User" />
                ))}
              </div>
              <div>
                <p className="font-bold text-gray-800">10k+ Happy Customers</p>
                <div className="flex text-yellow-400">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="/hero-bg.png" 
                alt="Delicious Food" 
                className="w-full h-auto object-cover transform hover:scale-110 transition-duration-700"
              />
            </div>
            {/* Floating stats cards */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl z-20 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Fast Delivery</p>
                  <p className="text-lg font-black">Under 30 Mins</p>
                </div>
              </div>
            </div>
            
            <div className="absolute top-1/4 -right-10 bg-white p-6 rounded-3xl shadow-2xl z-20 animate-float-delayed">
              <div className="flex items-center gap-4">
                <div className="bg-red-100 p-3 rounded-2xl text-red-600">
                  ❤️
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Trusted</p>
                  <p className="text-lg font-black">500+ Top Brands</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto text-center space-y-4 mb-16">
          <h2 className="text-primary-500 font-black tracking-widest uppercase text-sm">How it works</h2>
          <h3 className="text-4xl lg:text-5xl font-black text-gray-900">Ordering Made Simple</h3>
        </div>
        
        <div className="container mx-auto grid md:grid-cols-3 gap-12">
          {[
            {
              title: "Choose Location",
              desc: "Enter your address and find the best restaurants nearby in seconds.",
              icon: "📍",
              color: "bg-blue-50"
            },
            {
              title: "Order Selection",
              desc: "Browse through thousands of menus and pick your favorite dishes.",
              icon: "🍔",
              color: "bg-orange-50"
            },
            {
              title: "Super-Fast Delivery",
              desc: "Track your order in real-time and enjoy fresh food in record time.",
              icon: "🚀",
              color: "bg-green-50"
            }
          ].map((feature, idx) => (
            <div key={idx} className="group p-10 rounded-[40px] hover:bg-white hover:shadow-2xl hover:shadow-orange-100 transition-all duration-500 border border-transparent hover:border-orange-50 text-center">
              <div className={`${feature.color} w-24 h-24 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h4 className="text-2xl font-black mb-4">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 pt-20 pb-10 px-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold italic">F</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                FoodDash
              </span>
            </div>
            <p className="leading-relaxed">
              Making your life easier one meal at a time. The fastest food delivery platform in the world.
            </p>
          </div>
          
          <div>
            <h5 className="text-white font-black mb-6 uppercase tracking-widest text-sm">Quick Links</h5>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Explore Menu</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Career</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-white font-black mb-6 uppercase tracking-widest text-sm">Help Center</h5>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-500 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Feedback</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-white font-black mb-6 uppercase tracking-widest text-sm">Stay Updated</h5>
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-gray-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 outline-none"
              />
              <button className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 rounded-xl transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto pt-8 border-t border-gray-800 flex flex-col md:row justify-between items-center gap-4 text-sm">
          <p>&copy; 2024 FoodDash Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Global Styles for Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 6s ease-in-out infinite 3s; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
      `}} />
    </div>
  );
};

export default LandingPage;
