import React from 'react'
import '../../App.css'
import { FaPlay } from "react-icons/fa";

const Section4 = () => {
  const playVideo = () => {
    window.open("https://www.youtube.com/watch?v=YOUR_VIDEO_ID", "_blank");
  };

  return (
    <div className="relative bg-[rgb(232,220,204)] w-full h-[450px] sm:h-[550px] mt-5 mb-10">
      <div className="flex flex-row justify-start py-4">
        
        {/* Left Text Content */}
        <div className="flex flex-col md:mt-20 mx-20 md:ml-36 mr-36 justify-center items-center">
          <p className="text-sm font-bold libertinus-mono-regular">DESIGN FOR LIFE</p>
          <h1 className="text-5xl my-4 font-bold libertinus-mono-regular">
            Conviction & Purpose
          </h1>
          <p className="text-xs mb-8 text-gray-600">
            we believe life's moments are a legacy & we exist to ensure they live on
          </p>
          <button className="border text-black border-gray-600 p-4 hover:bg-amber-700 hover:text-white transition-all">
            Discover Now
          </button>
        </div>

        {/* Right Side Images + Circle Text + Play */}
        <div className="flex justify-center items-center h-[350px] w-80 relative mr-3">
          {/* Background images */}
          <img
            className="absolute right-0 top-12 w-full h-full object-cover "
            src="/images/bg2.webp"
            alt="bg2"
          />
          <img
            className="relative right-24 top-20 md:top-28 w-full h-64 md:h-full object-cover"
            src="/images/bg1.avif"
            alt="bg1"
          />

          {/* Circular Rotating Text + Play Button */}
          <div className="absolute top-40 hidden mr-48 md:flex items-center justify-center">
            <div className="relative w-[250px] h-[250px] flex items-center justify-center">
              
              {/* SVG Circular Text */}
              <svg
                viewBox="-0 -0 300 300"
                className="absolute w-full h-full animate-[spin_12s_linear_infinite]"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 150, 150
                       m -50, 0
                       a 50,50 0 1,1 100,0
                       a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <text
                  className="uppercase bg-white text-[14px] tracking-[4px]"
                  
                >
                  <textPath 
                  href="#circlePath" startOffset="0%">
                    FURNITURE • MODERN • 2025 • 
                  </textPath>
                </text>
              </svg>

              {/* Play Button */}
              <button
                onClick={playVideo}
                className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-lg z-10"
              >
                <FaPlay size={30} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Section4;
