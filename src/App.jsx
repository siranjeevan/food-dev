import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BackgroundImages, HomePage, SafetyNoticePage, Login, SignUp, RoleSelect, SellerDetails } from './Components';
import UserDetails from './Components/ui/BuyerUserDetails';
import BuyerDashboard from './Components/ui/BuyerDashboard';
import SalesPage from './Components/ui/SalesPage';
import DonatePage from './Components/ui/DonatePage';
import PublicDonateDashboard from './Components/ui/PublicDonateDashboard';
import { useNavigate } from 'react-router-dom';
import './App.css';

function HomePageWithNav() {
  const navigate = useNavigate();
  
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <BackgroundImages />
      <HomePage />
      <button 
        onClick={() => navigate('/safety')}
        className='absolute right-0 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-[#91c130] hover:to-green-400 text-white p-5 rounded-l-2xl transition-all duration-500 hover:scale-110 shadow-2xl hover:shadow-green-500/50 group overflow-hidden'
        aria-label='Navigate to Safety Notice'
      >
        <div className='absolute inset-0 bg-white/20 rounded-full transform scale-0 group-hover:scale-150 transition-transform duration-700'></div>
        <svg className='w-8 h-8 transform group-hover:translate-x-3 group-hover:rotate-12 transition-all duration-500 relative z-10' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z' />
        </svg>
      </button>
    </div>
  );
}

function SafetyPageWithNav() {
  const navigate = useNavigate();
  
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <SafetyNoticePage />
      <button 
        onClick={() => navigate('/safety')}
        className="absolute top-8 left-8 bg-[#91c130] hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl z-20 flex items-center gap-2"
      >
        Contact Us
      </button>
      <button 
        onClick={() => navigate('/login')}
        className='absolute right-0 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-[#91c130] hover:to-green-400 text-white p-5 rounded-l-2xl transition-all duration-500 hover:scale-110 shadow-2xl hover:shadow-green-500/50 group overflow-hidden'
        aria-label='Navigate to Safety Notice'
      >
        <div className='absolute inset-0 bg-white/20 rounded-full transform scale-0 group-hover:scale-150 transition-transform duration-700'></div>
        <svg className='w-8 h-8 transform group-hover:translate-x-3 group-hover:rotate-12 transition-all duration-500 relative z-10' fill='currentColor' viewBox='0 0 24 24'>
          <path d='M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z' />
        </svg>
      </button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <main className="relative w-full h-screen overflow-hidden">
        <Routes>
          <Route path="/" element={<HomePageWithNav />} />
          <Route path="/safety" element={<SafetyPageWithNav />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/role-select" element={<RoleSelect />} />
          <Route path="/Buyer-user-details" element={<UserDetails />} />
          <Route path="/seller-details" element={<SellerDetails />} />
          <Route path="/dashboard" element={<BuyerDashboard />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/donations" element={<PublicDonateDashboard />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;