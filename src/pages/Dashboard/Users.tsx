import { useState } from 'react';
import { Users as UsersIcon, CheckCircle, XCircle, Search, MoreVertical, Star } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  location: string;
  joined: string;
  reviews: number;
  status: 'Active' | 'Suspended';
  avatar: string;
}

const dummyUsers: User[] = [
  {
    id: '1',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Active',
    avatar: 'OA',
  },
  {
    id: '2',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Suspended',
    avatar: 'OA',
  },
  {
    id: '3',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Active',
    avatar: 'OA',
  },
  {
    id: '4',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Suspended',
    avatar: 'OA',
  },
  {
    id: '5',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Active',
    avatar: 'OA',
  },
  {
    id: '6',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Active',
    avatar: 'OA',
  },
  {
    id: '7',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Suspended',
    avatar: 'OA',
  },
  {
    id: '8',
    name: 'Oluseyy Aayi',
    email: 'example123@gmail.com',
    location: 'London, Uk',
    joined: '19 Feb 2026',
    reviews: 8,
    status: 'Active',
    avatar: 'OA',
  },
];

const MetricCard = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div>
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredUsers = dummyUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Users</h1>
        <p className="text-gray-600 mt-1">Oversee user accounts, reviews, and platform activity.</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard icon={UsersIcon} label="Total Users" value="18,454" color="bg-purple-400" />
        <MetricCard icon={CheckCircle} label="Active Users" value="18,000" color="bg-green-400" />
        <MetricCard icon={XCircle} label="Suspended" value="454" color="bg-red-400" />
      </div>

      {/* Search and Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Search Bar */}
        <div className="mb-6 flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-gray-50 border-none outline-none flex-1 text-sm"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-left text-gray-600 font-semibold">
                <th className="pb-4 pl-4">User</th>
                <th className="pb-4">Email</th>
                <th className="pb-4">Location</th>
                <th className="pb-4">Joined</th>
                <th className="pb-4">Reviews</th>
                <th className="pb-4">Status</th>
                <th className="pb-4 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="py-4 pl-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-bold text-gray-700">
                        {user.avatar}
                      </div>
                      <span className="font-medium text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-700">{user.email}</td>
                  <td className="py-4 text-gray-700">{user.location}</td>
                  <td className="py-4 text-gray-700">{user.joined}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <span className="text-gray-900 font-medium">{user.reviews}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === 'Active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <button className="p-1 hover:bg-gray-200 rounded-md transition">
                      <MoreVertical size={18} className="text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredUsers.length)} of{' '}
            {filteredUsers.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-md transition ${
                  currentPage === page
                    ? 'bg-black text-white'
                    : 'border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            {totalPages > 5 && <span className="px-2">...</span>}
            {totalPages > 5 && (
              <button
                onClick={() => setCurrentPage(totalPages)}
                className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-100"
              >
                {totalPages}
              </button>
            )}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
