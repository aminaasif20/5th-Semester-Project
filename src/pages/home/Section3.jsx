import React, { useMemo, useState } from 'react'
import Slider from "react-slick"
import { products2 } from '../product/product'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { GrNext, GrPrevious } from "react-icons/gr";
import { useCart } from '../../context/CartContext'
import '../../App.css'

const PrevArow = ({ onClick }) => (
  <button
    onClick={onClick}
    className='absolute top-1/2 left-[-20px] z-10 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-all'
    aria-label="Previous slide"
  >
    <GrPrevious size={20} />
  </button>
)

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className='absolute top-1/2 right-[-20px] z-10 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-all'
    aria-label="Next slide"
  >
    <GrNext size={20} />
  </button>
)

const Section3 = () => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const totalPrice = useMemo(() => {
    return products2.reduce((sum, product) => sum + product.price, 0).toFixed(2);
  }, []);

  const handleAddToCart = () => {
    products2.forEach(product => {
      addToCart(product);
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevArow />,
    nextArrow: <NextArrow />,
    appendDots: dots => (
      <div className="bottom-[-30px]">
        <ul className="flex justify-center space-x-2">{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <div className="w-3 h-3 rounded-full border border-gray-400 bg-gray-200 opacity-50 hover:opacity-100 transition-all active-dot:bg-black" />
    )
  };

  return (
    <section className='flex flex-col md:flex-row w-full min-h-[600px] md:h-[750px] bg-gray-100 mt-10 mb-10 overflow-hidden'>
      
      {/* Left Side Image */}
      <div className='w-full md:w-1/2 p-4 md:p-10 flex flex-col justify-center items-center'>
        <h1 className='md:hidden self-start mb-6 text-2xl font-bold libertinus-mono-regular px-4 leading-tight'>
          We'll Make Your Bedroom <br /> Dreams A Reality
        </h1>
        <div className="w-full h-full max-h-[400px] md:max-h-none">
          <img
            className='w-full h-full object-cover rounded-sm shadow-lg'
            src="/images/lookbook-1.jpg" 
            alt="Bedroom inspiration" 
          />
        </div>
      </div>

      {/* Right Side Content */}
      <div className='w-full md:w-1/2 flex flex-col justify-center p-6 md:p-12 md:pr-20'>
        <div className="hidden md:block mb-8">
          <p className='text-xs md:text-sm font-bold libertinus-mono-regular text-amber-900 tracking-widest uppercase mb-2'>BUNDLE & SAVE</p>
          <h2 className='text-3xl md:text-4xl font-bold libertinus-mono-regular leading-tight'> 
            We'll Make Your Bedroom <br /> Dreams A Reality
          </h2>
        </div>

        {/* Desktop Product List */}
        <div className='hidden md:flex flex-col space-y-4 mb-8'>
          {products2.map((product) => (
            <div key={product.id} className='group'>
              <div className='flex items-center space-x-6 py-4'>
                <div className="w-20 h-20 flex-shrink-0 overflow-hidden rounded shadow-sm">
                  <img
                    className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-110'
                    src={product.image} 
                    alt={product.name} 
                  />
                </div>
                <div className="flex justify-between items-center w-full">
                  <p className="text-lg font-medium text-gray-800">{product.name}</p>
                  <p className="text-lg font-bold text-amber-900">${product.price.toFixed(2)}</p>
                </div>
              </div>
              <hr className="border-t border-gray-300" />
            </div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden w-full px-8 mb-12 relative">
          <Slider {...settings}>
            {products2.map((product) => (
              <div key={product.id} className="outline-none">
                <div className='flex flex-col items-center p-4 bg-white/50 rounded-lg shadow-sm'>
                  <div className='w-full h-48 mb-4 overflow-hidden rounded'>
                    <img               
                      className="w-full h-full object-cover"
                      src={product.image}
                      alt={product.name}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-medium text-gray-800 mb-1">{product.name}</p>
                    <p className="text-xl font-bold text-amber-900">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={handleAddToCart}
          className={`w-full py-4 text-white font-bold tracking-widest transition-colors duration-300 flex justify-center items-center gap-4 group ${added ? 'bg-amber-700' : 'bg-black hover:bg-amber-900'}`}
        > 
          <span>{added ? 'ADDED!' : 'ADD TO CART'}</span>
          <span className="w-px h-4 bg-gray-500 group-hover:bg-gray-400"></span>
          <span>${totalPrice}</span>
        </button>
      </div>

    </section>
  )
}

export default Section3;