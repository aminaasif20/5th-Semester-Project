import React, { useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image1 from "./Image1";
import Image2 from "./Image2";
import Image3 from "./Image3";




export default function App() {
  const settings = {
  dots: true,
  infinite: true,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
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
    ),
  afterChange: (current)=> setActiveSlide(current)
  };
  const [activeSlide,setActiveSlide]=useState(0);

  return (
    <div className="w-full overflow-hidden mb-12">
      <Slider {...settings}>
        <div><Image1 isActive={activeSlide===0} /></div>
        <div><Image2 isActive={activeSlide===1}/></div>
        <div><Image3 isActive={activeSlide===2}/></div>
      </Slider>
    </div>
  );
}
