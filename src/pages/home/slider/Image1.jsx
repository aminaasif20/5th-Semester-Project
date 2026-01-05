import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Image1 = ({isActive}) => {
  return (
    <section className="flex ml-0  flex-col md:flex-row px-2 md:px-5 justify-center md:justify-start overflow-hidden items-center image1 bg-[#f3f7fa] gap-y-10 md:gap-x-16 py-4">
      
      {/* Right image (lamp) - on top for mobile */}
      <div className="relative flex justify-center w-full md:w-1/2 order-1 md:order-2">
        <div className="w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full bg-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

        <motion.div
          className="relative mx-5 flex justify-center items-start h-[500px] md:h-[600px]"
          initial={{ y: -200, opacity: 0 }}
          animate={isActive?{ y: 0, opacity: 1 }: {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img
            src="images/lamp.png"
            alt="Lamp"
            className="relative w-[300px] h-[500px] md:w-[700px] md:h-[600px] z-10"
          />
        </motion.div>
      </div>

      {/* Left content (text) - below image on mobile */}
      <motion.div
        className="max-w-md ml-3 text-center md:text-left order-2 md:order-1"
        initial={{ x: 90, opacity: 0 }}
        animate={isActive?{ x: 0, opacity: 1 }:{}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-4 libertinus-mono-regular">
          Duo Floor
          <br /> Lamp
        </h1>
        <p className="text-gray-600 text-sm md:text-base mb-6 libertinus-mono-regular">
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
  );
};

export default Image1;
