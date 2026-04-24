import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ id, name, category, rating, deliveryTime, image }) => {
  return (
    <div className="group bg-white rounded-[32px] overflow-hidden shadow-xl shadow-orange-100/50 border border-orange-50 hover:shadow-2xl hover:shadow-primary-100 transition-all duration-500 hover:-translate-y-2">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
          <span className="text-orange-500 font-black text-sm">★</span>
          <span className="font-bold text-gray-800 text-sm">{rating}</span>
        </div>
        <div className="absolute bottom-4 left-4 bg-primary-500 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-lg">
          {deliveryTime}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-black text-gray-900 group-hover:text-primary-600 transition-colors">
            {name}
          </h3>
        </div>
        <p className="text-gray-500 font-medium text-sm mb-6 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary-400 rounded-full"></span>
          {category}
        </p>
        
        <Link to={`/restaurant/${id}`} className="w-full bg-gray-50 hover:bg-primary-500 group-hover:bg-primary-500 text-gray-700 group-hover:text-white py-3 rounded-2xl font-bold transition-all flex items-center justify-center gap-2">
          View Menu
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default RestaurantCard;
