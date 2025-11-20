import React from 'react';
import { featuredFoods } from "../../constants/foodData";
import DashboardHeader from "./DashboardHeader";

const BuyerDashboard = () => {

  return (
    <>
      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideInUp { animation: slideInUp 0.6s ease-out; }
        .animate-fadeIn { animation: fadeIn 1s ease-out; }

        /* Modern Glass Scrollbar */
        .dashboard-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .dashboard-scroll::-webkit-scrollbar-track {
          background: linear-gradient(180deg, rgba(145, 193, 48, 0.1), rgba(122, 168, 42, 0.1));
          border-radius: 12px;
          border: 1px solid rgba(145, 193, 48, 0.2);
        }
        .dashboard-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #91c130, #7ba82a, #6a9c26);
          border-radius: 12px;
          box-shadow: inset 0 0 6px rgba(255, 255, 255, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .dashboard-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #7ba82a, #91c130, #5a8c1a);
          transform: scaleY(1.1);
          box-shadow: inset 0 0 8px rgba(255, 255, 255, 0.5);
        }
      `}</style>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 animate-fadeIn relative overflow-hidden mb-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#91c130]/5 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-[#7ba82a]/5 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-[#6a9c26]/5 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-[#91c130]/3 rounded-full animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>

        <DashboardHeader />

        {/* Main Dashboard Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="dashboard-scroll max-h-[calc(100vh-120px)] overflow-y-auto animate-fadeIn" style={{animationDelay: '0.2s'}}>

            {/* Welcome Section */}
            <div className="mb-12 animate-slideInUp relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#91c130]/10 to-[#7ba82a]/10 rounded-3xl transform rotate-1"></div>
              <div className="relative bg-gradient-to-r from-white/80 to-gray-50/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-100 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-3">
                      🍽️ Available Food
                    </h2>
                    <p className="text-gray-700 text-xl mb-4 leading-relaxed">
                      Browse fresh, homemade food from local sellers
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-[#91c130] rounded-full mr-2"></span>
                        Fresh Daily
                      </span>
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-[#91c130] rounded-full mr-2"></span>
                        Local Sellers
                      </span>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-32 h-32 bg-gradient-to-br from-[#91c130]/20 to-[#7ba82a]/20 rounded-full flex items-center justify-center">
                      <span className="text-6xl animate-bounce">🚚</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            {/* Featured Food Section */}
            <div className="animate-slideInUp" style={{animationDelay: '0.3s'}}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Featured Food</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">

                {featuredFoods.map((food, index) => (
                  <div
                    key={food.id}
                    className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-[#91c130]/30 transition-all duration-500 animate-slideInUp transform hover:-translate-y-2"
                    style={{animationDelay: `${0.3 + index * 0.1}s`}}
                  >
                    <div className={`relative w-full h-48 bg-gradient-to-br ${food.bgGradient} rounded-xl mb-4 flex items-center justify-center overflow-hidden`}>
                      <span className="text-6xl transform group-hover:scale-110 transition-transform duration-300">{food.image}</span>
                      {/* Card overlay effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#91c130] transition-colors duration-300">{food.name}</h4>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{food.description}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[#91c130] font-bold text-xl">{food.price}</span>
                        <span className="text-gray-400 text-xs">Fresh & Healthy</span>
                      </div>
                      <button className="bg-gradient-to-r from-[#91c130] to-[#7ba82a] hover:from-[#7ba82a] hover:to-[#91c130] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                        Order Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default BuyerDashboard;