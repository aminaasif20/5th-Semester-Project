import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";
import Login from "../login/Login";

const Cart = () => {
  const { cart, removeFromCart, updateQty } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="container mx-auto mt-24 px-4 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500 mb-6">Your cart is empty</p>
          <Link
            to="/shop"
            className="bg-amber-800 text-white px-8 py-3 rounded hover:bg-amber-900 transition"
          >
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100 border-b">
                    <th className="p-4">Product</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Subtotal</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="p-4 flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <span className="font-semibold">{item.name}</span>
                      </td>
                      <td className="p-4">${item.price.toFixed(2)}</td>
                      <td className="p-4">
                        <div className="flex items-center border w-24">
                          <button
                            onClick={() =>
                              updateQty(item.id, Math.max(1, item.qty - 1))
                            }
                            className="px-2 py-1 hover:bg-gray-200"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="px-2 py-1 hover:bg-gray-200"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="p-4 font-semibold">
                        ${(item.price * item.qty).toFixed(2)}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FaTrashAlt />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="border rounded-lg p-6 bg-gray-50">
              <h3 className="text-xl font-bold mb-4 border-b pb-2">
                Order Summary
              </h3>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-xl font-bold border-t pt-4 mb-6">
                <span>Total</span>
                <span>$ {total.toLocaleString()}</span>
              </div>
              {!user && (
                <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded mb-4 text-center">
                  Please login to proceed with checkout
                </p>
              )}
              <button
                onClick={handleCheckout}
                className="w-full bg-amber-800 hover:bg-amber-900 text-white py-3 rounded font-bold transition"
              >
                {user ? "Proceed to Checkout" : "Login to Checkout"}
              </button>
            </div>
          </div>
        </div>
      )}
      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
};

export default Cart;
