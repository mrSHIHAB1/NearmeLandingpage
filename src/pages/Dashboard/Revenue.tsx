import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Calendar, Clock } from 'lucide-react';

interface Payment {
  id: string;
  provider: string;
  amount: string;
  status: 'Success' | 'Failed';
  date: string;
  method: string;
}

const monthlyRevenueData = [
  { month: 'Feb', revenue: 8500 },
  { month: 'Mar', revenue: 8700 },
  { month: 'Apr', revenue: 8900 },
  { month: 'May', revenue: 9200 },
  { month: 'Jun', revenue: 9500 },
  { month: 'Jul', revenue: 9800 },
  { month: 'Aug', revenue: 10100 },
];

const dailyRegistrationsData = [
  { day: 'Mon', count: 100 },
  { day: 'Tue', count: 150 },
  { day: 'Wed', count: 80 },
  { day: 'Thu', count: 160 },
  { day: 'Fri', count: 190 },
  { day: 'Sat', count: 120 },
  { day: 'Sun', count: 150 },
];

const dummyPayments: Payment[] = [
  { id: 'PWY-8921', provider: 'AquaPro HVAC', amount: '£45', status: 'Success', date: 'Feb 18, 2025', method: 'Card***8921' },
  { id: 'PWY-8920', provider: 'Expert Auto', amount: '£45', status: 'Success', date: 'Feb 18, 2025', method: 'Card***2216' },
  { id: 'PWY-8919', provider: 'GreenGarden Hub', amount: '£45', status: 'Failed', date: 'Feb 18, 2025', method: 'Card***9876' },
  { id: 'PWY-8918', provider: 'Quick Plumber', amount: '£32', status: 'Success', date: 'Feb 17, 2025', method: 'Card***5432' },
  { id: 'PWY-8917', provider: 'Digital Solutions', amount: '£65', status: 'Success', date: 'Feb 17, 2025', method: 'Card***1098' },
  { id: 'PWY-8916', provider: 'Home Cleaning Co', amount: '£55', status: 'Failed', date: 'Feb 16, 2025', method: 'Card***7654' },
  { id: 'PWY-8915', provider: 'Fitness Trainer Pro', amount: '£45', status: 'Success', date: 'Feb 16, 2025', method: 'Card***3210' },
  { id: 'PWY-8914', provider: 'Pet Care Services', amount: '£28', status: 'Success', date: 'Feb 15, 2025', method: 'Card***8765' },
];

const MetricCard = ({ icon: Icon, label, value, change, changeType }: { icon: any; label: string; value: string; change: string; changeType: 'positive' | 'negative' }) => (
  <div className="bg-white rounded-lg p-6 shadow-md">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${changeType === 'positive' ? 'bg-green-100' : 'bg-red-100'}`}>
        <Icon size={24} className={changeType === 'positive' ? 'text-green-600' : 'text-red-600'} />
      </div>
    </div>
    <div className="mt-4">
      <span className={`text-xs font-semibold ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
        {changeType === 'positive' ? '↑' : '↓'} {change}
      </span>
    </div>
  </div>
);

export default function Revenue() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const totalPages = Math.ceil(dummyPayments.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedPayments = dummyPayments.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Revenue</h1>
        <p className="text-gray-600 mt-1">Track organization payments, revenue performance, and financial reports.</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricCard 
          icon={TrendingUp} 
          label="Lifetime Revenue" 
          value="£54,544" 
          change="+18.7%"
          changeType="positive"
        />
        <MetricCard 
          icon={Calendar} 
          label="This Month" 
          value="£4,544" 
          change="+18.7%"
          changeType="positive"
        />
        <MetricCard 
          icon={Clock} 
          label="Today" 
          value="£544" 
          change="-18.7%"
          changeType="negative"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Revenue */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Monthly Revenue</h2>
            <p className="text-sm text-gray-600 mt-1">Revenue analysis</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }} />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#000" 
                dot={false}
                strokeWidth={2}
                fill="#f0f0f0"
                fillOpacity={0.3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Daily Registrations */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Daily Registrations (Last 7 Days)</h2>
            <p className="text-sm text-gray-600 mt-1">New user signups</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dailyRegistrationsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#000" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment Log */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Log</h2>

        {/* Table */}
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr className="text-left text-gray-600 font-semibold">
                <th className="pb-4">ID</th>
                <th className="pb-4">Provider</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Method</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="py-4 text-gray-900 font-medium">{payment.id}</td>
                  <td className="py-4 text-gray-700">{payment.provider}</td>
                  <td className="py-4 text-gray-900 font-medium">{payment.amount}</td>
                  <td className="py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        payment.status === 'Success'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="py-4 text-gray-700">{payment.date}</td>
                  <td className="py-4 text-gray-700">{payment.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, dummyPayments.length)} of{' '}
            {dummyPayments.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-200 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1).map((page) => (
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
            {totalPages > 3 && <span className="px-2">...</span>}
            {totalPages > 3 && (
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
