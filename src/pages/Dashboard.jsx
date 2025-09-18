import React from "react";
import { TriangleAlert, MapPin, BarChart2, Shield } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-orange-500 to-red-500 text-transparent bg-clip-text">
          Dashboard
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Monitor forest fire risks, view real-time alerts, and access important
          resources to protect our forests.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Active Alerts",
            value: "12",
            icon: TriangleAlert,
            color: "red",
            trend: "↓ 2% from last week",
            trendColor: "green",
          },
          {
            label: "Monitored Areas",
            value: "8",
            icon: MapPin,
            color: "blue",
            trend: "↑ 3 new this month",
            trendColor: "green",
          },
          {
            label: "Risk Level",
            value: "Medium",
            icon: Shield,
            color: "yellow",
            trend: "↑ Increased from Low",
            trendColor: "yellow",
          },
          {
            label: "Prevention Score",
            value: "84%",
            icon: BarChart2,
            color: "green",
            trend: "↑ 5% from last month",
            trendColor: "green",
          },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.03 }}
            className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50 shadow-lg shadow-black/20 backdrop-blur-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
              </div>
              <div
                className={`p-3 rounded-xl bg-${stat.color}-500/10 text-${stat.color}-500`}
              >
                <stat.icon size={24} />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700/50">
              <p className={`text-sm text-${stat.trendColor}-400`}>
                {stat.trend}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fire Risk Map */}
      <div className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700/50 shadow-lg shadow-black/20 backdrop-blur-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Fire Risk Map</h2>
          <select className="bg-gray-900/60 border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
            <option>Last 24 hours</option>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
          </select>
        </div>
        <div className="h-96 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin
                size={56}
                className="mx-auto mb-4 text-orange-500 animate-bounce"
              />
              <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
              <p className="text-gray-400 mb-4">
                Real-time fire risk visualization will appear here
              </p>
              <button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-md hover:shadow-orange-500/30">
                View Full Screen
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700/50 shadow-lg shadow-black/20 backdrop-blur-md">
        <h2 className="text-2xl font-semibold mb-6">Recent Alerts</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((alert) => (
            <motion.div
              key={alert}
              whileHover={{ scale: 1.01 }}
              className="flex items-start p-5 bg-gray-900/40 rounded-xl border border-gray-700/50 hover:border-red-500/30 hover:bg-gray-800/60 transition-all"
            >
              <div className="p-2 rounded-lg bg-red-500/10 text-red-500 mr-4">
                <TriangleAlert size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium text-red-400">
                    High fire risk detected
                  </h4>
                  <span className="text-sm text-gray-400">2 hours ago</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">
                  Northern region shows increased temperature and dryness
                  levels.
                </p>
                <div className="flex items-center mt-2 text-sm">
                  <span className="text-red-400 font-medium">High Risk</span>
                  <span className="mx-2 text-gray-600">•</span>
                  <span className="text-gray-400">
                    Location: Northern Forest
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="text-orange-500 hover:text-orange-400 text-sm font-medium">
            View All Alerts →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
