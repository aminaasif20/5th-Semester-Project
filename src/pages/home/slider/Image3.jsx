import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Image3 = ({isActive}) => {
  return (
    <section className="flex flex-col md:flex-row px-6 md:px-10 justify-center md:justify-start overflow-hidden items-center image1 bg-[#f3f7fa] gap-y-10 md:gap-x-20 py-10">
      {/* Wrapper */}
      <div className="flex flex-col md:flex-row flex-1 justify-center items-center gap-8">
        {/* Left small image */}

        <motion.div 
        className="hidden md:flex justify-start"
        initial={{ y: -200, opacity: 0 }}
        animate={isActive?{ y: 0, opacity: 1 }: {}}
        transition={{ duration: 1, ease: "easeOut" }}
        >
        <img
          className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px]"
          src="images/decor-1.png"
          alt="decor"
        />
      </motion.div>


        {/* Animated Text Section */}
        <motion.div
          className="max-w-md text-center md:text-left p-4 md:p-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 libertinus-mono-regular"
            initial={{ x: -100, opacity: 0 }}
            animate={isActive?{ x: 0, opacity: 1 }:{}}
            transition={{ duration: 1 }}
          >
            Unique <br /> Tea Sets
          </motion.h2>

          <motion.p
            className="text-xs sm:text-sm md:text-base mb-4 text-gray-600"
            initial={{ x: -100, opacity: 0 }}
            animate={isActive?{ x: 0, opacity: 1 }:{}}
            transition={{ duration: 1.2 }}
          >
            Soft seats that welcome you home
          </motion.p>

          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.4 }}
          >
            <Link
              className="text-sm sm:text-base underline"
              to="/shop"
            >
              Shop Now
            </Link>
          </motion.div>
        </motion.div>

        {/* Animated Large Image Section */}
        <motion.div
          className="md:flex justify-start "
          initial={{ x: 200, opacity: 0 }}
          animate={isActive?{ x: 0, opacity: 1 }:{}}
          transition={{ duration: 1 }}
        >
          <img
            className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] mt-6 md:mt-10"
            src="images/decor-2.png"
            alt="decor"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Image3;
