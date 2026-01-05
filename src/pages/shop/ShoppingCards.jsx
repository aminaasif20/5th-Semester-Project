import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { GrPrevious, GrNext } from "react-icons/gr";
import { IoStar, IoShareSocialOutline, IoTimeOutline, IoCheckmarkCircle } from "react-icons/io5";
import { CiHeart, CiDeliveryTruck, CiShoppingCart } from "react-icons/ci";
import { MdCompareArrows, MdSecurity } from "react-icons/md";
import { TbRefresh } from "react-icons/tb";
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext.jsx';
import { useLikes } from '../../context/LikesContext';
import { useAuth } from '../../context/AuthContext';
import { useSeller } from '../../context/SellerContext';
import Login from '../login/Login';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Premium Arrow Components with enhanced design
const PrevArrow = (props) => {
  const { onClick, style } = props;
  return (
    <motion.button
      onClick={onClick}
      className={`absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-r from-amber-700 to-amber-800 backdrop-blur-lg rounded-full p-4 shadow-2xl hover:shadow-amber-900/40 transition-all duration-300 group`}
      style={{ ...style, display: "block" }}
      whileHover={{ scale: 1.15, x: -5 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <motion.div
        animate={{ x: 0 }}
        whileHover={{ x: -3 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <GrPrevious className="text-amber-100 text-xl group-hover:text-white transition-colors duration-300" />
      </motion.div>
    </motion.button>
  );
};

const NextArrow = (props) => {
  const { onClick, style } = props;
  return (
    <motion.button
      onClick={onClick}
      className={`absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-gradient-to-l from-amber-700 to-amber-800 backdrop-blur-lg rounded-full p-4 shadow-2xl hover:shadow-amber-900/40 transition-all duration-300 group`}
      style={{ ...style, display: "block" }}
      whileHover={{ scale: 1.15, x: 5 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <motion.div
        animate={{ x: 0 }}
        whileHover={{ x: 3 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <GrNext className="text-amber-100 text-xl group-hover:text-white transition-colors duration-300" />
      </motion.div>
    </motion.button>
  );
};

const ShoppingCards = () => {
  const [count, setCount] = useState(1);
  const [loginOpen, setLoginOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isZooming, setIsZooming] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleLike, likes } = useLikes();
  const { user } = useAuth();
  const { getAllProducts } = useSeller();
  
  const allProducts = useMemo(() => getAllProducts(), [getAllProducts]);
  const blog = allProducts.find((p) => String(p.id) === String(id));

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-amber-50/30">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 border-4 border-amber-200 border-t-amber-600 rounded-full mx-auto mb-6"
            />
            <div className="text-lg font-semibold text-amber-800">Loading Product...</div>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-amber-50/30">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="text-center p-12 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-amber-200/50 max-w-md mx-4"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <div className="text-4xl">🔍</div>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent mb-4">
            Item Not Found
          </h2>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
          <div className="flex gap-4 justify-center">
            <motion.button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-amber-800 transition-all duration-300 shadow-lg hover:shadow-amber-500/30 flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🏠</span> Return Home
            </motion.button>
            <motion.button
              onClick={() => navigate('/shop')}
              className="px-8 py-3 bg-white border-2 border-amber-600 text-amber-700 font-semibold rounded-xl hover:bg-amber-50 transition-all duration-300 shadow-sm hover:shadow-md"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Browse Shop
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleIncrement = () => setCount((pre) => pre + 1);
  const handleDecrement = () => count > 1 && setCount((pre) => pre - 1);

  const handleAddToCart = () => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    addToCart({
      id: blog.id,
      name: blog.name,
      price: blog.price,
      image: (blog.images && blog.images[0]) || blog.image,
      qty: count,
    });
    setAddedToCart(true);
    setShowNotification(true);
    setTimeout(() => setAddedToCart(false), 1500);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleBuyNow = () => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    addToCart({
      id: blog.id,
      name: blog.name,
      price: blog.price,
      image: (blog.images && blog.images[0]) || blog.image,
      qty: count,
    });
    navigate("/checkout");
  };

  const handleWishlist = () => {
    if (!user) {
      setLoginOpen(true);
      return;
    }
    toggleLike({ 
      id: blog.id, 
      name: blog.name, 
      price: blog.price, 
      image: (blog.images && blog.images[0]) || blog.image 
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.name,
          text: `Check out ${blog.name} on our store!`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Sharing cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2000);
    }
  };

  const isLiked = likes.find(l => l.id === blog.id);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    arrows: true,
    afterChange: (current) => setActiveImage(current),
    dots: true,
    dotsClass: "slick-dots !bottom-6",
    customPaging: () => (
      <div className="w-2 h-2 bg-amber-300/50 rounded-full transition-all duration-300 hover:bg-amber-400" />
    ),
  };

  const images = blog.images || [blog.image, blog.hoverImage];

  // Enhanced Star Rating Component
  const StarRating = ({ rating, size = "lg" }) => {
    const sizeClasses = {
      sm: "text-lg",
      md: "text-xl",
      lg: "text-2xl",
      xl: "text-3xl"
    };

    return (
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300 }}
            whileHover={{ scale: 1.4, rotate: 15 }}
          >
            <IoStar
              className={`${sizeClasses[size]} transition-all duration-300 ${
                i < rating 
                  ? "text-amber-500 fill-amber-500 drop-shadow-lg" 
                  : "text-gray-200 fill-gray-200"
              } hover:drop-shadow-xl`}
            />
          </motion.div>
        ))}
      </div>
    );
  };

  // Notification Component
  const Notification = ({ message, type = "success" }) => (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      className={`fixed top-24 right-6 z-50 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-lg ${
        type === "success" 
          ? "bg-gradient-to-r from-emerald-500/90 to-emerald-600/90 text-white" 
          : "bg-gradient-to-r from-amber-500/90 to-amber-600/90 text-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <IoCheckmarkCircle className="text-2xl" />
        <span className="font-semibold">{message}</span>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 via-white to-amber-50/10 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Gradient Orbs */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full blur-3xl opacity-10"
            style={{
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? '#fbbf24' : '#f59e0b'
              } 0%, transparent 70%)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, (Math.random() - 0.5) * 40, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, (Math.random() - 0.5) * 60, 0],
              scale: [1, 1.8, 1],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <Notification 
            message={isLiked ? "Added to Wishlist!" : "Link copied to clipboard!"} 
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Breadcrumb */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center text-sm space-x-3">
            <motion.button 
              onClick={() => navigate('/')}
              className="text-gray-500 hover:text-amber-700 transition-all duration-300 flex items-center gap-2 group"
              whileHover={{ x: -3 }}
            >
              <span className="group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-amber-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Home
              </span>
            </motion.button>
            <span className="text-gray-400">›</span>
            <motion.button 
              onClick={() => navigate('/shop')}
              className="text-gray-500 hover:text-amber-700 transition-all duration-300 flex items-center gap-2 group"
              whileHover={{ x: -3 }}
            >
              <span className="group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-amber-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                Shop
              </span>
            </motion.button>
            <span className="text-gray-400">›</span>
            <motion.span 
              className="font-semibold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent px-4 py-2 bg-amber-50 rounded-full flex items-center gap-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="truncate max-w-xs">{blog.name}</span>
            </motion.span>
          </div>
        </motion.nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Enhanced Image Gallery */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="lg:w-1/2 xl:w-2/5"
          >
            {/* Main Image Container */}
            <div className="relative mb-8">
              {/* Premium Border Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 rounded-3xl blur-xl opacity-30 animate-pulse" />
              
              {/* Main Image with Gradient Overlay */}
              <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-2xl group">
                <Slider {...settings} className="h-full">
                  {images.map((img, index) => (
                    <div 
                      key={index} 
                      className="relative h-[450px] overflow-hidden bg-gray-50"
                      onMouseMove={handleMouseMove}
                      onMouseEnter={() => setIsZooming(true)}
                      onMouseLeave={() => setIsZooming(false)}
                    >
                      <motion.img
                        src={img}
                        alt={`${blog.name} - View ${index + 1}`}
                        className="w-full h-full object-cover cursor-zoom-in"
                        animate={{
                          scale: isZooming ? 2 : 1,
                          transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      />
                      {/* Gradient Overlay - Hidden when zooming for clarity */}
                      {!isZooming && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      )}
                    </div>
                  ))}
                </Slider>
                
                {/* Enhanced Sale Badge */}
                {blog.sale && (
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: -45 }}
                    transition={{ type: "spring", delay: 0.5, stiffness: 200 }}
                    className="absolute top-6 left-6 z-20"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-lg blur-sm" />
                      <div className="relative bg-gradient-to-r from-red-500 to-red-600 text-white font-bold px-6 py-2 rounded-lg shadow-2xl text-sm">
                        <span className="drop-shadow-lg">SALE</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Product Tag */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="absolute bottom-6 left-6 z-20"
                >
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500/90 to-amber-600/90 backdrop-blur-sm text-white text-sm font-bold rounded-full shadow-lg">
                    Premium Quality
                  </span>
                </motion.div>
              </div>

              {/* Enhanced Thumbnail Gallery */}
              <div className="flex gap-4 mt-8 overflow-x-auto pb-4">
                {images.map((img, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className="relative flex-shrink-0"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
                      activeImage === index 
                        ? 'ring-4 ring-amber-500 ring-offset-2 scale-105' 
                        : 'ring-2 ring-transparent hover:ring-amber-300'
                    }`}>
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-24 h-24 object-cover transition-transform duration-500 hover:scale-110"
                      />
                      {activeImage === index && (
                        <div className="absolute inset-0 bg-amber-500/20" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Enhanced Product Info */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
            className="lg:w-1/2 xl:w-3/5"
          >
            <div className="relative">
              {/* Background Decorative Element */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-amber-200/20 to-amber-300/10 rounded-full blur-3xl" />
              
              <div className="bg-gradient-to-br from-white/95 via-white to-white/90 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-amber-200/50">
                {/* Category & Tag */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 font-semibold text-xs rounded-full border border-amber-200"
                  >
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    {blog.category || "Luxury"}
                  </motion.span>
                  
                  {blog.bestseller && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-red-100 to-red-50 text-red-700 font-semibold text-xs rounded-full border border-red-200"
                    >
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                      Bestseller
                    </motion.span>
                  )}
                </div>

                {/* Title */}
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl font-bold text-gray-900 mb-3 leading-tight"
                >
                  {blog.name}
                </motion.h1>

                {/* Rating & Reviews */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap items-center gap-3 mb-4"
                >
                  <div className="flex items-center gap-1.5">
                    <StarRating rating={blog.rating || 4} size="md" />
                    <span className="text-base font-semibold text-amber-700">
                      {blog.rating || 4.5}
                    </span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-600 text-sm font-medium">
                    {blog.reviews || 124} reviews
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-emerald-600 text-sm font-semibold flex items-center gap-1">
                    <IoCheckmarkCircle />
                    {blog.stock || 25} in stock
                  </span>
                </motion.div>

                {/* Price Section */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-6 p-4 bg-gradient-to-r from-amber-50/50 to-amber-100/30 rounded-2xl border border-amber-200/50"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent">
                        ${blog.price}
                      </span>
                      {blog.originalPrice && (
                        <span className="text-xl text-gray-400 line-through">
                          ${blog.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    {blog.discount && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-bold rounded-full shadow-lg"
                      >
                        -{blog.discount}%
                      </motion.span>
                    )}
                    
                    <div className="ml-auto text-right">
                      <div className="text-xs text-gray-500">Subtotal</div>
                      <div className="text-xl font-bold text-gray-900">
                        ${(blog.price * count).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-gray-600 text-base mb-6 leading-relaxed border-b border-amber-100 pb-6"
                >
                  {blog.description || `Experience unparalleled luxury with our ${blog.name}. Meticulously crafted with premium materials, this masterpiece combines timeless elegance with modern functionality.`}
                </motion.p>

                {/* Quantity Selector */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="mb-6"
                >
                  <div className="text-gray-700 font-semibold mb-2 text-xs">Quantity</div>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center bg-gradient-to-r from-amber-50 to-white border border-amber-300 rounded-lg overflow-hidden shadow-sm">
                      <motion.button
                        onClick={handleDecrement}
                        className="px-3 py-1.5 text-lg font-bold text-amber-700 hover:bg-amber-100 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={count <= 1}
                      >
                        -
                      </motion.button>
                      <span className="px-4 py-1.5 text-lg font-bold text-gray-900 min-w-[50px] text-center bg-gradient-to-r from-amber-100/50 to-transparent">
                        {count}
                      </span>
                      <motion.button
                        onClick={handleIncrement}
                        className="px-3 py-1.5 text-lg font-bold text-amber-700 hover:bg-amber-100 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        +
                      </motion.button>
                    </div>
                    
                    <div className="flex-1">
                      <div className="text-gray-500 text-[10px] font-medium">
                        <span className="text-emerald-600 font-bold">{blog.stock || 25}</span> in stock
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Action Buttons Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6"
                >
                  {/* Add to Cart Button */}
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={addedToCart ? 'added' : 'add'}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      onClick={handleAddToCart}
                      className={`relative overflow-hidden group py-2.5 text-sm font-bold rounded-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${
                        addedToCart
                          ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white'
                          : 'bg-gradient-to-r from-amber-600 to-amber-700 text-white hover:from-amber-700 hover:to-amber-800'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <CiShoppingCart className="text-lg" />
                      {addedToCart ? '✓ Added' : 'Add to Cart'}
                    </motion.button>
                  </AnimatePresence>

                  {/* Buy Now Button */}
                  <motion.button
                    onClick={handleBuyNow}
                    className="relative overflow-hidden group py-2.5 text-sm font-bold border border-amber-600 text-amber-700 rounded-lg hover:bg-gradient-to-r hover:from-amber-600 hover:to-amber-700 hover:text-white hover:border-transparent transition-all duration-300 shadow-sm"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    ⚡ Buy Now
                  </motion.button>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="grid grid-cols-3 gap-3 mb-8 pb-8 border-b border-amber-100"
                >
                  <motion.button
                    onClick={handleWishlist}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-gradient-to-b hover:from-amber-50 hover:to-white transition-all duration-300 group"
                    whileHover={{ y: -2 }}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isLiked
                        ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-md'
                        : 'bg-white border border-gray-300 group-hover:border-amber-300'
                    }`}>
                      <CiHeart className={`text-lg transition-all duration-300 ${
                        isLiked ? 'text-white' : 'text-gray-400 group-hover:text-amber-500'
                      }`} />
                    </div>
                    <span className={`text-[10px] font-medium transition-colors duration-300 ${
                      isLiked ? 'text-red-600' : 'text-gray-600 group-hover:text-amber-700'
                    }`}>
                      {isLiked ? 'Saved' : 'Wishlist'}
                    </span>
                  </motion.button>

                  <motion.button
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-gradient-to-b hover:from-amber-50 hover:to-white transition-all duration-300 group"
                    whileHover={{ y: -2 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center group-hover:border-amber-300 transition-all duration-300">
                      <MdCompareArrows className="text-lg text-gray-400 group-hover:text-amber-500 transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600 group-hover:text-amber-700 transition-colors duration-300">
                      Compare
                    </span>
                  </motion.button>

                  <motion.button
                    onClick={handleShare}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-gradient-to-b hover:from-amber-50 hover:to-white transition-all duration-300 group"
                    whileHover={{ y: -2 }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center group-hover:border-amber-300 transition-all duration-300">
                      <IoShareSocialOutline className="text-lg text-gray-400 group-hover:text-amber-500 transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] font-medium text-gray-600 group-hover:text-amber-700 transition-colors duration-300">
                      Share
                    </span>
                  </motion.button>
                </motion.div>

                {/* Enhanced Shipping & Features Grid */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-emerald-50/50 to-white rounded-2xl border border-emerald-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-400 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                        <CiDeliveryTruck className="text-white text-2xl" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-base">Free Shipping</div>
                        <p className="text-gray-600 text-sm mt-1">
                          On all orders over $50. Express delivery available.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-amber-50/50 to-white rounded-2xl border border-amber-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-400 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                        <TbRefresh className="text-white text-2xl" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-base">Easy Returns</div>
                        <p className="text-gray-600 text-sm mt-1">
                          30-day return policy. No questions asked.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-blue-50/50 to-white rounded-2xl border border-blue-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                        <MdSecurity className="text-white text-2xl" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-base">Secure Payment</div>
                        <p className="text-gray-600 text-sm mt-1">
                          256-bit SSL encryption. 100% secure transactions.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-purple-50/50 to-white rounded-2xl border border-purple-200/50 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-400 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                        <IoTimeOutline className="text-white text-2xl" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-base">24/7 Support</div>
                        <p className="text-gray-600 text-sm mt-1">
                          Dedicated customer support anytime you need.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Enhanced Product Details Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-20 relative"
        >
          {/* Section Background Decoration */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-amber-200/10 to-amber-300/5 rounded-full blur-3xl" />
          
          <div className="bg-gradient-to-br from-white/95 via-white to-white/90 backdrop-blur-xl rounded-3xl p-8 lg:p-12 shadow-2xl border border-amber-200/50">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent mb-4">
                Detailed Specifications
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Discover every detail about this premium product. From materials to manufacturing, we ensure complete transparency.
              </p>
            </motion.div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Features List */}
              <div>
                <h3 className="text-2xl font-bold text-amber-800 mb-8 pb-4 border-b border-amber-200 flex items-center gap-3">
                  <span className="w-3 h-8 bg-gradient-to-b from-amber-500 to-amber-400 rounded-full" />
                  Key Features
                </h3>
                <ul className="space-y-5">
                  {[
                    { icon: "✨", text: "Premium sustainable materials sourced ethically" },
                    { icon: "🎨", text: "Handcrafted by expert artisans with 50+ years experience" },
                    { icon: "🌱", text: "Eco-friendly production with zero-waste policy" },
                    { icon: "🛡️", text: "Lifetime warranty against manufacturing defects" },
                    { icon: "⚡", text: "Advanced technology integration for optimal performance" },
                    { icon: "📦", text: "Premium packaging with protective layers" },
                  ].map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.3 + index * 0.1 }}
                      className="flex items-start gap-4 p-4 bg-gradient-to-r from-amber-50/30 to-transparent rounded-xl hover:from-amber-50 hover:to-amber-100/30 transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-400 rounded-lg flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-white text-lg">{feature.icon}</span>
                      </div>
                      <span className="text-gray-700 text-base pt-1.5">{feature.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Specifications Table */}
              <div>
                <h3 className="text-2xl font-bold text-amber-800 mb-8 pb-4 border-b border-amber-200 flex items-center gap-3">
                  <span className="w-3 h-8 bg-gradient-to-b from-amber-500 to-amber-400 rounded-full" />
                  Technical Specifications
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Material Composition", value: "Premium Cotton Blend (85% Cotton, 15% Silk)" },
                    { label: "Weight", value: "1.2 kg (2.65 lbs)", color: "text-blue-600" },
                    { label: "Dimensions", value: "30 × 20 × 15 cm", color: "text-purple-600" },
                    { label: "Color Options", value: "4 Premium Colors", color: "text-pink-600" },
                    { label: "Manufacturing", value: "Handcrafted in Italy", color: "text-green-600" },
                    { label: "Warranty Period", value: "24 Months", color: "text-red-600" },
                    { label: "Certifications", value: "ISO 9001, Eco-Friendly", color: "text-emerald-600" },
                    { label: "Care Instructions", value: "Dry Clean Only", color: "text-amber-600" },
                  ].map((spec, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.3 + index * 0.1 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gradient-to-r from-white to-amber-50/20 rounded-xl hover:from-amber-50 hover:to-white transition-all duration-300 group hover:shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" />
                        <span className="font-medium text-gray-700 text-sm sm:text-base">{spec.label}</span>
                      </div>
                      <span className={`font-bold ${spec.color || 'text-amber-800'} text-sm sm:text-base mt-1 sm:mt-0 group-hover:scale-105 transition-transform duration-300`}>
                        {spec.value}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="mt-16 pt-12 border-t border-amber-200"
            >
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center p-6 bg-gradient-to-b from-amber-50/50 to-white rounded-2xl border border-amber-200/50">
                  <div className="text-4xl mb-4">📞</div>
                  <h4 className="font-bold text-gray-900 mb-2">Need Help?</h4>
                  <p className="text-gray-600 text-sm">Our experts are available 24/7 to assist you.</p>
                </div>
                <div className="text-center p-6 bg-gradient-to-b from-amber-50/50 to-white rounded-2xl border border-amber-200/50">
                  <div className="text-4xl mb-4">🚚</div>
                  <h4 className="font-bold text-gray-900 mb-2">Fast Delivery</h4>
                  <p className="text-gray-600 text-sm">Order before 3PM for same-day dispatch.</p>
                </div>
                <div className="text-center p-6 bg-gradient-to-b from-amber-50/50 to-white rounded-2xl border border-amber-200/50">
                  <div className="text-4xl mb-4">💎</div>
                  <h4 className="font-bold text-gray-900 mb-2">Premium Quality</h4>
                  <p className="text-gray-600 text-sm">100% satisfaction guarantee or your money back.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
};

export default ShoppingCards;