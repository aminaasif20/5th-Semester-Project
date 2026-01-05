import React from 'react'
import '../../App.css'
import { Banner } from '../product/product';
import { GiWoodCabin } from "react-icons/gi";

const BannerScroll = () => {
  return (
    <div>
      <hr className="border-t mt-12 border-gray-300 px-6" />
      <div className=" overflow-hidden whitespace-nowrap border-y py-12 bg-white">
        <div className="inline-block animate-marquee">
          {Banner.map((text) => (
            <span key={text.id} className="mx-10 font-bold text-lg libertinus-mono-regular">
                
              {text.content} 
              
            </span>
    
            
          ))}
          {Banner.map((text) => (
            <span key={text.id} className="mx-10 font-bold text-lg libertinus-mono-regular">
                
              {text.content} 
              
            </span>
    
            
          ))}
        </div>
      </div>
      
    </div>
  )
}

export default BannerScroll
