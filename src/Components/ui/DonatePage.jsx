import { useState } from 'react';
import DashboardHeader from "./DashboardHeader";

const DonatePage = () => {
  const [donations, setDonations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingDonation, setEditingDonation] = useState(null);
  const [donationToDelete, setDonationToDelete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    expiryDate: '',
    pickupLocation: '',
    image: '🥗',
    bgGradient: 'from-green-100 to-emerald-100'
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      quantity: '',
      expiryDate: '',
      pickupLocation: '',
      image: '🥗',
      bgGradient: 'from-green-100 to-emerald-100'
    });
    setEditingDonation(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingDonation) {
      // Edit existing donation
      setDonations(donations.map(donation =>
        donation.id === editingDonation.id
          ? { ...donation, ...formData }
          : donation
      ));
    } else {
      // Add new donation
      const newDonation = {
        ...formData,
        id: Date.now(),
        status: 'Available',
        dateAdded: new Date().toLocaleDateString()
      };
      setDonations([...donations, newDonation]);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleEdit = (donation) => {
    setEditingDonation(donation);
    setFormData({
      name: donation.name,
      description: donation.description,
      quantity: donation.quantity,
      expiryDate: donation.expiryDate,
      pickupLocation: donation.pickupLocation,
      image: donation.image,
      bgGradient: donation.bgGradient
    });
    setIsModalOpen(true);
  };

  const handleDelete = (donation) => {
    setDonationToDelete(donation);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setDonations(donations.filter(donation => donation.id !== donationToDelete.id));
    setIsDeleteModalOpen(false);
    setDonationToDelete(null);
  };

  const donationImages = ['🥗', '🍕', '🥪', '🍝', '🥘', '🍛', '🥣', '🥙', '🌯', '🥙'];
  const gradients = [
    'from-green-100 to-emerald-100',
    'from-orange-100 to-red-100',
    'from-yellow-100 to-amber-100',
    'from-purple-100 to-pink-100',
    'from-indigo-100 to-blue-100',
    'from-amber-100 to-orange-100',
    'from-blue-100 to-cyan-100',
    'from-teal-100 to-green-100',
    'from-red-100 to-pink-100',
    'from-cyan-100 to-teal-100'
  ];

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
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Food Donation Management</h1>
                    <p className="text-gray-600 text-lg">Share excess food with those in need</p>
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#91c130] hover:bg-[#7ba82a] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
                  >
                    <span className="text-xl">🤝</span>
                    <span>Donate Food</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Donations Grid */}
            <div className="animate-slideInUp" style={{animationDelay: '0.3s'}}>
              {donations.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No Donations Yet</h3>
                  <p className="text-gray-600 mb-6">Start sharing food with those in need by adding your first donation.</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#91c130] hover:bg-[#7ba82a] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Add Your First Donation
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
                  {donations.map((donation, index) => (
                    <div
                      key={donation.id}
                      className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-[#91c130]/30 transition-all duration-500 animate-slideInUp transform hover:-translate-y-2"
                      style={{animationDelay: `${0.4 + index * 0.1}s`}}
                    >
                      <div className={`relative w-full h-48 bg-gradient-to-br ${donation.bgGradient} rounded-xl mb-4 flex items-center justify-center overflow-hidden`}>
                        <span className="text-6xl transform group-hover:scale-110 transition-transform duration-300">{donation.image}</span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#91c130] transition-colors duration-300">{donation.name}</h4>
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">{donation.description}</p>

                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Quantity:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.quantity}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Expiry:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.expiryDate}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Location:</span>
                          <span className="text-sm font-semibold text-gray-900">{donation.pickupLocation}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-4">
                        <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full font-semibold">
                          {donation.status}
                        </span>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(donation)}
                          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-md"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(donation)}
                          className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-md"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl max-w-sm w-full shadow-2xl border border-white/20">
              <div className="p-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-red-600 text-2xl">🗑️</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Donation?</h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{donationToDelete?.name}"</span>? This action cannot be undone.
                  </p>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => setIsDeleteModalOpen(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl font-semibold transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmDelete}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add/Edit Donation Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingDonation ? 'Edit Donation' : 'Add New Donation'}
                  </h2>
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      resetForm();
                    }}
                    className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <span className="text-gray-600">×</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Food Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Food Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Enter food name"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Describe the food you're donating"
                      required
                    />
                  </div>

                  {/* Quantity and Expiry Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Quantity *
                      </label>
                      <input
                        type="text"
                        value={formData.quantity}
                        onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                        placeholder="e.g., 2 kg, 5 pieces"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Pickup Location */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pickup Location *
                    </label>
                    <input
                      type="text"
                      value={formData.pickupLocation}
                      onChange={(e) => setFormData({...formData, pickupLocation: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Enter pickup address"
                      required
                    />
                  </div>

                  {/* Image Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Food Image
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {donationImages.map((img, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setFormData({...formData, image: img, bgGradient: gradients[index]})}
                          className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-200 ${
                            formData.image === img
                              ? 'bg-[#91c130] text-white shadow-lg scale-110'
                              : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                        >
                          {img}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(false);
                        resetForm();
                      }}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold transition-colors duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#91c130] hover:bg-[#7ba82a] text-white px-4 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
                    >
                      {editingDonation ? 'Update Donation' : 'Add Donation'}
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

export default DonatePage;