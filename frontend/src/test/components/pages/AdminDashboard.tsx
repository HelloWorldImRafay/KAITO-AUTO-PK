import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Car, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Bell,
  Settings,
  User,
  LogOut,
  Home,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Ban,
  Search,
  Filter,
  Download,
  BarChart3
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const stats = [
    { 
      icon: Users, 
      label: 'Total Users', 
      value: '2,847', 
      change: '+12.5%',
      trend: 'up',
      color: 'from-violet-500 to-purple-600'
    },
    { 
      icon: Car, 
      label: 'Listed Vehicles', 
      value: '1,523', 
      change: '+8.2%',
      trend: 'up',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      icon: DollarSign, 
      label: 'Total Revenue', 
      value: '$1.2M', 
      change: '+15.3%',
      trend: 'up',
      color: 'from-green-500 to-emerald-600'
    },
    { 
      icon: Activity, 
      label: 'Active Auctions', 
      value: '342', 
      change: '-2.1%',
      trend: 'down',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const recentUsers = [
    { id: 1, name: 'John Anderson', email: 'john@example.com', role: 'Buyer', status: 'Active', joined: '2h ago', avatar: 'JA' },
    { id: 2, name: 'Sarah Chen', email: 'sarah@example.com', role: 'Seller', status: 'Pending', joined: '5h ago', avatar: 'SC' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Buyer', status: 'Active', joined: '1d ago', avatar: 'MJ' },
    { id: 4, name: 'Emma Wilson', email: 'emma@example.com', role: 'Dealer', status: 'Active', joined: '2d ago', avatar: 'EW' }
  ];

  const systemAlerts = [
    { type: 'warning', message: 'High server load detected', time: '5m ago', severity: 'medium' },
    { type: 'error', message: 'Failed payment processing for order #2847', time: '12m ago', severity: 'high' },
    { type: 'info', message: 'Scheduled maintenance in 2 hours', time: '1h ago', severity: 'low' },
    { type: 'success', message: 'Backup completed successfully', time: '3h ago', severity: 'low' }
  ];

  const pendingActions = [
    { action: 'KYC Verifications', count: 23, icon: Users, color: 'text-orange-600 bg-orange-50' },
    { action: 'Vehicle Approvals', count: 15, icon: Car, color: 'text-blue-600 bg-blue-50' },
    { action: 'Dispute Cases', count: 7, icon: AlertTriangle, color: 'text-red-600 bg-red-50' },
    { action: 'Support Tickets', count: 42, icon: Activity, color: 'text-violet-600 bg-violet-50' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-violet-50/20 to-blue-50/20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur-sm bg-white/90">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('home')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Home className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-xl">
                KAITO<span className="text-violet-600">AUTO</span> PK
              </h1>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Admin
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-px h-6 bg-gray-200"></div>
              <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-colors">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">Admin User</span>
              </button>
              <button 
                onClick={() => onNavigate('home')}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
              >
                <LogOut className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl text-gray-900 mb-2">Admin Control Panel</h2>
          <p className="text-gray-600">Monitor platform activity and manage system operations</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <TrendIcon className={`w-4 h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl text-gray-900 mb-1">{stat.value}</p>
                <p className={`text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>{stat.change} vs last month</p>
              </motion.div>
            );
          })}
        </div>

        {/* Pending Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {pendingActions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.action}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl">{item.count}</span>
                </div>
                <p className="text-sm text-gray-700">{item.action}</p>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Users Table */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl text-gray-900">Recent Users</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Search className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Filter className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left p-4 text-sm text-gray-600">User</th>
                      <th className="text-left p-4 text-sm text-gray-600">Role</th>
                      <th className="text-left p-4 text-sm text-gray-600">Status</th>
                      <th className="text-left p-4 text-sm text-gray-600">Joined</th>
                      <th className="text-right p-4 text-sm text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user, index) => (
                      <motion.tr
                        key={user.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.05 }}
                        className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-sm">
                              {user.avatar}
                            </div>
                            <div>
                              <p className="text-sm text-gray-900">{user.name}</p>
                              <p className="text-xs text-gray-500">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-1 bg-violet-50 text-violet-700 rounded text-xs">
                            {user.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs ${
                            user.status === 'Active' 
                              ? 'bg-green-50 text-green-700' 
                              : 'bg-orange-50 text-orange-700'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-gray-600">{user.joined}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-1">
                            <button className="p-2 hover:bg-violet-50 rounded-lg transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-violet-50 rounded-lg transition-colors">
                              <Edit className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                              <Ban className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Analytics Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg text-gray-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-violet-600" />
                  Platform Activity
                </h3>
                <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                </select>
              </div>
              
              {/* Simple Area Chart Visualization */}
              <div className="h-48 flex items-end justify-between gap-2">
                {[45, 52, 48, 65, 58, 72, 68, 75, 82, 78, 88, 85, 92, 89].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 1 + i * 0.05, duration: 0.4 }}
                    className="flex-1 bg-gradient-to-t from-violet-500 to-purple-600 rounded-t hover:from-violet-600 hover:to-purple-700 transition-all cursor-pointer min-w-[8px]"
                  />
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                <span>Week 1</span>
                <span>Week 2</span>
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* System Alerts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                System Alerts
              </h3>
              <div className="space-y-3">
                {systemAlerts.map((alert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.05 }}
                    className={`p-3 rounded-lg border ${
                      alert.severity === 'high' 
                        ? 'bg-red-50 border-red-200' 
                        : alert.severity === 'medium'
                        ? 'bg-orange-50 border-orange-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <p className="text-sm text-gray-900 mb-1">{alert.message}</p>
                    <p className="text-xs text-gray-600">{alert.time}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <h3 className="text-lg mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all text-left px-4">
                  Approve KYC Requests
                </button>
                <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all text-left px-4">
                  Review Vehicles
                </button>
                <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all text-left px-4">
                  Manage Disputes
                </button>
                <button className="w-full py-3 bg-white/20 hover:bg-white/30 rounded-xl backdrop-blur-sm transition-all text-left px-4">
                  System Settings
                </button>
              </div>
            </motion.div>

            {/* System Health */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4">System Health</h3>
              <div className="space-y-4">
                {[
                  { label: 'Server Status', value: '99.9%', status: 'good' },
                  { label: 'Database', value: '98.2%', status: 'good' },
                  { label: 'API Response', value: '245ms', status: 'good' },
                  { label: 'Storage', value: '67%', status: 'medium' }
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">{item.label}</span>
                      <span className="text-sm text-gray-900">{item.value}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: item.status === 'good' ? '100%' : '67%' }}
                        transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                        className={`h-full ${
                          item.status === 'good' 
                            ? 'bg-green-500' 
                            : 'bg-orange-500'
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
