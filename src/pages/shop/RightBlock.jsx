import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { IoStar } from "react-icons/io5";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { LuShoppingCart } from "react-icons/lu";
import { IoMdSearch } from "react-icons/io";
import { MdCompareArrows } from "react-icons/md";
import { FiCheck } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import Login from '../login/Login';

const RightBlock = ({ products }) => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [addedItems, setAddedItems] = useState({});
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    if (!user) {
      setLoginOpen(true);
      return;
    }
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: (product.images && product.images[0]) || product.image,
      qty: 1
    });
    
    // Animation feedback
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Container animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Card animation
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      boxShadow: "0 20px 40px rgba(139, 69, 19, 0.15)",
      transition: {
        duration: 0.3
      }
    }
  };

  // Image animation
  const imageVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-amber-50/30 py-8 px-4 sm:px-6 lg:px-8'>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-amber-200/20 to-amber-100/10 rounded-full blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tr from-amber-300/10 to-amber-200/5 rounded-full blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 via-amber-700 to-amber-600 bg-clip-text text-transparent mb-4">
            Premium Collection
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Discover exquisite products curated just for you
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {products && products.map((product) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              whileHover="hover"
              initial="hidden"
              animate="visible"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              onClick={() => navigate(`/shop/${product.id}`)}
              className="relative bg-white/90 backdrop-blur-sm rounded-xl border border-gray-200/60 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer group"
            >
              {/* Sale Badge */}
              {product.sale && (
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: -45 }}
                  transition={{ type: "spring", delay: 0.3 }}
                  className="absolute top-4 left-4 z-20 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1.5 rounded shadow-lg"
                  style={{ transform: 'rotate(-45deg)' }}
                >
                  SALE
                </motion.div>
              )}

              {/* Image Container */}
              <div className="relative overflow-hidden h-72 bg-gradient-to-br from-gray-100 to-gray-200">
                {/* Main Image */}
                <motion.div
                  variants={imageVariants}
                  initial="rest"
                  animate={hoveredProduct === product.id ? "hover" : "rest"}
                  className="w-full h-full"
                >
                  <motion.img
                    src={(product.images && product.images[0]) || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1 }}
                    animate={{ 
                      scale: hoveredProduct === product.id ? 1.05 : 1 
                    }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.div>

                {/* Hover Image */}
                {(product.hoverImage || (product.images && product.images[1])) && (
                  <motion.img
                    src={(product.images && product.images[1]) || product.hoverImage}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: hoveredProduct === product.id ? 1 : 0 
                    }}
                    transition={{ duration: 0.4 }}
                  />
                )}

                {/* Overlay Gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: hoveredProduct === product.id ? 1 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Quick View Button */}
                <motion.button
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg font-medium text-amber-800 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/shop/${product.id}`);
                  }}
                >
                  <IoMdSearch className="text-amber-600" />
                  Quick View
                </motion.button>

                {/* Action Icons */}
                <motion.div
                  className="absolute top-4 right-4 flex flex-col gap-2"
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ 
                    x: hoveredProduct === product.id ? 0 : 20,
                    opacity: hoveredProduct === product.id ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Add to Cart Button */}
                  <motion.button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 text-gray-700 hover:text-amber-700 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <LuShoppingCart size={16} />
                  </motion.button>

                  {/* Wishlist Button */}
                  <motion.button
                    className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 text-gray-700 hover:text-red-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaRegHeart size={14} />
                  </motion.button>

                  {/* Compare Button */}
                  <motion.button
                    className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 text-gray-700 hover:text-blue-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MdCompareArrows size={16} />
                  </motion.button>
                </motion.div>

                {/* Added to Cart Success Indicator */}
                <AnimatePresence>
                  {addedItems[product.id] && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-emerald-400/10 backdrop-blur-sm flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.1 }}
                        className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl"
                      >
                        <div className="flex items-center gap-3 text-emerald-700 font-semibold">
                          <FiCheck className="text-2xl" />
                          <span>Added to Cart!</span>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Category */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-full">
                    {product.category || "Premium"}
                  </span>
                  {product.stock && (
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                      {product.stock} in stock
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h1 className="text-xl font-bold text-gray-800 hover:text-amber-700 transition-colors duration-300 line-clamp-2 mb-2">
                  {product.name}
                </h1>

                {/* Price */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-amber-800">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                  {product.discount && (
                    <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-1 rounded">
                      Save {product.discount}%
                    </span>
                  )}
                </div>

                {/* Rating */}
                {product.rating ? (
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <IoStar
                            className={`text-lg ${
                              i < product.rating 
                                ? "text-amber-500" 
                                : "text-gray-300"
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                      {product.rating}/5
                    </span>
                    <span className="text-sm text-gray-500">
                      ({product.reviewCount || 24} reviews)
                    </span>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 mb-4">
                    by <span className="font-medium text-gray-700">{product.sellerName || product.brand}</span>
                  </div>
                )}

                {/* Add to Cart Button - Main */}
                <motion.button
                  onClick={(e) => handleAddToCart(e, product)}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 10px 25px rgba(139, 69, 19, 0.2)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-3 transition-all duration-300 ${
                    addedItems[product.id]
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                      : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800'
                  }`}
                >
                  {addedItems[product.id] ? (
                    <>
                      <FiCheck className="animate-bounce" />
                      Added Successfully
                    </>
                  ) : (
                    <>
                      <LuShoppingCart size={18} />
                      Add to Cart
                    </>
                  )}
                </motion.button>

                {/* Additional Info */}
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span>Free Shipping</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span>30-Day Returns</span>
                  </div>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredProduct === product.id ? 0.3 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-300/10 to-amber-400/0"></div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Login Modal */}
      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  )
}

export default RightBlock