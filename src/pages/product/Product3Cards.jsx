import React, { useState } from 'react';
import { product3 } from './product.js';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { GrPrevious, GrNext } from "react-icons/gr";
import { IoStar } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { MdCompareArrows } from "react-icons/md";
import { IoShareSocialOutline, IoTimeOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { useCart } from '../../context/CartContext';
import { useLikes } from '../../context/LikesContext';
import { useAuth } from '../../context/AuthContext';
import Login from '../login/Login';

// Prev Button
const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow p-2 hover:bg-gray-200"
  >
    <GrPrevious size={24} />
  </button>
);

// Next Button
const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow p-2 hover:bg-gray-200"
  >
    <GrNext size={24} />
  </button>
);

// Image Zoom Component
const ZoomImage = ({ src, alt }) => {
  const [backgroundPos, setBackgroundPos] = useState("center");

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setBackgroundPos(`${x}% ${y}%`);
  };

  return (
    <div
      className="w-full h-[400px] bg-no-repeat bg-contain hover:bg-[length:200%] transition-all duration-200 border rounded"
      style={{
        backgroundImage: `url(${src})`,
        backgroundPosition: backgroundPos,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setBackgroundPos("center")}
      aria-label={alt}
    />
  );
};

const Product3Cards = () => {
  const [count, setCount] = useState(1);
  const [loginOpen, setLoginOpen] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleLike, likes } = useLikes();
  const { user } = useAuth();
  const blog = product3.find((p) => p.id === parseInt(id)); 


  if (!blog) {
    return (
      <h2 className="w-[100%] overflow-hidden h-screen text-center text-3xl mt-24 text-red-500">
        Item Not Found
      </h2>
    );
  }

  const handleIncrement = () => setCount((pre) => pre + 1);
  const handleDecrement = () => count > 1 && setCount((pre) => pre - 1);

  const settings = {
    // dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    customPaging: () => (
      <div className="w-3 h-3 rounded-full border border-gray-400 bg-gray-200 opacity-50 hover:opacity-100 transition-all" />
    ),
  };

  return (
    <section className="w-full overflow-hidden min-h-screen mt-24 px-4">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center md:items-start p-4 relative">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-4 md:mr-4">
            <img className="w-24 h-24 object-cover border" src={blog.image} alt={blog.name} />
            <img className="w-24 h-24 object-cover border" src={blog.hoverImage} alt={blog.name} />
          </div>

          {/* Main Slider */}
          <Slider {...settings} className="w-full md:w-[400px]">
            <ZoomImage src={blog.image} alt={blog.name} />
            <ZoomImage src={blog.hoverImage} alt={blog.name} />
          </Slider>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 flex flex-col mt-4 md:mt-0">
          {/* Rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <IoStar
                key={i}
                className={i < blog.rating ? "text-amber-800" : "text-gray-300"}
              />
            ))}
            <span className="text-sm text-gray-800">({blog.rating} reviews)</span>
          </div>

          {/* Name & Price */}
          <h2 className="text-2xl md:text-3xl font-semibold mt-2">{blog.name}</h2>
          <p className="text-amber-800 text-lg md:text-xl pb-3">${blog.price}</p>
          <p className="border-t pt-4 text-gray-600">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
          </p>

          {/* Sizes */}
          <div className="my-5">
            <p className="mb-2">Size:</p>
            <div className="flex gap-2">
              {["L", "M", "S"].map((size) => (
                <button
                  key={size}
                  className="w-10 h-10 border hover:border-black"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center border">
              <button
                onClick={handleDecrement}
                className="px-4 py-2 text-2xl font-bold hover:bg-gray-200"
              >
                -
              </button>
              <span className="px-4">{count}</span>
              <button
                onClick={handleIncrement}
                className="px-4 py-2 text-2xl font-bold hover:bg-gray-200"
              >
                +
              </button>
            </div>

            <button 
              className="w-full sm:w-64 h-12 bg-gray-500 text-white"
              onClick={() => {
                if (!user) {
                  setLoginOpen(true);
                  return;
                }
                addToCart({
                  id: blog.id,
                  name: blog.name,
                  price: blog.price,
                  image: blog.image,
                  qty: count
                });
              }}
            >
              Add To Cart
            </button>
          </div>

          {/* Buy Now */}
          <button 
            onClick={() => {
              if (!user) {
                setLoginOpen(true);
                return;
              }
              addToCart({
                id: blog.id,
                name: blog.name,
                price: blog.price,
                image: blog.image,
                qty: count
              });
              navigate("/checkout");
            }}
            className="w-full md:w-[400px] h-12 border-2 border-amber-800 hover:bg-amber-800 hover:text-white my-3 text-amber-800 font-semibold transition"
          >
            Buy Now
          </button>

          {/* Wishlist / Compare / Share */}
          <div className="flex flex-wrap gap-4 mt-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  toggleLike({ id: blog.id, name: blog.name, price: blog.price, image: blog.image });
                  navigate('/likes');
                }}
                className={`w-10 h-10 flex justify-center items-center border rounded-full hover:bg-amber-800 hover:text-white ${likes.find(l => l.id === blog.id) ? 'bg-amber-800 text-white' : ''}`}
              >
                <CiHeart size={22} />
              </button>
              <p>Add to wishlist</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 flex justify-center items-center border rounded-full hover:bg-amber-800 hover:text-white">
                <MdCompareArrows size={22} />
              </button>
              <p>Compare</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 flex justify-center items-center border rounded-full hover:bg-amber-800 hover:text-white">
                <IoShareSocialOutline size={22} />
              </button>
              <p>Share</p>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-gray-300 h-36 mt-6 mb-5 rounded flex flex-col justify-center items-center">
            <img src="/images/payment-product.png" alt="payment" className="w-40" />
            <p className="font-light text-center mt-4">Guaranteed Checkout</p>
          </div>

          {/* Shipping Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CiDeliveryTruck size={24} />
              <p className="text-gray-600">Free worldwide shipping on all orders over $100</p>
            </div>
            <div className="flex items-center gap-2">
              <IoTimeOutline size={24} />
              <p className="text-gray-600">
                Delivers in: 3-7 Working Days{" "}
                <span className="font-bold underline cursor-pointer hover:text-amber-800">
                  Shipping & Return
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Login isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </section>
  );
};

export default Product3Cards;
