import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import P3 from "../../assets/P2-3.png";

const SellerDetails = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    shopName: '',
    mobileNumber: '',
    location: '',
    gpsCoordinates: '',
    fssaiLicense: '',
    email: '',
    shopDescription: '',
    governmentId: null,
    safetyDeclaration: false,
    termsConditions: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Seller details:', formData);
  };

  return (
    <>
      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slideInUp { animation: slideInUp 0.8s ease-out; }
        .animate-fadeIn { animation: fadeIn 1s ease-out; }

        /* Custom Glassmorphism Scrollbar - Hidden by default, visible on scroll */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .custom-scrollbar:hover::-webkit-scrollbar,
        .custom-scrollbar:active::-webkit-scrollbar {
          opacity: 1;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #91c130, #7ba82a);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #7ba82a, #91c130);
          transform: scaleY(1.1);
        }
      `}</style>

      <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animate-fadeIn">
        <img src={P3} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-20" />


        <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl p-4 sm:p-6 lg:p-8 max-w-2xl w-full mx-2 sm:mx-4 border border-white/20 shadow-2xl animate-slideInUp max-h-[90vh] overflow-y-auto custom-scrollbar">
          <button
            onClick={() => navigate('/role-select')}
            className="absolute top-4 left-4 text-white/70 hover:text-white transition-colors duration-300"
          >
            ← Back
          </button>

          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#91c130] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <span className="text-white text-xl sm:text-2xl">🏪</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Seller Registration</h1>
            <p className="text-white/70 text-base sm:text-lg">Complete your seller profile</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Required Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                  placeholder="Full Name *"
                />
              </div>

              <div>
                <input
                  type="text"
                  id="shopName"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                  placeholder="Shop Name *"
                />
              </div>
            </div>

            <div>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                placeholder="Mobile Number *"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                  placeholder="Location *"
                />
              </div>

              <div>
                <input
                  type="text"
                  id="gpsCoordinates"
                  name="gpsCoordinates"
                  value={formData.gpsCoordinates}
                  onChange={handleChange}
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                  placeholder="GPS Coordinates (optional)"
                />
              </div>
            </div>

            <div>
              <input
                type="text"
                id="fssaiLicense"
                name="fssaiLicense"
                value={formData.fssaiLicense}
                onChange={handleChange}
                required
                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                placeholder="FSSAI License Number *"
              />
            </div>

            {/* Optional Fields */}
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                    placeholder="Email Address"
                  />
                </div>

                <div>
                  <input
                    type="file"
                    id="governmentId"
                    name="governmentId"
                    onChange={handleChange}
                    accept="image/*"
                    className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#91c130] file:text-white hover:file:bg-[#7ba82a]"
                  />
                  <p className="text-white/50 text-xs mt-1">Government ID (Aadhaar)</p>
                </div>
              </div>

              <div>
                <textarea
                  id="shopDescription"
                  name="shopDescription"
                  value={formData.shopDescription}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                  placeholder="Shop Description"
                />
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="safetyDeclaration"
                  name="safetyDeclaration"
                  checked={formData.safetyDeclaration}
                  onChange={handleChange}
                  required
                  className="w-4 h-4 text-[#91c130] border-white/20 rounded focus:ring-[#91c130] mt-1 bg-white/10"
                />
                <label htmlFor="safetyDeclaration" className="ml-2 text-sm sm:text-base text-white leading-relaxed">
                  I confirm this food is fresh and safe to share. *
                </label>
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="termsConditions"
                  name="termsConditions"
                  checked={formData.termsConditions}
                  onChange={handleChange}
                  required
                  className="w-4 h-4 text-[#91c130] border-white/20 rounded focus:ring-[#91c130] mt-1 bg-white/10"
                />
                <label htmlFor="termsConditions" className="ml-2 text-sm sm:text-base text-white leading-relaxed">
                  I agree to the Terms & Conditions *
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#91c130] to-[#7ba82a] hover:from-[#7ba82a] hover:to-[#91c130] text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Complete Registration
            </button>
          </form>

          <p className="mt-4 sm:mt-6 text-center text-xs sm:text-sm text-white/70">
            Already registered?{' '}
            <button onClick={() => navigate('/login')} className="text-[#91c130] hover:text-white font-medium transition-colors duration-300">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </>
  );
};

export default SellerDetails;