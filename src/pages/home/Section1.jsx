import React from 'react'

import { MdOutlineLocalShipping } from "react-icons/md";
import { IoPricetagOutline } from "react-icons/io5";
import { BiSupport } from "react-icons/bi";
import { TbTransferOut } from "react-icons/tb";
import { motion } from "framer-motion";
import { GrNext } from "react-icons/gr";
import { GrPrevious } from "react-icons/gr";
import Slider from 'react-slick';
import '../../App.css'

const PrevArow=({onClick})=>(
    <button
    onClick={onClick}
    className='absolute top-1/2 left-2 z-10 '
    >
        <GrPrevious  size={30}/>
    </button>
)
const NextArrow=({onClick})=>(
    <button
    onClick={onClick}
    className='absolute top-1/2 right-2 z-10 p-2'
    >
        <GrNext size={30} />
    </button>
)

const Section1 = () => {
    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <PrevArow />,
    nextArrow: <NextArrow />,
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
    <section className=" w-full my-10 bg-white py-10">
      <div className="md:flex hidden  flex-wrap justify-around items-center gap-10 px-6">
      {/* Item 1 */}
      <div className="flex flex-col items-center text-center max-w-[200px]">
        <motion.div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-2">
          <MdOutlineLocalShipping size={24}/>
        </motion.div>
        <h4 className="font-bold text-lg libertinus-mono-regular">Free Shipping</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 2 */}
      <div className="flex flex-col items-center text-center max-w-[200px]">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-2">
          <BiSupport size={24}/>
        </div>
        <h4 className="font-bold text-lg libertinus-mono-regular">Online Support</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 3 */}
      <div className="flex flex-col items-center text-center max-w-[200px]">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-2">
          <TbTransferOut size={24}/>
        </div>
        <h4 className="font-bold text-lg libertinus-mono-regular">Money Transfer</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 4 */}
      <div className="flex flex-col items-center text-center max-w-[200px]">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center mb-2">
          <IoPricetagOutline size={24}/>
        </div>
        <h4 className="font-bold text-lg libertinus-mono-regular">Membership</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
        </div>
      </div>

      <Slider
      {...settings}
      className="md:hidden flex  flex-wrap justify-around items-center gap-10 px-6">
      {/* Item 1 */}
      <div className="flex flex-col justify-center  items-center text-center max-w-[400px] h-[100px]">
        <motion.div className="w-20 h-20 rounded-full ml-28  bg-gray-100 flex items-center justify-center mb-2">
          <MdOutlineLocalShipping size={45}/>
        </motion.div>
        <h4 className="font-bold text-2xl libertinus-mono-regular">Free Shipping</h4>
        <p className="text-xs mt-2 text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 2 */}
      <div className="flex flex-col justify-center  items-center text-center max-w-[400px] h-[100px]">
        <div className="w-20 h-20 rounded-full ml-28  bg-gray-100 flex items-center justify-center mb-2">
          <BiSupport size={45}/>
        </div>
        <h4 className="font-bold l-6 text-2xl libertinus-mono-regular">Online Support</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 3 */}
      <div className="flex flex-col justify-center  items-center text-center max-w-[400px] h-[100px]">
        <div className="w-20 h-20 rounded-full ml-28  bg-gray-100 flex items-center justify-center mb-2">
          <TbTransferOut size={45}/>
        </div>
        <h4 className="font-bold text-2xl libertinus-mono-regular">Money Transfer</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
      </div>

      {/* Item 4 */}
      <div className="flex flex-col justify-center  items-center text-center max-w-[400px] h-[100px]">
        <div className="w-20 h-20 rounded-full ml-28  bg-gray-100 flex items-center justify-center mb-2">
          <IoPricetagOutline size={45}/>
        </div>
        <h4 className="font-bold text-2xl libertinus-mono-regular">Membership</h4>
        <p className="text-xs text-gray-600 libertinus-mono-regular">On any purchase over 500$</p>
        </div>
      </Slider>
      <hr className='border-t mt-12 border-gray-300 px-6' />
  </section>
  )
}

export default Section1
