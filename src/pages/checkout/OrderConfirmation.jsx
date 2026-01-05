import { useParams, useNavigate } from "react-router-dom";
import { useOrder } from "../../context/OrderContext";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrderById } = useOrder();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const foundOrder = getOrderById(parseInt(orderId));
    if (foundOrder) {
      setOrder(foundOrder);
    } else {
      navigate("/");
    }
  }, [orderId, navigate, getOrderById]);

  if (!order) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-none py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Message */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-lg shadow-lg p-8 text-center mb-8"
        >
          <div className="mb-4">
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4"
            >
              <svg
                className="w-12 h-12 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2 libertinus-mono-regular">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 text-lg mb-2">
            Thank you for your purchase
          </p>
          <p className="text-gray-500">
            Your order has been placed successfully. We'll send you an email
            confirmation shortly.
          </p>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Order Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="border-l-4 border-amber-800 pl-4">
              <p className="text-sm text-gray-600 mb-1">Order Number</p>
              <p className="text-2xl font-bold text-gray-900">
                {order.orderNumber}
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="text-sm text-gray-600 mb-1">Order Date</p>
              <p className="text-lg font-semibold text-gray-900">
                {order.createdAt}
              </p>
            </div>
            <div className="border-l-4 border-green-600 pl-4">
              <p className="text-sm text-gray-600 mb-1">Order Status</p>
              <p className="text-lg font-semibold text-green-600 uppercase">
                {order.status}
              </p>
            </div>
            <div className="border-l-4 border-purple-600 pl-4">
              <p className="text-sm text-gray-600 mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-amber-800">
                $ {order.total.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Shipping To
            </h3>
            <div className="space-y-2 text-gray-700">
              <p className="font-semibold">{order.customerName}</p>
              <p>{order.address.street}</p>
              <p>
                {order.address.city}, {order.address.postalCode}
              </p>
              <p>{order.address.country}</p>
              <p className="mt-4">📧 {order.email}</p>
              <p>📱 {order.phone}</p>
            </div>
          </div>

          {/* Payment Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Payment Method
              </h3>
              <p className="text-gray-700">
                {order.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : "Credit/Debit Card"}
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Expected Delivery
              </h3>
              <p className="text-gray-700">3-5 Business Days</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Items Ordered
            </h3>
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  )}
                  <div className="flex-1 ml-4">
                    <p className="font-semibold text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    $ {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Price Summary */}
          <div className="border-t-2 border-gray-200 pt-6">
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>$ {order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping Cost</span>
                <span>$ {order.shippingCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax</span>
                <span>$ {order.tax.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex justify-between text-2xl font-bold">
              <span className="text-gray-900">Total</span>
              <span className="text-amber-800">
                $ {order.total.toLocaleString()}
              </span>
            </div>
          </div>

          {order.notes && (
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-gray-600 mb-2">Order Notes</p>
              <p className="text-gray-700">{order.notes}</p>
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => navigate("/")}
            className="bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 px-8 rounded-lg transition"
          >
            Continue Shopping
          </button>
          <button
            onClick={() => navigate("/orders")}
            className="bg-white border-2 border-amber-800 text-amber-800 font-bold py-3 px-8 rounded-lg transition"
          >
            View My Orders
          </button>
          <button
            onClick={() => window.print()}
            className="bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-3 px-8 rounded-lg transition"
          >
            Print Order
          </button>
        </motion.div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
