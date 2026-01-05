import React, { useState, useMemo } from 'react';
import { IoStar } from "react-icons/io5";
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { LuShoppingCart } from "react-icons/lu";
import { IoMdSearch } from "react-icons/io";
import { MdCompareArrows } from "react-icons/md";
import { GrNext } from "react-icons/gr";
import { GrPrevious } from "react-icons/gr";
import Slider from 'react-slick';
import '../../App.css'
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx'
import { useLikes } from '../../context/LikesContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useSeller } from '../../context/SellerContext.jsx'
import Login from '../login/Login'

const PrevArow=({onClick})=>(
    <button
    onClick={onClick}
    className='absolute top-1/3  left-6 z-10 '
    >
        <GrPrevious  size={36}/>
    </button>
)
const NextArrow=({onClick})=>(
    <button
    onClick={onClick}
    className='absolute  top-1/3 right-2 z-10 p-2'
    >
        <GrNext  size={36} />
    </button>
)

const Product3 = () => {
  const [cart, setCart] = useState({});
  const [loginOpen, setLoginOpen] = useState(false);
  const navigate=useNavigate();
  const { addToCart } = useCart();
  const { likes, toggleLike } = useLikes();
  const { user } = useAuth();
  const { getAllProducts } = useSeller();

  const allProducts = useMemo(() => getAllProducts(), [getAllProducts]);
  const displayProducts = allProducts.slice(12, 18);
  
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 4, // same as your grid-cols-4 on desktop
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 640, // mobile
        settings: { slidesToShow: 1 }
      }
    ],
    prevArrow: <PrevArow />,
    nextArrow: <NextArrow />,
    appendDots: dots => (
        <div
        style={{
            bottom: "-30px" // move dots down a bit
        }}
        >
        <ul className="flex justify-center space-x-2">{dots}</ul>
        </div>
    ),
    customPaging: i => (
        <div
        className="w-3 h-3 rounded-full border border-gray-400 bg-gray-200 opacity-50 hover:opacity-100 transition-all"
        />
    )
    };

  return (
    
    <div className='my-10'>
      {/* heading */}
      <div className='flex flex-col flex-wrap align-middle justify-center gap-4 libertinus-mono-regular mb-4'>
        <h1 className='flex text-2xl justify-center'>Latest Arrivals</h1>
        <p className='md:flex hidden font-light text-gray-600 justify-center'>
          Resulting in a collection of relaxed silhouettes and a calm, soothing color palette.
        </p>
      </div>

      {/* items inside slider */}
      <Slider {...settings} className="mt-8 my-4 slider-container">
        {displayProducts.map((product) => (
          <div key={product.id} 
          onClick={()=>navigate(`/shop/${product.id}`)}
          className="mx-2 my-2">
            {/* Image container */}
            <motion.div
              className="relative group overflow-hidden w-full h-72"
              whileHover="hover"
              initial="rest"
            >
              {/* First image */}
              <motion.img
                src={(product.images && product.images[0]) || product.image}
                alt={product.name}
                variants={{
                  rest: { opacity: 1, scale: 1 },
                  hover: { opacity: 0, scale: 1.05 },
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full object-fill absolute top-0 left-0"
              />

              {/* Hover image */}
              <motion.img
                src={(product.images && product.images[1]) || product.hoverImage || ((product.images && product.images[0]) || product.image)}
                alt={product.name}
                variants={{
                  rest: { opacity: 0, scale: 1 },
                  hover: { opacity: 1, scale: 1.2 },
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full object-fill absolute top-0 left-0"
              />

              {/* Action Icons */}
              <motion.div
                variants={{
                  rest: { x: "100%", opacity: 0 },
                  hover: { x: 0, opacity: 1 },
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute top-2 right-2 flex flex-col gap-1"
              >
                <button
                  onClick={(e) => {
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
                    setCart((prev) => ({
                      ...prev,
                      [product.id]: true
                    }));
                  }}
                  className={`w-6 h-6 rounded-full flex items-center justify-center shadow transition ${
                    cart[product.id]
                      ? 'bg-amber-800 text-white'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  <LuShoppingCart size={14} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(product);
                  }}
                  className="bg-white w-6 h-6 rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition"
                >
                  {likes.find((item) => item.id === product.id) ? (
                    <FaHeart className="text-red-500" size={14} />
                  ) : (
                    <FaRegHeart size={14} />
                  )}
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/shop/${product.id}`);
                  }}
                  className="bg-white w-6 h-6 rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                >
                  <IoMdSearch size={14} />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    alert("Added to comparison");
                  }}
                  className="bg-white w-6 h-6 rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                >
                  <MdCompareArrows size={14} />
                </button>
              </motion.div>
            </motion.div>

            {/* Product Info */}
            <h1 className="mt-2 text-amber-800 font-bold libertinus-mono-regular">
              {product.name}
            </h1>
            <p className="mt-2">${product.price}</p>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-1">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IoStar
                    key={i}
                    className={i < product.rating ? "text-amber-800" : "text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.rating})</span>
            </div>
          </div>
        ))}
      </Slider>
      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
};

export default Product3;
