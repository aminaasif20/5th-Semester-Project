import React from 'react'
import '../../../App.css'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Image2 = ({isActive}) => {
  return (
    <section className="flex  flex-col md:flex-row justify-between items-center  px-2 md:px-10 ml-0 py-10 image2 gap-8">
      
      {/* right side (image) - shown on top for mobile */}
      <motion.div 
        className="flex justify-center top-[] md:justify-end md:mr-10 w-full md:w-1/2 order-1 md:order-2"
        initial={{ y: -200, opacity: 0 }}
        animate={isActive?{ y: 0, opacity: 1 }: {}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img
          src="images/chair.png"
          alt="Cloria By Wood"
          className="object-contain w-[250px] sm:w-[350px] md:w-[450px] h-[400px]"
        />
      </motion.div>

      {/* left side (text) - shown below on mobile */}
      <motion.div 
      className="text-center md:text-left md:ml-10 max-w-md order-2 md:order-1"
      initial={{x:-100,opacity:0}}
      animate={isActive? {x:0,opacity:1}:{}}
      transition={{duration:1 , ease:"easeOut"}}
      >
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 libertinus-mono-regular">
          Cloria
          <br /> By Wood
        </h1>
        <p className="text-gray-600 text-sm sm:text-base mb-6 libertinus-mono-regular">
          Soft seats that welcome you home
        </p>
        <Link
          to="/shop"
          className="font-semibold text-black underline underline-offset-4 libertinus-mono-regular"
        >
          Shop Now
        </Link>
      </motion.div>
    </section>
  )
}

export default Image2
