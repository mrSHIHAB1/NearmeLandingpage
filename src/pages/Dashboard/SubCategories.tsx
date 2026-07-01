import { useState } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';

interface SubCategory {
  id: string;
  name: string;
}

interface CategoryWithSubcategories {
  id: string;
  name: string;
  subcategories: SubCategory[];
}

const dummyCategoriesWithSubs: CategoryWithSubcategories[] = [
  {
    id: '1',
    name: 'Trades & Services',
    subcategories: [
      { id: 'sub1', name: 'Plumbing' },
      { id: 'sub2', name: 'General/Plumbing' },
      { id: 'sub3', name: 'Leak Detection' },
      { id: 'sub4', name: 'Drain Cleaning' },
      { id: 'sub5', name: 'Water Heater' },
      { id: 'sub6', name: 'Pipe Insulation' },
    ],
  },
  {
    id: '2',
    name: 'Home Services',
    subcategories: [
      { id: 'sub7', name: 'Cleaning' },
      { id: 'sub8', name: 'Maintenance' },
    ],
  },
  {
    id: '3',
    name: 'Health & Medical Services',
    subcategories: [
      { id: 'sub9', name: 'Dental' },
      { id: 'sub10', name: 'Physical Therapy' },
    ],
  },
];

const servicesData = [
  'Electrical',
  'Carpentry',
  'Handyman',
  'Gas Fitting',
];

export default function SubCategories() {
  const [selectedCategory, setSelectedCategory] = useState(dummyCategoriesWithSubs[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [subcategories, setSubcategories] = useState(selectedCategory.subcategories);

  const handleCategoryChange = (categoryId: string) => {
    const category = dummyCategoriesWithSubs.find((c) => c.id === categoryId);
    if (category) {
      setSelectedCategory(category);
      setSubcategories(category.subcategories);
    }
  };

  const handleDeleteSubcategory = (id: string) => {
    setSubcategories(subcategories.filter((sub) => sub.id !== id));
  };

  const handleAddSubcategory = (name: string) => {
    setSubcategories([
      ...subcategories,
      { id: `sub${Date.now()}`, name },
    ]);
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Sub-Categories</h1>
        <p className="text-gray-600 mt-1">
          Within each subcategory, you can define specific Service Types to make the service structure more detailed and organized. First, select a subcategory (for example, Plumbing). Then add the relevant Service Types under it (such as Leak Repair, Pipe Installation, or Drain Cleaning). This allows providers to choose precise services they offer and help users find exactly what they need.
        </p>
      </div>

      {/* Category Selector */}
      <div className="mb-6">
        <select
          value={selectedCategory.id}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-black"
        >
          {dummyCategoriesWithSubs.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Subcategories Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">{selectedCategory.name}</h2>

        {/* Horizontal Services Row */}
        <div className="mb-6 flex flex-wrap gap-3 pb-6 border-b border-gray-200">
          {servicesData.map((service, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="px-3 py-2 bg-gray-200 text-gray-900 text-sm font-medium rounded-md">
                {service}
              </span>
              <button className="px-2 py-1 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition text-xs font-medium">
                + Add
              </button>
            </div>
          ))}
        </div>

        {/* Subcategories List */}
        <div className="space-y-3">
          {subcategories.map((sub) => (
            <div key={sub.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-gray-900 font-medium">{sub.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white rounded-md transition text-gray-600 hover:text-gray-900">
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDeleteSubcategory(sub.id)}
                  className="p-2 hover:bg-white rounded-md transition text-gray-600 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

          {/* Add New Subcategory */}
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:text-gray-900 hover:border-gray-400 transition font-medium flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Sub-Category
          </button>
        </div>
      </div>

      {/* Add Sub-Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Add Sub-Category</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = (e.target as any).name.value;
                if (name.trim()) {
                  handleAddSubcategory(name);
                }
              }}
            >
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-900 mb-2">Sub-Category Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g., Leak Repair"
                  className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  autoFocus
                />
              </div>
              <div className="flex gap-3">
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
