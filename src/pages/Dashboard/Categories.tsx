import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Edit, Trash2, Plus } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  count: number;
  icon: string;
}

const dummyCategories: Category[] = [
  { id: '1', name: 'Trades & Services', count: 12, icon: '🔧' },
  { id: '2', name: 'Home Services', count: 15, icon: '🏠' },
  { id: '3', name: 'Health & Medical Services', count: 18, icon: '⚕️' },
  { id: '4', name: 'Beauty & Wellness', count: 14, icon: '💄' },
  { id: '5', name: 'Education & Tutoring', count: 21, icon: '📚' },
  { id: '6', name: 'Automotive Services', count: 11, icon: '🚗' },
  { id: '7', name: 'Creative & Media Services', count: 16, icon: '🎨' },
  { id: '8', name: 'Professional Services', count: 19, icon: '💼' },
  { id: '9', name: 'Event & Party Services', count: 13, icon: '🎉' },
  { id: '10', name: 'Technology & IT Services', count: 20, icon: '💻' },
];

export default function Categories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState(dummyCategories);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleDelete = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-1">Create and manage main categories and subcategories.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition font-medium"
        >
          <Plus size={18} />
          Add Categories
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            {/* Header with Icon and Actions */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3 flex-1">
                <span className="text-4xl">{category.icon}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.count}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-md transition text-gray-600 hover:text-gray-900">
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="p-2 hover:bg-red-50 rounded-md transition text-gray-600 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Manage Button */}
            <button 
              onClick={() => navigate('/dashboard/subcategories')}
              className="w-full bg-black text-white py-2 rounded-md font-medium text-sm hover:bg-gray-800 transition">
              Manage Categories
            </button>
          </div>
        ))}
      </div>

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Add New Category</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              setShowAddModal(false);
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Category Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Pet Services"
                    className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">Icon</label>
                  <input
                    type="text"
                    placeholder="e.g., 🐾"
                    className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 border border-gray-200 rounded-md text-gray-900 font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
