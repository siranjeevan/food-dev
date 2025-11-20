import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLogo from "../../assets/AppLogo1.png";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <header className="relative z-20 bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="relative group">
              {/* Enhanced Logo Container */}
              <div className="relative w-16 h-16 bg-gradient-to-br from-[#91c130] via-[#7ba82a] to-[#6a9c26] rounded-2xl flex items-center justify-center overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500 transform group-hover:scale-105 border border-white/50">
                {/* Multi-layer Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-white/10 to-transparent rounded-2xl"></div>
                <div className="absolute inset-0 bg-gradient-to-tl from-[#91c130]/10 to-transparent rounded-2xl"></div>

                {/* Logo Image with Enhanced Animation */}
                <img
                  src={AppLogo}
                  alt="App Logo"
                  className="w-12 h-12 object-contain relative z-10 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                />

                {/* Enhanced Decorative Elements */}
                <div className="absolute top-1 right-1 w-3 h-3 bg-white/40 rounded-full animate-pulse shadow-sm"></div>
                <div className="absolute bottom-1 left-1 w-2 h-2 bg-white/30 rounded-full animate-pulse shadow-sm" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute top-1/2 right-1 w-1 h-1 bg-white/50 rounded-full animate-ping shadow-sm" style={{animationDelay: '1s'}}></div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#91c130]/20 to-[#7ba82a]/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                <span className="bg-gradient-to-r from-[#91c130] to-[#7ba82a] bg-clip-text text-transparent">Plates</span>
                <span className="text-gray-700 mx-1">2</span>
                <span className="bg-gradient-to-r from-[#91c130] to-[#7ba82a] bg-clip-text text-transparent">People</span>
              </h1>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#91c130] to-[#7ba82a] rounded-full shadow-sm"></div>
                <p className="text-gray-600 text-sm font-medium">Food Marketplace</p>
                <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#91c130] to-[#7ba82a] rounded-full shadow-sm"></div>
              </div>
            </div>
          </div>

          {/* Right Section with Enhanced Navigation and Profile */}
          <div className="flex items-center space-x-4">
            {/* Enhanced Donate Button */}
            <button
              onClick={() => navigate('/donate')}
              className="relative group bg-gradient-to-r from-[#91c130] via-[#7ba82a] to-[#6a9c26] hover:from-[#7ba82a] hover:via-[#91c130] hover:to-[#5a8c1a] text-white px-5 py-3 rounded-2xl text-sm font-bold transition-all duration-500 shadow-xl hover:shadow-2xl transform hover:scale-110 hover:-rotate-1 flex items-center space-x-2 overflow-hidden"
            >
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Animated Icon */}
              <span className="relative z-10 text-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">🤝</span>

              {/* Button Text with Animation */}
              <span className="relative z-10 hidden sm:inline transform group-hover:scale-105 transition-transform duration-300">
                Donate Food
              </span>
              <span className="relative z-10 sm:hidden transform group-hover:scale-105 transition-transform duration-300">
                Donate
              </span>

              {/* Decorative Elements */}
              <div className="absolute top-1 right-1 w-2 h-2 bg-white/30 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-1 left-1 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{animationDelay: '0.5s'}}></div>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#91c130]/30 to-[#7ba82a]/30 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </button>

            {/* Enhanced Navigation Bar */}
            <nav className="hidden lg:flex">
              <div className="flex space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-1.5 shadow-lg">
                <button
                  onClick={() => {
                    setActiveTab('home');
                    navigate('/dashboard');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === 'home'
                      ? 'bg-white text-[#91c130] shadow-lg transform scale-105 border border-[#91c130]/20'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                  }`}
                >
                  🏠 Home
                </button>
                <button
                  onClick={() => {
                    setActiveTab('sell');
                    navigate('/sales');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === 'sell'
                      ? 'bg-white text-[#91c130] shadow-lg transform scale-105 border border-[#91c130]/20'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                  }`}
                >
                  💰 Sell
                </button>
                <button
                  onClick={() => {
                    setActiveTab('browse');
                    navigate('/donations');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    activeTab === 'browse'
                      ? 'bg-white text-[#91c130] shadow-lg transform scale-105 border border-[#91c130]/20'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/80 hover:shadow-md'
                  }`}
                >
                  🔍 Browse
                </button>
              </div>
            </nav>

            {/* Enhanced Profile Section */}
            <div className="flex items-center space-x-4 pl-6 border-l border-gray-200">
              <div className="text-right">
                <p className="text-gray-900 font-semibold text-sm">Welcome back!</p>
                <p className="text-gray-600 text-xs">John Doe</p>
              </div>
              <button className="relative w-12 h-12 bg-gradient-to-br from-gray-100 via-gray-50 to-white rounded-2xl flex items-center justify-center border-2 border-gray-200/50 hover:border-[#91c130]/30 hover:shadow-lg transition-all duration-300 group">
                <span className="text-gray-700 text-lg group-hover:scale-110 transition-transform duration-300">👤</span>
                {/* Profile glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#91c130]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;