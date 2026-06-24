import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Package, 
  Bell, 
  TrendingUp,
  Calendar,
  DollarSign,
  Car,
  Clock,
  AlertCircle,
  Search,
  Filter,
  MoreVertical,
  Eye,
  MessageSquare,
  LogOut,
  User,
  Settings,
  Home
} from 'lucide-react';

interface BuyerDashboardProps {
  onNavigate: (page: string) => void;
}

export default function BuyerDashboard({ onNavigate }: BuyerDashboardProps) {
  const stats = [
    { 
      icon: ShoppingCart, 
      label: 'Active Bids', 
      value: '5', 
      change: '+2 this week',
      color: 'from-violet-500 to-purple-600'
    },
    { 
      icon: Package, 
      label: 'Reservations', 
      value: '3', 
      change: '2 in transit',
      color: 'from-blue-500 to-indigo-600'
    },
    { 
      icon: Bell, 
      label: 'Notifications', 
      value: '12', 
      change: '4 unread',
      color: 'from-orange-500 to-red-600'
    },
    { 
      icon: TrendingUp, 
      label: 'Total Spent', 
      value: '$45,230', 
      change: '+$8.5K this month',
      color: 'from-green-500 to-emerald-600'
    }
  ];

  const activeBids = [
    {
      id: '1',
      vehicle: '2019 Toyota Supra GR',
      image: 'https://images.unsplash.com/photo-1552519507-704b5b1d3ff9?w=400&h=300&fit=crop',
      currentBid: '$42,500',
      yourBid: '$43,000',
      status: 'Winning',
      endTime: '2h 34m',
      statusColor: 'text-green-600 bg-green-50'
    },
    {
      id: '2',
      vehicle: '2020 Nissan GT-R R35',
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=300&fit=crop',
      currentBid: '$78,200',
      yourBid: '$75,000',
      status: 'Outbid',
      endTime: '5h 12m',
      statusColor: 'text-orange-600 bg-orange-50'
    },
    {
      id: '3',
      vehicle: '2018 Honda Civic Type R',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop',
      currentBid: '$32,100',
      yourBid: '$32,100',
      status: 'Leading',
      endTime: '1d 8h',
      statusColor: 'text-green-600 bg-green-50'
    }
  ];

  const reservations = [
    {
      id: '1',
      vehicle: '2021 Mazda RX-7 FD',
      status: 'In Transit',
      eta: 'Jan 28, 2025',
      amount: '$38,900',
      tracking: 'JPTS-2847',
      statusColor: 'text-blue-600 bg-blue-50'
    },
    {
      id: '2',
      vehicle: '2020 Subaru WRX STI',
      status: 'At Port',
      eta: 'Jan 25, 2025',
      amount: '$35,600',
      tracking: 'JPTS-2821',
      statusColor: 'text-orange-600 bg-orange-50'
    }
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
                <span className="text-sm text-gray-700">John Doe</span>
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
          <h2 className="text-3xl text-gray-900 mb-2">Welcome back, John!</h2>
          <p className="text-gray-600">Here's what's happening with your bids and reservations today.</p>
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
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Bids Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl text-gray-900">Active Bids</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Search className="w-4 h-4 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Filter className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {activeBids.map((bid, index) => (
                  <motion.div
                    key={bid.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex gap-4">
                      <img
                        src={bid.image}
                        alt={bid.vehicle}
                        className="w-24 h-20 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-gray-900 mb-1">{bid.vehicle}</h4>
                            <div className="flex items-center gap-3 text-sm">
                              <span className="text-gray-600">Current: <span className="text-gray-900">{bid.currentBid}</span></span>
                              <span className="text-gray-400">|</span>
                              <span className="text-gray-600">Your Bid: <span className="text-violet-600">{bid.yourBid}</span></span>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs ${bid.statusColor}`}>
                            {bid.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span>Ends in {bid.endTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="px-4 py-2 text-sm text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">
                              Place Bid
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <Eye className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 grid grid-cols-2 gap-4"
            >
              <button
                onClick={() => onNavigate('vehicle-discovery')}
                className="p-6 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl text-white shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 transition-all group"
              >
                <Car className="w-8 h-8 mb-3" />
                <h4 className="text-lg mb-1">Browse Vehicles</h4>
                <p className="text-sm text-violet-100">Discover new imports</p>
              </button>
              <button className="p-6 bg-white border-2 border-violet-200 rounded-2xl hover:border-violet-400 transition-all group">
                <MessageSquare className="w-8 h-8 mb-3 text-violet-600" />
                <h4 className="text-lg mb-1 text-gray-900">Messages</h4>
                <p className="text-sm text-gray-600">3 unread</p>
              </button>
            </motion.div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Reservations */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-violet-600" />
                My Reservations
              </h3>
              <div className="space-y-4">
                {reservations.map((res, index) => (
                  <motion.div
                    key={res.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm text-gray-900">{res.vehicle}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${res.statusColor}`}>
                        {res.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-xs text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>ETA: {res.eta}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-3 h-3" />
                        <span>{res.amount}</span>
                      </div>
                      <div className="text-violet-600">#{res.tracking}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recent Notifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            >
              <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-violet-600" />
                Notifications
              </h3>
              <div className="space-y-3">
                {[
                  { type: 'success', message: 'You won the bid for 2019 Toyota Supra!', time: '2h ago' },
                  { type: 'warning', message: 'Bid ending soon on GT-R R35', time: '4h ago' },
                  { type: 'info', message: 'New shipment arrived at port', time: '1d ago' }
                ].map((notif, index) => (
                  <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <AlertCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      notif.type === 'success' ? 'text-green-600' :
                      notif.type === 'warning' ? 'text-orange-600' :
                      'text-blue-600'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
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
