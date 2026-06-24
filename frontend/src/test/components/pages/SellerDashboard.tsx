import { motion } from 'framer-motion';
import { 
  Store, 
  Car, 
  DollarSign, 
  Eye,
  Bell,
  Settings,
  User,
  LogOut,
  Home,
  TrendingUp,
  MessageSquare,
  Edit,
  Trash2,
  Plus,
  BarChart3,
  Package,
  Clock,
  CheckCircle
} from 'lucide-react';

interface SellerDashboardProps {
  onNavigate: (page: string) => void;
}

export default function SellerDashboard({ onNavigate }: SellerDashboardProps) {
  const stats = [
    { 
      icon: Car, 
      label: 'Active Listings', 
      value: '18', 
      change: '+3 this week',
      color: 'from-violet-500 to-purple-600'
    },
    { 
      icon: TrendingUp, 
      label: 'Live Auctions', 
      value: '7', 
      change: '5 ending soon',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      icon: DollarSign, 
      label: 'Total Bids', 
      value: '142', 
      change: '+28 today',
      color: 'from-green-500 to-emerald-600'
    },
    { 
      icon: MessageSquare, 
      label: 'Inquiries', 
      value: '23', 
      change: '12 pending',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const vehicles = [
    {
      id: '1',
      name: '2020 Toyota Land Cruiser',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop',
      price: '$65,000',
      bids: 18,
      status: 'Live Auction',
      endTime: '3h 45m',
      views: 245,
      statusColor: 'text-green-600 bg-green-50'
    },
    {
      id: '2',
      name: '2019 Nissan GT-R Nismo',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=300&fit=crop',
      price: '$85,500',
      bids: 34,
      status: 'Live Auction',
      endTime: '1d 2h',
      views: 412,
      statusColor: 'text-green-600 bg-green-50'
    },
    {
      id: '3',
      name: '2021 Honda Civic Type R',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop',
      price: '$42,000',
      bids: 12,
      status: 'Active',
      endTime: '5d 8h',
      views: 189,
      statusColor: 'text-blue-600 bg-blue-50'
    },
    {
      id: '4',
      name: '2018 Mazda RX-7 FD',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop',
      price: '$38,900',
      bids: 8,
      status: 'Pending',
      endTime: 'Not started',
      views: 67,
      statusColor: 'text-gray-600 bg-gray-50'
    }
  ];

  const recentActivity = [
    { action: 'New bid received', vehicle: '2020 Land Cruiser', amount: '$65,500', time: '5m ago', icon: DollarSign, color: 'text-green-600' },
    { action: 'Listing viewed', vehicle: '2019 GT-R Nismo', amount: '8 views', time: '12m ago', icon: Eye, color: 'text-blue-600' },
    { action: 'New inquiry', vehicle: '2021 Civic Type R', amount: 'Question', time: '1h ago', icon: MessageSquare, color: 'text-orange-600' },
    { action: 'Auction ending soon', vehicle: '2020 Land Cruiser', amount: '3h 45m', time: '2h ago', icon: Clock, color: 'text-red-600' }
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
              <span className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs">
                Seller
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
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">Auto Dealer</span>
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
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl text-gray-900 mb-2">Seller Dashboard</h2>
              <p className="text-gray-600">Manage your listings and track performance</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New Listing
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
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
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Vehicle Listings */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl text-gray-900">My Vehicle Listings</h3>
              </div>

              <div className="divide-y divide-gray-100">
                {vehicles.map((vehicle, index) => (
                  <motion.div
                    key={vehicle.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex gap-4">
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-32 h-24 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="text-gray-900 mb-1">{vehicle.name}</h4>
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-gray-600">
                                <span className="text-violet-600">{vehicle.price}</span>
                              </span>
                              <span className="text-gray-400">|</span>
                              <span className="text-gray-600">{vehicle.bids} bids</span>
                              <span className="text-gray-400">|</span>
                              <span className="text-gray-600 flex items-center gap-1">
                                <Eye className="w-4 h-4" />
                                {vehicle.views}
                              </span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs ${vehicle.statusColor}`}>
                            {vehicle.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>{vehicle.endTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-violet-50 rounded-lg transition-colors group">
                              <Edit className="w-4 h-4 text-gray-600 group-hover:text-violet-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-red-50 rounded-lg transition-colors group">
                              <Trash2 className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Performance Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg text-gray-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-violet-600" />
                  Sales Analytics
                </h3>
                <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 3 months</option>
                </select>
              </div>
              
              {/* Simple Bar Chart Visualization */}
              <div className="flex items-end justify-between h-48 gap-4">
                {[65, 45, 78, 52, 88, 42, 71].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                      className="w-full bg-gradient-to-t from-violet-500 to-purple-600 rounded-t-lg hover:from-violet-600 hover:to-purple-700 transition-all cursor-pointer"
                    />
                    <span className="text-xs text-gray-500">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-violet-600" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-600 truncate">{activity.vehicle}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-violet-600">{activity.amount}</span>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white"
            >
              <h3 className="text-lg mb-4">This Month</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-violet-100 mb-1">Total Revenue</p>
                  <p className="text-2xl">$156,780</p>
                </div>
                <div>
                  <p className="text-sm text-violet-100 mb-1">Vehicles Sold</p>
                  <p className="text-2xl">12</p>
                </div>
                <div>
                  <p className="text-sm text-violet-100 mb-1">Success Rate</p>
                  <p className="text-2xl">87%</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-xs text-violet-100">↑ 23% from last month</p>
              </div>
            </motion.div>

            {/* Pending Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4">Pending Actions</h3>
              <div className="space-y-3">
                {[
                  { task: 'Respond to 5 inquiries', urgent: true },
                  { task: 'Update 3 listings', urgent: false },
                  { task: 'Review auction results', urgent: false }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className={`w-4 h-4 ${item.urgent ? 'text-orange-600' : 'text-gray-400'}`} />
                    <span className="text-sm text-gray-900 flex-1">{item.task}</span>
                    {item.urgent && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                        Urgent
                      </span>
                    )}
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
