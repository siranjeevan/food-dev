import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Login1 from "../../assets/Login1.png"
import P1 from "../../assets/P3-1.png"

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
  };

  return (
    <div>
      <img src={P1} alt="" className='absolute inset-0 w-full h-full overflow-hidden' />
      <div className="absolute top-0 left-37 z-10">
        <h1 className="font-bold" style={{fontFamily: 'Georgia, "Times New Roman", serif', letterSpacing: '2px', textShadow: '5px 6px 4px rgba(0,0,0,0.3)'}}>
          <span className="text-black text-[72px]">plates </span>
          <span className="text-[#91c130] text-[120px]">2</span>
          <span className="text-black text-[72px]"> people</span>
        </h1>
      </div>
      <div className="min-h-screen flex relative">
        <div className="hidden lg:flex lg:w-3/5 items-center justify-center p-8">
          <img 
            src={Login1} 
            alt="Food Saving Platform" 
            className="w-full h-full object-cover mt-20"
          />
        </div>
        
        {/* Right Side - Login Form */}
        <div className="w-full lg:w-2/5 flex items-center justify-center p-4 ">
          <div className="w-full max-w-md -ml-50">
          <div className="bg-[#e2bf8f]/10 backdrop-blur-sm rounded-2xl shadow-2xl p-8 -ml-10 ">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#91c130] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
              <p className="text-gray-600 mt-2">Sign in to your account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 ">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                  placeholder="Enter your password"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input type="checkbox" className="w-4 h-4 text-[#91c130] border-gray-300 rounded focus:ring-[#91c130]" required />
                  <span className="ml-2 text-sm text-gray-600">I agree to the Terms and Privacy Policy</span>
                </div>
                <a href="#" className="text-sm text-[#91c130] hover:text-green-600 font-medium">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-[#91c130] hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-[#91c130] focus:ring-offset-2"
              >
                Sign In
              </button>
            </form>

            {/* Divider */}
            <div className="mt-6 flex items-center">
              <div className="flex-1 border-t border-gray-300"></div>
              <span className="px-4 text-sm text-gray-500">or</span>
              <div className="flex-1 border-t border-gray-300"></div>
            </div>

            {/* Social Login */}
            <button className="w-full mt-4 bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>

            {/* Sign Up Link */}
            <p className="mt-6 text-center text-sm text-gray-600">
              Don't have an account?{' '}
              <button onClick={() => navigate('/signup')} className="text-[#91c130] hover:text-green-600 font-medium">
                Sign up
              </button>
            </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;