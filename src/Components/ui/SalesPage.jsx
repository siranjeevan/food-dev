import { useState } from 'react';
import { featuredFoods } from "../../constants/foodData";
import DashboardHeader from "./DashboardHeader";

const SalesPage = () => {
  const [foods, setFoods] = useState(featuredFoods);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [foodToDelete, setFoodToDelete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '🍕',
    bgGradient: 'from-orange-100 to-red-100'
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      image: '🍕',
      bgGradient: 'from-orange-100 to-red-100'
    });
    setEditingFood(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingFood) {
      // Edit existing food
      setFoods(foods.map(food =>
        food.id === editingFood.id
          ? { ...food, ...formData, price: `₹${formData.price}` }
          : food
      ));
    } else {
      // Add new food
      const newFood = {
        ...formData,
        id: Date.now(),
        price: `₹${formData.price}`
      };
      setFoods([...foods, newFood]);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleEdit = (food) => {
    setEditingFood(food);
    setFormData({
      name: food.name,
      description: food.description,
      price: food.price.replace('₹', ''),
      image: food.image,
      bgGradient: food.bgGradient
    });
    setIsModalOpen(true);
  };

  const handleDelete = (food) => {
    setFoodToDelete(food);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setFoods(foods.filter(food => food.id !== foodToDelete.id));
    setIsDeleteModalOpen(false);
    setFoodToDelete(null);
  };

  const foodImages = ['🍕', '🥗', '🍰', '🍛', '🥞', '🥤', '🍜', '🥪', '🍝', '🥘'];
  const gradients = [
    'from-orange-100 to-red-100',
    'from-green-100 to-emerald-100',
    'from-yellow-100 to-orange-100',
    'from-amber-100 to-orange-100',
    'from-yellow-100 to-amber-100',
    'from-pink-100 to-purple-100',
    'from-blue-100 to-indigo-100',
    'from-purple-100 to-pink-100',
    'from-indigo-100 to-blue-100',
    'from-red-100 to-orange-100'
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
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Food Sales Management</h1>
                  <p className="text-gray-600 text-lg">Manage your food inventory and sales</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#91c130] hover:bg-[#7ba82a] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
                >
                  <span className="text-xl">+</span>
                  <span>Add New Food</span>
                </button>
              </div>
            </div>
          </div>

          {/* Food Grid */}
          <div className="animate-slideInUp" style={{animationDelay: '0.2s'}}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
              {foods.map((food, index) => (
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
                      <span className="text-gray-400 text-xs">Available</span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(food)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-md"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(food.id)}
                        className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:shadow-md"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Food Item?</h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{foodToDelete?.name}"</span>? This action cannot be undone.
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

        {/* Add/Edit Food Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingFood ? 'Edit Food' : 'Add New Food'}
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
                      placeholder="Describe your food item"
                      required
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#91c130] focus:border-transparent transition-colors"
                      placeholder="Enter price"
                      min="1"
                      required
                    />
                  </div>

                  {/* Image Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Food Image
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {foodImages.map((img, index) => (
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
                      {editingFood ? 'Update Food' : 'Add Food'}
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

export default SalesPage;