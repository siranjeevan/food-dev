import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import P3 from "../../assets/P2-3.png"

export default function RoleSelect(){
    const [selectedRole, setSelectedRole] = useState(null)
    const navigate = useNavigate()
    
    return(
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
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }
                .animate-slideInUp { animation: slideInUp 0.8s ease-out; }
                .animate-fadeIn { animation: fadeIn 1s ease-out; }
                .animate-pulse-hover:hover { animation: pulse 0.6s ease-in-out; }
            `}</style>
            
            <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animate-fadeIn">
                <img src={P3} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                
                <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl p-12 max-w-md w-full mx-4 border border-white/20 shadow-2xl animate-slideInUp">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome</h1>
                        <p className="text-white/70 text-lg">Choose your role to continue</p>
                    </div>
                    
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <div className="group cursor-pointer" onClick={() => setSelectedRole('buyer')}>
                                <div className={`transition-all duration-300 rounded-2xl p-6 border transform hover:scale-105 ${
                                    selectedRole === 'buyer' 
                                        ? 'bg-[#91c130]/30 border-[#91c130] shadow-lg shadow-[#91c130]/20' 
                                        : 'bg-white/10 hover:bg-white/20 border-white/10 hover:border-[#91c130]/50'
                                }`}>
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                                            selectedRole === 'buyer' 
                                                ? 'bg-[#91c130] text-white' 
                                                : 'bg-[#91c130]/20 group-hover:bg-[#91c130]/40'
                                        }`}>
                                            <span className={selectedRole === 'buyer' ? 'text-white text-xl' : 'text-[#91c130] text-xl'}>🛒</span>
                                        </div>
                                        <div>
                                            <h3 className={`font-semibold text-lg transition-colors duration-300 ${
                                                selectedRole === 'buyer' 
                                                    ? 'text-[#91c130]' 
                                                    : 'text-white group-hover:text-[#91c130]'
                                            }`}>Buyer / Visiter </h3>
                                            <p className="text-white/60 text-sm">Find and purchase food items</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="group cursor-pointer" onClick={() => setSelectedRole('seller')}>
                                <div className={`transition-all duration-300 rounded-2xl p-6 border transform hover:scale-105 ${
                                    selectedRole === 'seller' 
                                        ? 'bg-[#91c130]/30 border-[#91c130] shadow-lg shadow-[#91c130]/20' 
                                        : 'bg-white/10 hover:bg-white/20 border-white/10 hover:border-[#91c130]/50'
                                }`}>
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                                            selectedRole === 'seller' 
                                                ? 'bg-[#91c130] text-white' 
                                                : 'bg-[#91c130]/20 group-hover:bg-[#91c130]/40'
                                        }`}>
                                            <span className={selectedRole === 'seller' ? 'text-white text-xl' : 'text-[#91c130] text-xl'}>🏪</span>
                                        </div>
                                        <div>
                                            <h3 className={`font-semibold text-lg transition-colors duration-300 ${
                                                selectedRole === 'seller' 
                                                    ? 'text-[#91c130]' 
                                                    : 'text-white group-hover:text-[#91c130]'
                                            }`}>Seller</h3>
                                            <p className="text-white/60 text-sm">List and donate food items</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <button 
                            onClick={() => selectedRole && navigate('/Buyer-user-details')}
                            disabled={!selectedRole}
                            className={`w-full font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                                selectedRole 
                                    ? 'bg-gradient-to-r from-[#91c130] to-[#7ba82a] hover:from-[#7ba82a] hover:to-[#91c130] text-white' 
                                    : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                            }`}
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}