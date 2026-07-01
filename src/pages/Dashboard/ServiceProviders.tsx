import { useState } from 'react';
import { Search, Eye, CheckCircle, XCircle } from 'lucide-react';

interface ServiceProvider {
  id: string;
  name: string;
  email: string;
  category: string;
  location: string;
  status: 'Pending' | 'Verified' | 'Trial Expired';
  trial: string;
  impression: number;
  views: number;
  engagement: number;
  subscription: 'Active' | 'Inactive';
  rating: number;
}

const dummyProviders: ServiceProvider[] = Array.from({ length: 50 }, (_, i) => ({
  id: `sp${i + 1}`,
  name: 'Blissful Spa',
  email: `example${i + 1}@gmail.com`,
  category: 'Beauty & Wellness',
  location: 'London, Uk',
  status: i % 3 === 0 ? 'Pending' : i % 3 === 1 ? 'Verified' : 'Trial Expired',
  trial: '–',
  impression: Math.floor(Math.random() * 1000),
  views: Math.floor(Math.random() * 500),
  engagement: Math.floor(Math.random() * 300),
  subscription: i % 2 === 0 ? 'Active' : 'Inactive',
  rating: 4 + Math.random(),
}));

const MetricCard = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`} />
    </div>
  </div>
);

export default function ServiceProviders() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredProviders = dummyProviders.filter((provider) => {
    const matchesSearch =
      provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      provider.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || provider.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredProviders.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedProviders = filteredProviders.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Service Providers</h1>
        <p className="text-gray-600 mt-1">Manage all service providers, monitor their status, and confirm account visibility.</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard label="Total Service Providers" value="412" color="bg-orange-100" />
        <MetricCard label="Verified" value="200" color="bg-green-100" />
        <MetricCard label="On Free Trial" value="112" color="bg-blue-100" />
        <MetricCard label="Trial Expired" value="100" color="bg-red-100" />
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          {/* Filter Dropdown */}
          <select
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
            <option value="Trial Expired">Trial Expired</option>
          </select>

          {/* Search Box */}
          <div className="flex-1 flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search providers..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-gray-100 border-none outline-none flex-1 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-gray-600 font-semibold">
                <th className="px-6 py-4">Provider</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Location</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Trial</th>
                <th className="px-4 py-4">Impression</th>
                <th className="px-4 py-4">Views</th>
                <th className="px-4 py-4">Engagement</th>
                <th className="px-4 py-4">Subscription</th>
                <th className="px-4 py-4">Ratings</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProviders.map((provider) => (
                <tr key={provider.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{provider.name}</div>
                      <div className="text-xs text-gray-500">{provider.email}</div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-700 text-xs">{provider.category}</td>
                  <td className="px-4 py-4 text-gray-700 text-xs">{provider.location}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        provider.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : provider.status === 'Verified'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {provider.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-gray-700 text-xs">–</td>
                  <td className="px-4 py-4 text-gray-900 font-medium text-xs">{provider.impression}</td>
                  <td className="px-4 py-4 text-gray-900 font-medium text-xs">{provider.views}</td>
                  <td className="px-4 py-4 text-gray-900 font-medium text-xs">{provider.engagement}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        provider.subscription === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {provider.subscription}
                    </span>
                  </td>
                  <td className="px-4 py-4 flex items-center gap-1">
                    <CheckCircle size={14} className="text-green-600" />
                    <XCircle size={14} className="text-red-600" />
                  </td>
                  <td className="px-6 py-4">
                    <button className="px-3 py-1 bg-black text-white rounded-md text-xs font-medium hover:bg-gray-800 transition flex items-center gap-1">
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredProviders.length)} of{' '}
            {filteredProviders.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-medium"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  currentPage === page
                    ? 'bg-black text-white'
                    : 'border border-gray-300 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            {totalPages > 5 && <span className="px-2">...</span>}
            {totalPages > 5 && (
              <button
                onClick={() => setCurrentPage(totalPages)}
                className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100 text-xs font-medium"
              >
                {totalPages}
              </button>
            )}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
