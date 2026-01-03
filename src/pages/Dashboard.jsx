import React from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { BarChart3, Users, Palette, TrendingUp, Calendar, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuthStore();

  const stats = [
    { icon: Palette, label: 'Total Artworks', value: '1,234', change: '+12%', color: 'from-purple-500 to-pink-500' },
    { icon: Users, label: 'Active Users', value: '45.2K', change: '+8%', color: 'from-blue-500 to-cyan-500' },
    { icon: DollarSign, label: 'Revenue', value: '$892K', change: '+23%', color: 'from-green-500 to-emerald-500' },
    { icon: TrendingUp, label: 'Growth', value: '34%', change: '+5%', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gallery-dark to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-playfair font-bold text-gradient mb-4">
            Welcome back, {user?.name || 'User'}
          </h1>
          <p className="text-xl text-gray-400">
            Role: <span className="text-primary-400 capitalize">{user?.role || 'Visitor'}</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-effect rounded-2xl p-6"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-green-400 text-sm">{stat.change} from last month</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h2 className="text-2xl font-playfair font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-gallery-accent rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-white font-medium">New artwork added</p>
                    <p className="text-gray-400 text-sm">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <h2 className="text-2xl font-playfair font-bold mb-6">Upcoming Events</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center space-x-3 mb-2">
                    <Calendar className="w-5 h-5 text-primary-400" />
                    <p className="text-white font-medium">Exhibition Opening</p>
                  </div>
                  <p className="text-gray-400 text-sm">March {15 + i}, 2024</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
