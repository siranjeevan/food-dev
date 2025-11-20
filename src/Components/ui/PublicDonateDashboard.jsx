import { useState, useEffect } from 'react';
import DashboardHeader from "./DashboardHeader";

const PublicDonateDashboard = () => {
  const [donations, setDonations] = useState([]);
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [requestForm, setRequestForm] = useState({
    name: '',
    contact: '',
    message: '',
    preferredPickupTime: ''
  });

  // Sample donation data (in a real app, this would come from an API)
  useEffect(() => {
    const sampleDonations = [
      {
        id: 1,
        name: "Fresh Vegetables",
        description: "Assorted fresh vegetables including tomatoes, onions, and leafy greens",
        quantity: "5 kg",
        expiryDate: "2024-12-25",
        pickupLocation: "Downtown Community Center",
        image: "🥬",
        bgGradient: "from-green-100 to-emerald-100",
        status: "Available",
        donorName: "Green Grocers",
        dateAdded: "2024-12-20"
      },
      {
        id: 2,
        name: "Homemade Bread",
        description: "Freshly baked whole wheat bread loaves",
        quantity: "8 loaves",
        expiryDate: "2024-12-23",
        pickupLocation: "Local Bakery Outlet",
        image: "🍞",
        bgGradient: "from-amber-100 to-orange-100",
        status: "Available",
        donorName: "City Bakery",
        dateAdded: "2024-12-21"
      },
      {
        id: 3,
        name: "Dairy Products",
        description: "Fresh milk, cheese, and yogurt",
        quantity: "3 liters milk, 2 kg cheese",
        expiryDate: "2024-12-24",
        pickupLocation: "North Side Mall",
        image: "🥛",
        bgGradient: "from-blue-100 to-cyan-100",
        status: "Available",
        donorName: "Farm Fresh Dairy",
        dateAdded: "2024-12-20"
      },
      {
        id: 4,
        name: "Cooked Meals",
        description: "Home-cooked meals ready to eat",
        quantity: "15 meal boxes",
        expiryDate: "2024-12-22",
        pickupLocation: "Community Kitchen",
        image: "🍽️",
        bgGradient: "from-purple-100 to-pink-100",
        status: "Available",
        donorName: "Helping Hands NGO",
        dateAdded: "2024-12-21"
      }
    ];
    setDonations(sampleDonations);
    setFilteredDonations(sampleDonations);
  }, []);

  // Filter donations based on search and status
  useEffect(() => {
    let filtered = donations;

    if (searchTerm) {
      filtered = filtered.filter(donation =>
        donation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donation.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        donation.donorName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(donation => donation.status === filterStatus);
    }

    setFilteredDonations(filtered);
  }, [searchTerm, filterStatus, donations]);

  const handleRequest = (donation) => {
    setSelectedDonation(donation);
    setIsRequestModalOpen(true);
  };

  const submitRequest = (e) => {
    e.preventDefault();

    // In a real app, this would send the request to the donor
    console.log('Request submitted:', {
      donation: selectedDonation,
      requester: requestForm
    });

    // Update donation status
    setDonations(donations.map(donation =>
      donation.id === selectedDonation.id
        ? { ...donation, status: 'Requested' }
        : donation
    ));

    setIsRequestModalOpen(false);
    setRequestForm({
      name: '',
      contact: '',
      message: '',
      preferredPickupTime: ''
    });
    setSelectedDonation(null);

    alert('Your request has been submitted! The donor will contact you soon.');
  };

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

      <div className="min-h-screen bg-gray-50">
        <DashboardHeader />

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="dashboard-scroll max-h-[calc(100vh-140px)] overflow-y-auto animate-fadeIn" style={{animationDelay: '0.2s'}}>

            {/* Header Section */}
            <div className="mb-8 animate-slideInUp">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="mb-6 lg:mb-0">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Available Food Donations</h1>
                    <p className="text-gray-600 text-lg">Browse and request food donations from generous donors</p>
                  </div>

                  {/* Search and Filter */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Search donations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                    />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                    >
                      <option value="all">All Status</option>
                      <option value="Available">Available</option>
                      <option value="Requested">Requested</option>
                      <option value="Claimed">Claimed</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Donations Grid */}
            <div className="animate-slideInUp" style={{animationDelay: '0.3s'}}>
              {filteredDonations.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">🔍</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Donations Found</h3>
                  <p className="text-gray-600 mb-6">
                    {searchTerm || filterStatus !== 'all'
                      ? 'Try adjusting your search or filter criteria.'
                      : 'No food donations are currently available.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
                  {filteredDonations.map((donation, index) => (
                    <div
                      key={donation.id}
                      className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-[#91c130]/30 transition-all duration-500 animate-slideInUp transform hover:-translate-y-2"
                      style={{animationDelay: `${0.4 + index * 0.1}s`}}
                    >
                      <div className={`relative w-full h-48 bg-gradient-to-br ${donation.bgGradient} rounded-xl mb-4 flex items-center justify-center overflow-hidden`}>
                        <span className="text-6xl transform group-hover:scale-110 transition-transform duration-300">{donation.image}</span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Status Badge */}
                        <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold ${
                          donation.status === 'Available'
                            ? 'bg-green-100 text-green-700'
                            : donation.status === 'Requested'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {donation.status}
                        </div>
                      </div>

                      <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#91c130] transition-colors duration-300">{donation.name}</h4>
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">{donation.description}</p>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Quantity:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.quantity}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Donor:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.donorName}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Location:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.pickupLocation}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRequest(donation)}
                        disabled={donation.status !== 'Available'}
                        className={`w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 ${
                          donation.status === 'Available'
                            ? 'bg-[#91c130] hover:bg-[#7ba82a] text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {donation.status === 'Available' ? 'Request Food' : 'Not Available'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Request Food Modal */}
        {isRequestModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Request Food</h2>
                  <button
                    onClick={() => setIsRequestModalOpen(false)}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <span className="text-gray-600">×</span>
                  </button>
                </div>

                {/* Food Info */}
                <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-bold text-gray-900 mb-2">{selectedDonation?.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{selectedDonation?.description}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Quantity: <span className="font-semibold">{selectedDonation?.quantity}</span></span>
                    <span className="text-gray-600">Donor: <span className="font-semibold">{selectedDonation?.donorName}</span></span>
                  </div>
                </div>

                <form onSubmit={submitRequest} className="space-y-6">
                  {/* Requester Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={requestForm.name}
                      onChange={(e) => setRequestForm({...requestForm, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  {/* Contact Info */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      value={requestForm.contact}
                      onChange={(e) => setRequestForm({...requestForm, contact: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  {/* Preferred Pickup Time */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Pickup Time *
                    </label>
                    <input
                      type="datetime-local"
                      value={requestForm.preferredPickupTime}
                      onChange={(e) => setRequestForm({...requestForm, preferredPickupTime: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      value={requestForm.message}
                      onChange={(e) => setRequestForm({...requestForm, message: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Any special instructions or message for the donor"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsRequestModalOpen(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#91c130] hover:bg-[#7ba82a] text-white px-4 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PublicDonateDashboard;