import React from "react";
import { useOrder } from "../../context/OrderContext";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiPackage, FiCalendar, FiClock, FiCheckCircle, FiChevronRight, FiCreditCard } from "react-icons/fi";

const MyOrders = () => {
  const { getUserOrders } = useOrder();
  const { user } = useAuth();
  const orders = user ? getUserOrders(user.email) : [];

  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "text-amber-600 bg-amber-50 border-amber-200";
      case "processing": return "text-blue-600 bg-blue-50 border-blue-200";
      case "shipped": return "text-purple-600 bg-purple-50 border-purple-200";
      case "delivered": return "text-green-600 bg-green-50 border-green-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-20 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 libertinus-mono-regular">My Orders</h1>
            <p className="text-gray-600">Track and manage your recent purchases</p>
          </div>
          <Link
            to="/shop"
            className="bg-amber-800 text-white px-6 py-2 rounded-lg hover:bg-amber-900 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center"
          >
            <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiPackage className="text-3xl text-amber-800" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders found</h2>
            <p className="text-gray-600 mb-8">You haven't placed any orders yet.</p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-amber-800 font-bold hover:text-amber-900 underline"
            >
              Start shopping now <FiChevronRight />
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4 bg-gray-50/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center shadow-sm">
                      <FiPackage className="text-amber-800 text-xl" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-amber-900 uppercase tracking-wider">Order #{order.orderNumber.split('-')[1]}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><FiCalendar /> {order.createdAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(order.status)} uppercase tracking-wide`}>
                      {order.status}
                    </span>
                    <Link
                      to={`/order-confirmation/${order.id}`}
                      className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-amber-800 border border-transparent hover:border-gray-200"
                    >
                      <FiChevronRight className="text-xl" />
                    </Link>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2">
                    {order.items.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="relative flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                        />
                        <span className="absolute -top-2 -right-2 bg-amber-800 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                          {item.quantity}
                        </span>
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-bold text-gray-500 border border-gray-200">
                        +{order.items.length - 4}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-6">
                      <div className="text-sm">
                        <p className="text-gray-500">Total Amount</p>
                        <p className="text-lg font-bold text-gray-900">$ {order.total.toLocaleString()}</p>
                      </div>
                      <div className="text-sm">
                        <p className="text-gray-500">Payment</p>
                        <p className="text-gray-900 font-medium flex items-center gap-1">
                          <FiCreditCard className="text-amber-700" />
                          {order.paymentMethod === "cod" ? "Cash on Delivery" : "Paid via Card"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="text-sm font-bold text-amber-800 hover:text-amber-900 underline">
                        Download Invoice
                      </button>
                      <Link
                        to={`/order-confirmation/${order.id}`}
                        className="bg-white border-2 border-gray-200 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;