import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, User, Clock, TrendingUp, type LucideIcon } from 'lucide-react';

const platformGrowthData = [
  { month: 'Aug', providers: 120, revenue: 150 },
  { month: 'Sep', providers: 150, revenue: 180 },
  { month: 'Oct', providers: 200, revenue: 240 },
  { month: 'Nov', providers: 280, revenue: 350 },
  { month: 'Dec', providers: 350, revenue: 420 },
  { month: 'Jan', providers: 420, revenue: 480 },
  { month: 'Feb', providers: 450, revenue: 520 },
];

const providerStatusData = [
  { name: 'Paid', value: 200 },
  { name: 'On Free Trial', value: 112 },
  { name: 'Trial Expired', value: 100 },
];

const COLORS = ['#10B981', '#3B82F6', '#EF4444'];

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  bgColor: string;
}

const MetricCard = ({ icon: Icon, label, value, bgColor }: MetricCardProps) => (
  <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${bgColor}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
    <div className="mt-4 flex items-center gap-1">
      <span className="text-green-500 text-xs font-semibold">↑ +18.7%</span>
      <span className="text-gray-500 text-xs">vs last month</span>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">View platform overview, performance metrics, and growth insights.</p>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard 
          icon={Users} 
          label="Total Service Providers" 
          value="412" 
          bgColor="bg-orange-400"
        />
        <MetricCard 
          icon={User} 
          label="Total Users" 
          value="18,454" 
          bgColor="bg-purple-400"
        />
        <MetricCard 
          icon={Clock} 
          label="On Free Trial" 
          value="112" 
          bgColor="bg-blue-400"
        />
        <MetricCard 
          icon={TrendingUp} 
          label="Total Revenue" 
          value="£54,544" 
          bgColor="bg-green-400"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Platform Growth Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Platform Growth</h2>
            <p className="text-sm text-gray-600 mt-1">Monthly providers vs revenue</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={platformGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#999" />
              <YAxis stroke="#999" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="providers" 
                stroke="#000" 
                dot={false}
                strokeWidth={2}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10B981" 
                dot={false}
                strokeWidth={2}
                fill="#10B981"
                fillOpacity={0.1}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Provider Status */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Provider Status</h2>
            <p className="text-sm text-gray-600 mt-1">Conversion breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={providerStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {providerStatusData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Paid
              </span>
              <span className="font-semibold text-gray-900">200</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                On Free Trial
              </span>
              <span className="font-semibold text-gray-900">112</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                Trial Expired
              </span>
              <span className="font-semibold text-gray-900">100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
