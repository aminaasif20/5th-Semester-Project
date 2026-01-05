import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useOrder } from "../../context/OrderContext";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { FiPackage, FiCreditCard, FiTruck, FiLock, FiCheck, FiMapPin, FiUser, FiMail, FiPhone, FiHome, FiMessageSquare } from "react-icons/fi";

function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const { createOrder } = useOrder();
  const [formData, setFormData] = useState({
    fullName: "",
    email: user?.email || "",
    phone: "",
    streetAddress: "",
    city: "",
    postalCode: "",
    country: "Pakistan",
    paymentMethod: "cod",
    notes: "",
  });
  const [cardData, setCardData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolder: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }
    if (cart.length === 0) {
      navigate("/cart");
      return;
    }
  }, [user, cart, navigate]);

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const validateShipping = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.streetAddress ||
      !formData.city ||
      !formData.postalCode
    ) {
      setError("Please fill in all required fields");
      return false;
    }

    const nameRegex = /^[a-zA-Z\s]{3,}$/;
    if (!nameRegex.test(formData.fullName)) {
      setError("Full name must be at least 3 characters and contain only letters");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }

    const phoneRegex = /^\d{11}$/;
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid 11-digit phone number");
      return false;
    }

    if (formData.streetAddress.length < 10) {
      setError("Street address should be at least 10 characters long");
      return false;
    }

    if (formData.city.length < 3) {
      setError("City name should be at least 3 characters long");
      return false;
    }

    const postalRegex = /^\d{5}$/;
    if (!postalRegex.test(formData.postalCode)) {
      setError("Postal code must be exactly 5 digits");
      return false;
    }

    return true;
  };

  const validatePayment = () => {
    if (formData.paymentMethod === "card") {
      if (!cardData.cardNumber || !cardData.expiryDate || !cardData.cvv || !cardData.cardHolder) {
        setError("Please fill in all card details");
        return false;
      }
      
      const cleanCard = cardData.cardNumber.replace(/\s/g, "");
      if (cleanCard.length !== 16 || !/^\d+$/.test(cleanCard)) {
        setError("Invalid card number (must be 16 digits)");
        return false;
      }

      if (!/^\d{2}\/\d{2}$/.test(cardData.expiryDate)) {
        setError("Invalid expiry date format (MM/YY)");
        return false;
      }

      if (cardData.cvv.length < 3 || cardData.cvv.length > 4 || !/^\d+$/.test(cardData.cvv)) {
        setError("Invalid CVV (must be 3 or 4 digits)");
        return false;
      }

      const nameRegex = /^[a-zA-Z\s]{3,}$/;
      if (!nameRegex.test(cardData.cardHolder)) {
        setError("Card holder name must be at least 3 characters and contain only letters");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (activeStep === 1) {
      if (validateShipping()) setActiveStep(2);
    } else if (activeStep === 2) {
      if (validatePayment()) setActiveStep(3);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (activeStep !== 3) return;

    setLoading(true);

    try {
      const orderData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: {
          street: formData.streetAddress,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
        },
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.qty,
          image: item.image,
        })),
        total: total,
      };

      const order = await createOrder(orderData);
      clearCart();
      setLoading(false);
      navigate(`/order-confirmation/${order._id || order.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
      setLoading(false);
    }
  };

  if (!user || cart.length === 0) {
    return null;
  }

  const subtotal = calculateTotal();
  const shipping = subtotal >= 5000 ? 0 : 200;
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + shipping + tax;

  const steps = [
    { id: 1, name: "Shipping", icon: <FiTruck /> },
    { id: 2, name: "Payment", icon: <FiCreditCard /> },
    { id: 3, name: "Review", icon: <FiCheck /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-50/50 mt-none py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Steps */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-900 libertinus-mono-regular mb-4">
              Secure Checkout
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Complete your purchase with confidence
            </p>
          </div>

          {/* Progress Steps */}
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 -z-10"></div>
            <div className="flex justify-between items-center relative">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <div className={`
                    w-14 h-14 rounded-full flex items-center justify-center text-xl
                    ${activeStep >= step.id 
                      ? 'bg-amber-800 text-white shadow-lg shadow-amber-800/30' 
                      : 'bg-white text-gray-400 border-2 border-gray-300'
                    }
                    transition-all duration-300 transform hover:scale-110
                  `}>
                    {step.icon}
                  </div>
                  <span className={`
                    mt-3 text-sm font-medium
                    ${activeStep >= step.id ? 'text-amber-800' : 'text-gray-500'}
                  `}>
                    {step.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-2xl shadow-amber-900/10 overflow-hidden border border-amber-200">
              <div className="bg-gradient-to-r from-amber-800 to-amber-900 p-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <FiUser className="text-amber-200" />
                  Shipping Information
                </h2>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8 space-y-8">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg"
                    >
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      {/* Personal Information */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-1 h-8 bg-amber-800 rounded-full"></div>
                          <h3 className="text-xl font-semibold text-gray-900">Personal Details</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                              <FiUser className="text-amber-700" />
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                              placeholder="Enter your full name"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                              <FiMail className="text-amber-700" />
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                              placeholder="you@example.com"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                              <FiPhone className="text-amber-700" />
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                              placeholder="03001234567"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Shipping Address */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-1 h-8 bg-amber-800 rounded-full"></div>
                          <h3 className="text-xl font-semibold text-gray-900">Shipping Address</h3>
                        </div>
                        
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                              <FiHome className="text-amber-700" />
                              Street Address *
                            </label>
                            <input
                              type="text"
                              name="streetAddress"
                              value={formData.streetAddress}
                              onChange={handleChange}
                              className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                              placeholder="123 Main Street"
                            />
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">City *</label>
                              <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                                placeholder="Karachi"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Postal Code *</label>
                              <input
                                type="text"
                                name="postalCode"
                                value={formData.postalCode}
                                onChange={handleChange}
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                                placeholder="75100"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Country</label>
                              <select
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300 bg-white appearance-none"
                              >
                                <option>Pakistan</option>
                                <option>Afghanistan</option>
                                <option>Bangladesh</option>
                                <option>India</option>
                                <option>Nepal</option>
                                <option>Sri Lanka</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      {/* Payment Method Selection */}
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-1 h-8 bg-amber-800 rounded-full"></div>
                          <h3 className="text-xl font-semibold text-gray-900">Payment Method</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <motion.label
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                              relative p-5 border-2 rounded-xl cursor-pointer transition-all duration-300
                              ${formData.paymentMethod === "cod" 
                                ? 'border-amber-800 bg-amber-50 shadow-lg shadow-amber-800/10' 
                                : 'border-gray-200 hover:border-amber-500'
                              }
                            `}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="cod"
                              checked={formData.paymentMethod === "cod"}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="flex items-center gap-4">
                              <div className={`
                                w-5 h-5 rounded-full border-2 flex items-center justify-center
                                ${formData.paymentMethod === "cod" ? 'border-amber-800' : 'border-gray-300'}
                              `}>
                                {formData.paymentMethod === "cod" && (
                                  <div className="w-2 h-2 rounded-full bg-amber-800"></div>
                                )}
                              </div>
                              <div>
                                <span className="font-semibold text-gray-900 block">Cash on Delivery</span>
                                <p className="text-sm text-gray-600 mt-1">Pay when your order arrives</p>
                              </div>
                            </div>
                            <div className="absolute top-4 right-4 text-amber-800">
                              <FiPackage className="text-xl" />
                            </div>
                          </motion.label>
                          
                          <motion.label
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                              relative p-5 border-2 rounded-xl cursor-pointer transition-all duration-300
                              ${formData.paymentMethod === "card" 
                                ? 'border-amber-800 bg-amber-50 shadow-lg shadow-amber-800/10' 
                                : 'border-gray-200 hover:border-amber-500'
                              }
                            `}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              value="card"
                              checked={formData.paymentMethod === "card"}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <div className="flex items-center gap-4">
                              <div className={`
                                w-5 h-5 rounded-full border-2 flex items-center justify-center
                                ${formData.paymentMethod === "card" ? 'border-amber-800' : 'border-gray-300'}
                              `}>
                                {formData.paymentMethod === "card" && (
                                  <div className="w-2 h-2 rounded-full bg-amber-800"></div>
                                )}
                              </div>
                              <div>
                                <span className="font-semibold text-gray-900 block">Credit/Debit Card</span>
                                <p className="text-sm text-gray-600 mt-1">Secure payment with card</p>
                              </div>
                            </div>
                            <div className="absolute top-4 right-4 text-amber-800">
                              <FiCreditCard className="text-xl" />
                            </div>
                          </motion.label>
                        </div>
                      </div>

                      {/* Card Details (Only if card selected) */}
                      {formData.paymentMethod === "card" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="space-y-6 pt-4 border-t border-gray-100"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 md:col-span-2">
                              <label className="text-sm font-medium text-gray-700">Card Holder Name</label>
                              <input
                                type="text"
                                name="cardHolder"
                                value={cardData.cardHolder}
                                onChange={handleCardChange}
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800"
                                placeholder="John Doe"
                              />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                              <label className="text-sm font-medium text-gray-700">Card Number</label>
                              <input
                                type="text"
                                name="cardNumber"
                                value={cardData.cardNumber}
                                onChange={handleCardChange}
                                maxLength="16"
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800"
                                placeholder="0000 0000 0000 0000"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">Expiry Date</label>
                              <input
                                type="text"
                                name="expiryDate"
                                value={cardData.expiryDate}
                                onChange={handleCardChange}
                                placeholder="MM/YY"
                                maxLength="5"
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700">CVV</label>
                              <input
                                type="password"
                                name="cvv"
                                value={cardData.cvv}
                                onChange={handleCardChange}
                                maxLength="3"
                                placeholder="***"
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {activeStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider mb-2">Shipping To</h4>
                            <p className="text-gray-900 font-medium">{formData.fullName}</p>
                            <p className="text-gray-600">{formData.streetAddress}</p>
                            <p className="text-gray-600">{formData.city}, {formData.postalCode}</p>
                            <p className="text-gray-600">{formData.country}</p>
                            <p className="text-gray-600 mt-2">{formData.phone}</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider mb-2">Payment Method</h4>
                            <p className="text-gray-900 font-medium">
                              {formData.paymentMethod === "cod" ? "Cash on Delivery" : "Credit/Debit Card"}
                            </p>
                            {formData.paymentMethod === "card" && (
                              <p className="text-gray-600">Card ending in {cardData.cardNumber.slice(-4)}</p>
                            )}
                            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider mt-4 mb-2">Order Notes</h4>
                            <p className="text-gray-600 italic">{formData.notes || "No notes added"}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <FiMessageSquare className="text-amber-700" />
                          Order Notes (Optional)
                        </label>
                        <textarea
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-800 focus:ring-2 focus:ring-amber-800/20 transition-all duration-300"
                          placeholder="Add any special instructions for your order..."
                          rows="3"
                        ></textarea>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex gap-4 pt-6">
                  {activeStep > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex-1 py-4 px-8 border-2 border-amber-800 text-amber-800 font-bold rounded-xl hover:bg-amber-50 transition-all"
                    >
                      Back
                    </button>
                  )}
                  
                  {activeStep < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-[2] bg-amber-800 text-white font-bold py-4 px-8 rounded-xl hover:bg-amber-900 transition-all shadow-lg shadow-amber-800/20"
                    >
                      Continue to {activeStep === 1 ? "Payment" : "Review"}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-[2] bg-gradient-to-r from-amber-800 to-amber-900 hover:from-amber-900 hover:to-amber-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:shadow-amber-800/30 active:scale-95 flex items-center justify-center gap-3 group"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Processing Order...
                        </>
                      ) : (
                        <>
                          <FiLock className="group-hover:translate-x-1 transition-transform" />
                          Confirm & Place Order
                          <span className="ml-auto text-amber-200">
                            $ {total.toLocaleString()}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
                
                <p className="text-center text-sm text-gray-600 mt-4 flex items-center justify-center gap-2">
                  <FiCheck className="text-green-500" />
                  Secure 256-bit SSL encrypted checkout
                </p>
              </form>
            </div>
          </motion.div>

          {/* Order Summary Section */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="sticky top-24">
              <div className="bg-gradient-to-b from-white to-amber-50 rounded-2xl shadow-2xl shadow-amber-900/10 overflow-hidden border border-amber-200">
                <div className="bg-gradient-to-r from-amber-800 to-amber-900 p-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <FiPackage className="text-amber-200" />
                    Order Summary
                  </h2>
                </div>

                <div className="p-6">
                  {/* Cart Items */}
                  <div className="space-y-4 mb-6 max-h-72 overflow-y-auto pr-2">
                    {cart.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-amber-200 transition-colors"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-50 rounded-lg flex items-center justify-center">
                          <span className="text-amber-800 font-bold">{item.qty}x</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 line-clamp-1">{item.name}</p>
                          <p className="text-sm text-gray-600 mt-1">$ {item.price.toLocaleString()} each</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-amber-800">
                            $ {(item.price * item.qty).toLocaleString()}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-700">Subtotal</span>
                      <span className="font-semibold text-gray-900">$ {subtotal.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-700">Shipping</span>
                      <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {shipping === 0 ? 'FREE' : `$ ${shipping.toLocaleString()}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-200">
                      <span className="text-gray-700">Tax (10%)</span>
                      <span className="font-semibold text-gray-900">$ {tax.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="mb-8">
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 p-5 rounded-xl border border-amber-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xl font-bold text-gray-900">Total Amount</span>
                        <span className="text-3xl font-bold text-amber-800">
                          $ {total.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Including all taxes and shipping</p>
                    </div>
                  </div>

                  {/* Shipping Info */}
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <FiTruck className="text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-green-800">Free Shipping</p>
                          <p className="text-sm text-green-700">On orders above $ 5,000</p>
                          {subtotal < 5000 && (
                            <p className="text-xs text-green-600 mt-1">
                              Add $ {(5000 - subtotal).toLocaleString()} more for free shipping!
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <FiMapPin className="text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-blue-800">Delivery Estimate</p>
                          <p className="text-sm text-blue-700">3-5 business days within Pakistan</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Return Policy */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                      <FiCheck className="text-green-500" />
                      <p className="text-sm text-gray-600">
                        30-day return policy • Secure checkout • 24/7 support
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Continue Shopping */}
              <motion.button
                onClick={() => navigate('/products')}
                whileHover={{ x: -5 }}
                className="w-full mt-6 text-center text-amber-800 hover:text-amber-900 font-medium py-3 px-4 border-2 border-amber-800 hover:border-amber-900 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2"
              >
                ← Continue Shopping
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;