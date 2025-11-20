import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import P3 from "../../assets/P2-3.png"

export default function UserDetails(){
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        email: '',
        address: ''
    })
    const [useCurrentLocation, setUseCurrentLocation] = useState(false)

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const getCurrentLocation = () => {
        setUseCurrentLocation(true)
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords
                    setFormData({
                        ...formData,
                        address: `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
                    })
                },
                (error) => {
                    alert('Unable to get location. Please enter manually.')
                    setUseCurrentLocation(false)
                }
            )
        } else {
            alert('Geolocation is not supported by this browser.')
            setUseCurrentLocation(false)
        }
    }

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
                .animate-slideInUp { animation: slideInUp 0.8s ease-out; }
                .animate-fadeIn { animation: fadeIn 1s ease-out; }
            `}</style>
            
            <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animate-fadeIn">
                <img src={P3} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-20" />
                
                <div className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full mx-4 border border-white/20 shadow-2xl animate-slideInUp">
                    <button
                        onClick={() => navigate('/role-select')}
                        className="absolute top-4 left-4 text-white/70 hover:text-white transition-colors duration-300"
                    >
                        ← Back
                    </button>
                    
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Complete Profile</h1>
                        <p className="text-white/70 text-lg">Enter your details to continue</p>
                    </div>
                    
                    <form className="space-y-6">
                        <div>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                            />
                        </div>
                        
                        <div>
                            <input
                                type="tel"
                                name="mobile"
                                placeholder="Mobile Number"
                                value={formData.mobile}
                                onChange={handleInputChange}
                                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                            />
                        </div>
                        
                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                            />
                        </div>
                        
                        <div className="space-y-3">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="address"
                                    placeholder="Enter your address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="flex-1 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 py-3 px-4 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-all duration-300"
                                />
                                <button
                                    type="button"
                                    onClick={getCurrentLocation}
                                    disabled={useCurrentLocation}
                                    className="bg-[#91c130] hover:bg-[#7ba82a] disabled:bg-gray-500 text-white px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100"
                                >
                                    📍
                                </button>
                            </div>
                            <p className="text-white/50 text-xs">Click 📍 to use current location or type manually</p>
                        </div>
                        
                        <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-[#91c130] to-[#7ba82a] hover:from-[#7ba82a] hover:to-[#91c130] text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            Complete Registration
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}