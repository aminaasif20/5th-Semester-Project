import React, { useState } from "react";
import { useActivity } from "../../context/ActivityContext";
import { useSeller } from "../../context/SellerContext";
import { useOrder } from "../../context/OrderContext";
import { motion } from "framer-motion";
import { RxCross2 } from "react-icons/rx";
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiAlertCircle, FiUsers, FiShoppingBag, FiDollarSign, FiTrendingUp } from "react-icons/fi";
import { FaLeaf, FaChartLine, FaStore, FaBoxOpen, FaShippingFast, FaMoneyCheckAlt } from "react-icons/fa";

function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [filterType, setFilterType] = useState("ALL");
  const [searchEmail, setSearchEmail] = useState("");
  const [activeTab, setActiveTab] = useState("activities");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const { activities, clearActivities } = useActivity();
  const { sellers } = useSeller();
  const { orders, updateOrderStatus } = useOrder();

  const ADMIN_PASSWORD = "admin123";

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError("");
      setAdminPassword("");
    } else {
      setPasswordError("Invalid password!");
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case "LOGIN":
        return "🔐";
      case "LOGOUT":
        return "🚪";
      case "SIGNUP":
        return "✨";
      default:
        return "📝";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "shipped":
        return "bg-blue-50 text-blue-800 border-blue-200";
      case "processing":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "pending":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-gray-50 text-gray-800 border-gray-200";
    }
  };

  const filteredActivities = activities.filter((activity) => {
    const typeMatch = filterType === "ALL" || activity.type === filterType;
    const emailMatch = (activity.email?.toLowerCase() || "").includes(searchEmail.toLowerCase());
    return typeMatch && emailMatch;
  });

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalProducts = sellers.reduce((sum, seller) => sum + (seller.products?.length || 0), 0);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50 flex items-center justify-center p-4 pt-20">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="relative w-full max-w-md"
        >
          {/* Decorative background elements */}
          <div className="absolute -inset-4 bg-gradient-to-r from-amber-600/10 to-amber-800/10 rounded-3xl blur-2xl transform -rotate-3" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -translate-y-16 translate-x-16 blur-xl" />
          
          {/* Login Card */}
          <div className="relative bg-gradient-to-br from-white to-amber-50 rounded-2xl shadow-2xl p-8 border border-amber-200">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl mb-4 shadow-lg">
                <span className="text-3xl text-white">🛡️</span>
              </div>
              <h1 className="text-3xl font-bold text-amber-900 mb-2 libertinus-mono-regular">
                NatureNest Admin
              </h1>
              <p className="text-amber-700/80 text-sm">
                Secure Access to System Dashboard
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleAdminLogin} className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-amber-900">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-amber-600 rounded-full" />
                    Admin Password
                  </div>
                </label>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-amber-800/5 rounded-xl transform rotate-1" />
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => {
                      setAdminPassword(e.target.value);
                      setPasswordError("");
                    }}
                    placeholder="Enter secure password"
                    className="relative w-full px-4 py-3 bg-white/50 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-600 text-amber-900 placeholder-amber-400 transition-all duration-300"
                  />
                </div>
              </div>

              {passwordError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-rose-50 to-rose-100 border-l-4 border-rose-500 p-4 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-500/20 rounded-lg">
                      <FiAlertCircle className="text-rose-600" />
                    </div>
                    <p className="text-rose-700 text-sm font-medium">{passwordError}</p>
                  </div>
                </motion.div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-900 rounded-xl transform group-hover:scale-105 transition-transform duration-300" />
                <div className="relative bg-gradient-to-r from-amber-600 to-amber-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg border border-amber-700 flex items-center justify-center gap-3">
                  <span>🔓</span>
                  Access Dashboard
                </div>
              </motion.button>
            </form>

            {/* Footer note */}
            <div className="mt-6 pt-6 border-t border-amber-200">
              <p className="text-center text-xs text-amber-600/70">
                Restricted access. For authorized personnel only.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-amber-50 via-amber-100 to-amber-50'} p-4 md:p-6 pt-20`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative mb-6"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-800/10 to-amber-900/10 rounded-3xl blur-xl" />
          
          <div className="relative bg-gradient-to-r from-amber-800 to-amber-900 rounded-2xl shadow-2xl p-6 md:p-8 border border-amber-700/50 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="hidden md:flex w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl items-center justify-center shadow-lg">
                  <FaLeaf className="text-amber-100 text-2xl" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white libertinus-mono-regular">
                    🌿 NatureNest Admin Panel
                  </h1>
                  <p className="text-amber-200 mt-2">Complete system management and monitoring</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 bg-amber-700/30 hover:bg-amber-700/50 text-amber-100 rounded-xl border border-amber-600/30 transition-all duration-300"
                >
                  {isDarkMode ? '☀️' : '🌙'}
                </button>
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-2 rounded-xl transition-all duration-300 backdrop-blur-md flex items-center gap-2"
                >
                  <span>🚪</span>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {[
            { 
              label: "Total Users", 
              value: activities.filter(a => a.type === "SIGNUP").length, 
              icon: <FiUsers className="text-2xl" />,
              color: "from-amber-600 to-amber-800",
              bg: "bg-amber-50"
            },
            { 
              label: "Total Sellers", 
              value: sellers.length, 
              icon: <FaStore className="text-2xl" />,
              color: "from-amber-700 to-amber-900",
              bg: "bg-amber-50"
            },
            { 
              label: "Total Products", 
              value: totalProducts, 
              icon: <FaBoxOpen className="text-2xl" />,
              color: "from-amber-800 to-amber-950",
              bg: "bg-amber-50"
            },
            { 
              label: "Total Revenue", 
              value: `$ ${totalRevenue.toLocaleString()}`, 
              icon: <FaMoneyCheckAlt className="text-2xl" />,
              color: "from-emerald-600 to-emerald-800",
              bg: "bg-emerald-50"
            }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`${stat.bg} rounded-2xl p-6 border border-amber-200 shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-amber-900 mb-2">{stat.label}</p>
                  <p className={`text-2xl md:text-3xl font-bold ${
                    index === 3 ? 'text-emerald-800' : 'text-amber-900'
                  }`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs Navigation */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-lg mb-6 overflow-hidden border border-amber-200"
        >
          <div className="flex flex-wrap">
            {[
              { id: "activities", label: "📋 User Activities", icon: "📊" },
              { id: "sellers", label: "🛒 Seller Management", icon: "🏪" },
              { id: "orders", label: "📦 Order Management", icon: "🚚" }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[200px] px-6 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-700 to-amber-800 text-white shadow-inner'
                    : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Activities Tab */}
        {activeTab === "activities" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Filters */}
            <div className="bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-lg p-6 border border-amber-200">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <h2 className="text-2xl font-bold text-amber-900 flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-xl">
                    <FaChartLine className="text-amber-700" />
                  </div>
                  User Activity Dashboard
                </h2>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-amber-800/5 rounded-xl transform rotate-1" />
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="relative w-full px-4 py-2 bg-white/50 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-600 text-amber-900"
                    >
                      <option value="ALL">All Activities</option>
                      <option value="LOGIN">Logins Only</option>
                      <option value="SIGNUP">Sign-ups Only</option>
                      <option value="LOGOUT">Logouts Only</option>
                    </select>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-amber-800/5 rounded-xl transform -rotate-1" />
                    <input
                      type="email"
                      value={searchEmail}
                      onChange={(e) => setSearchEmail(e.target.value)}
                      placeholder="Search by email..."
                      className="relative w-full px-4 py-2 bg-white/50 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-600 text-amber-900 placeholder-amber-400"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (window.confirm("Clear all activities? This cannot be undone!")) {
                        clearActivities();
                      }
                    }}
                    className="bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white px-6 py-2 rounded-xl transition-all duration-300 shadow-lg border border-rose-600"
                  >
                    Clear All
                  </motion.button>
                </div>
              </div>

              {/* Activity Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { type: "LOGIN", label: "Total Logins", count: activities.filter(a => a.type === "LOGIN").length, color: "from-amber-500 to-amber-700" },
                  { type: "SIGNUP", label: "New Sign-ups", count: activities.filter(a => a.type === "SIGNUP").length, color: "from-emerald-500 to-emerald-700" },
                  { type: "LOGOUT", label: "Total Logouts", count: activities.filter(a => a.type === "LOGOUT").length, color: "from-amber-700 to-amber-900" }
                ].map((stat, index) => (
                  <div key={index} className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
                    <p className="text-sm font-semibold text-amber-700 mb-2">{stat.label}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-3xl font-bold text-amber-900">{stat.count}</p>
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}>
                        {stat.type === "LOGIN" ? "🔐" : stat.type === "SIGNUP" ? "✨" : "🚪"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity List */}
            <div className="bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              {filteredActivities.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="inline-block p-6 bg-amber-50 rounded-2xl">
                    <p className="text-amber-700 text-lg">No activities found</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 p-6 max-h-[500px] overflow-y-auto scrollbar-thin">
                  {filteredActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white p-6 rounded-xl border border-amber-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl ${
                            activity.type === "LOGIN" ? 'bg-amber-100 text-amber-700' :
                            activity.type === "SIGNUP" ? 'bg-emerald-100 text-emerald-700' :
                            'bg-amber-200 text-amber-800'
                          }`}>
                            {getActivityIcon(activity.type)}
                          </div>
                          <div>
                            <h3 className="font-bold text-amber-900 text-lg">{activity.name}</h3>
                            <p className="text-amber-600">{activity.email}</p>
                          </div>
                        </div>
                        <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold border border-amber-200">
                          {activity.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-amber-600">Action</p>
                          <p className="text-sm text-amber-900 font-medium">{activity.action}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-amber-600">Type</p>
                          <p className="text-sm text-amber-900 font-medium">{activity.type}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-amber-600">Date</p>
                          <p className="text-sm text-amber-900">{activity.date}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-amber-600">Time</p>
                          <p className="text-sm text-amber-900">{activity.time}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Sellers Tab */}
        {activeTab === "sellers" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Sellers Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Active Sellers", value: sellers.filter(s => s.products?.length > 0).length, icon: "🏪", color: "from-amber-600 to-amber-800" },
                { label: "Inactive Sellers", value: sellers.filter(s => !s.products?.length).length, icon: "⏸️", color: "from-amber-700 to-amber-900" },
                { label: "Top Products", value: Math.max(...sellers.map(s => s.products?.length || 0)), icon: "📦", color: "from-amber-800 to-amber-950" },
                { label: "Avg Products/Seller", value: sellers.length ? Math.round(totalProducts / sellers.length) : 0, icon: "📊", color: "from-emerald-600 to-emerald-800" }
              ].map((stat, index) => (
                <div key={index} className="bg-gradient-to-r from-white to-amber-50 rounded-2xl p-6 border border-amber-200 shadow-lg">
                  <p className="text-sm font-semibold text-amber-700 mb-2">{stat.label}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-3xl font-bold text-amber-900">{stat.value}</p>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                      <span className="text-xl">{stat.icon}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sellers List */}
            <div className="bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              {sellers.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="inline-block p-6 bg-amber-50 rounded-2xl">
                    <p className="text-amber-700 text-lg">No sellers registered yet</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 p-6 max-h-[600px] overflow-y-auto scrollbar-thin">
                  {sellers.map((seller, index) => (
                    <motion.div
                      key={seller.id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white p-6 rounded-2xl border border-amber-200 hover:border-amber-300 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-3">
                            <div className="p-3 bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl text-white">
                              <FaStore className="text-xl" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold text-amber-900">{seller.shopName}</h3>
                              <p className="text-amber-600">{seller.email}</p>
                              <div className="flex items-center gap-3 mt-2 text-sm text-amber-700">
                                <span>📞 {seller.phone}</span>
                                <span>•</span>
                                <span>📅 Joined: {seller.createdAt}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-4xl font-bold text-amber-800">
                            {seller.products?.length || 0}
                          </div>
                          <p className="text-sm text-amber-600">Products</p>
                        </div>
                      </div>

                      {/* Products Section */}
                      {seller.products && seller.products.length > 0 ? (
                        <div className="mt-4 bg-amber-50 rounded-xl p-4 border border-amber-100">
                          <h4 className="font-semibold text-amber-900 mb-4 flex items-center gap-2">
                            <FaBoxOpen className="text-amber-700" />
                            Products ({seller.products.length})
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {seller.products.slice(0, 4).map((product) => (
                              <div
                                key={product.id}
                                className="bg-white p-4 rounded-xl border border-amber-200 hover:border-amber-300 transition-all duration-300"
                              >
                                <p className="font-semibold text-amber-900 mb-2">{product.name}</p>
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-amber-700">💰 Price:</span>
                                    <span className="font-semibold text-amber-900">$ {product.price}</span>
                                  </div>
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-amber-700">📦 Stock:</span>
                                    <span className={`font-semibold ${
                                      product.stock > 10 ? 'text-emerald-600' : 'text-rose-600'
                                    }`}>
                                      {product.stock} units
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between text-sm">
                                    <span className="text-amber-700">🏷️ Category:</span>
                                    <span className="text-amber-900">{product.category}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          {seller.products.length > 4 && (
                            <div className="mt-4 text-center">
                              <p className="text-sm text-amber-600">
                                + {seller.products.length - 4} more products
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200 text-center">
                          <p className="text-amber-700">No products added yet</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Orders Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: "Total Orders", value: orders.length, icon: "📦", color: "from-amber-600 to-amber-800" },
                { label: "Pending", value: orders.filter(o => o.status === "pending").length, icon: "⏳", color: "from-rose-500 to-rose-700" },
                { label: "Processing", value: orders.filter(o => o.status === "processing").length, icon: "⚙️", color: "from-amber-500 to-amber-700" },
                { label: "Shipped", value: orders.filter(o => o.status === "shipped").length, icon: "🚚", color: "from-blue-500 to-blue-700" },
                { label: "Delivered", value: orders.filter(o => o.status === "delivered").length, icon: "✅", color: "from-emerald-500 to-emerald-700" }
              ].map((stat, index) => (
                <div key={index} className="bg-gradient-to-r from-white to-amber-50 rounded-2xl p-4 border border-amber-200 shadow-lg">
                  <p className="text-xs font-semibold text-amber-700 mb-2">{stat.label}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl md:text-3xl font-bold text-amber-900">{stat.value}</p>
                    <div className={`p-2 md:p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                      <span className="text-lg">{stat.icon}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Orders Table */}
            <div className="bg-gradient-to-r from-white to-amber-50 rounded-2xl shadow-lg overflow-hidden border border-amber-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-amber-100 to-amber-50 border-b border-amber-200">
                    <tr>
                      {["Order Info", "Customer", "Items", "Total", "Status", "Actions"].map((header, index) => (
                        <th key={index} className="p-4 text-left font-bold text-amber-900">
                          <div className="flex items-center gap-2">
                            {header === "Status" && "📊"}
                            {header === "Actions" && "⚙️"}
                            {header}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-12 text-center">
                          <div className="inline-block p-6 bg-amber-50 rounded-2xl">
                            <p className="text-amber-700 text-lg">No orders placed yet</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      orders.map((order, index) => (
                        <motion.tr
                          key={order.id}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-amber-200 hover:bg-amber-50/50 transition-all duration-300 group"
                        >
                          <td className="p-4">
                            <div className="space-y-1">
                              <p className="font-bold text-amber-900">{order.orderNumber}</p>
                              <p className="text-xs text-amber-600">{order.createdAt}</p>
                              <p className="text-xs text-amber-500">{order.paymentMethod}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="space-y-1">
                              <p className="font-semibold text-amber-900">{order.customerName}</p>
                              <p className="text-sm text-amber-600">{order.email}</p>
                              <p className="text-xs text-amber-500">{order.phone}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="space-y-1">
                              <p className="text-sm font-semibold text-amber-900">
                                {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                              </p>
                              <p className="text-xs text-amber-600">
                                {order.items.map(item => item.name).join(', ')}
                              </p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="space-y-1">
                              <p className="text-xl font-bold text-amber-900">$ {order.total.toLocaleString()}</p>
                              <p className="text-xs text-emerald-600 font-medium">Paid via {order.paymentMethod}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="relative">
                              <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-amber-800/5 rounded-xl transform rotate-1" />
                              <select
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="relative w-full px-3 py-2 bg-white/50 border-2 border-amber-200 rounded-xl focus:outline-none focus:border-amber-600 text-amber-900 text-sm"
                              >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;