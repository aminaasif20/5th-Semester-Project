import React from 'react'
import { blogsData } from './bog.js'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiArrowRight, FiCalendar, FiUser, FiTag } from 'react-icons/fi'

const RightBlock = () => {
  const navigate = useNavigate();
  
  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  // Card animation variants
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.05)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    tap: { scale: 0.98 }
  }

  // Image animation variants
  const imageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.4
      }
    }
  }

  // Text reveal animation
  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  // Button animation variants
  const buttonVariants = {
    hover: {
      scale: 1.05,
      x: 5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.95 }
  }

  // Floating animation for decorative elements
  const floatVariants = {
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <div className='w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 md:px-8'>
      {/* Animated background elements */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none z-0'>
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className='absolute w-64 h-64 bg-gradient-to-r from-amber-200/20 to-amber-100/10 rounded-full blur-3xl'
            style={{
              top: `${30 + i * 20}%`,
              left: `${10 + i * 30}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className='relative z-10'>
        {/* Header with animation */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='text-center mb-16'
        >
          <h2 className='text-5xl font-bold bg-gradient-to-r from-amber-700 via-amber-600 to-amber-500 bg-clip-text text-transparent mb-4'>
            Featured Articles
          </h2>
          <motion.div
            className='h-1 w-32 bg-gradient-to-r from-amber-500 to-amber-300 mx-auto rounded-full'
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 max-w-7xl mx-auto'
        >
          {blogsData.map((blog, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              whileHover="hover"
              whileTap="tap"
              className='group relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-200/50 shadow-lg hover:shadow-2xl transition-shadow duration-300'
              style={{
                perspective: "1000px"
              }}
            >
              {/* Glow effect on hover */}
              <div className='absolute inset-0 bg-gradient-to-br from-amber-500/0 via-amber-400/0 to-amber-300/0 group-hover:from-amber-500/5 group-hover:via-amber-400/10 group-hover:to-amber-300/5 transition-all duration-500' />
              
              {/* Corner accents */}
              <div className='absolute top-0 left-0 w-16 h-16 overflow-hidden'>
                <div className='absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-300 opacity-20 group-hover:opacity-30 transition-opacity duration-300' />
              </div>

              <div className='p-6'>
                {/* Image with overlay */}
                <div className='relative overflow-hidden rounded-xl mb-6'>
                  <motion.div
                    variants={imageVariants}
                    className='relative h-48 w-full'
                  >
                    <motion.img
                      className='w-full h-full object-cover'
                      src={blog.image}
                      alt={blog.name}
                      whileHover="hover"
                    />
                    {/* Image overlay gradient */}
                    <div className='absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
                    
                    {/* Date badge */}
                    <motion.div
                      variants={floatVariants}
                      animate="float"
                      className='absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md'
                    >
                      <div className='flex items-center gap-2 text-sm text-gray-700'>
                        <FiCalendar className='text-amber-600' />
                        <span>Jun 2024</span>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Category tag */}
                <motion.div
                  variants={textVariants}
                  className='inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-gradient-to-r from-amber-100 to-amber-50 rounded-full border border-amber-200'
                >
                  <FiTag className='text-amber-600' />
                  <span className='text-sm font-medium text-amber-700'>
                    Technology
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h4
                  variants={textVariants}
                  className='text-2xl font-bold text-gray-800 mb-3 group-hover:text-amber-700 transition-colors duration-300 line-clamp-2'
                >
                  {blog.name}
                </motion.h4>

                {/* Meta info */}
                <motion.div
                  variants={textVariants}
                  className='flex items-center gap-4 mb-4 text-sm text-gray-500'
                >
                  <div className='flex items-center gap-2'>
                    <FiUser className='text-amber-500' />
                    <span>John Doe</span>
                  </div>
                  <div className='h-4 w-px bg-gray-300' />
                  <span>5 min read</span>
                </motion.div>

                {/* Description */}
                <motion.p
                  variants={textVariants}
                  className='text-gray-600 mb-6 line-clamp-3 leading-relaxed'
                >
                  {blog.discription.slice(0, 120)}...
                </motion.p>

                {/* Button with icon animation */}
                <motion.button
                  onClick={() => navigate(`/blog/${blog.id}`)}
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className='group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-medium rounded-xl overflow-hidden shadow-lg hover:shadow-amber-500/25 transition-all duration-300'
                >
                  {/* Button background effect */}
                  <div className='absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                  
                  <span className='relative z-10'>Read More</span>
                  <motion.div
                    className='relative z-10'
                    animate={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <FiArrowRight className='text-xl' />
                  </motion.div>
                  
                  {/* Ripple effect */}
                  <div className='absolute inset-0 overflow-hidden rounded-xl'>
                    <div className='absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000' />
                  </div>
                </motion.button>
              </div>

              {/* Bottom accent line */}
              <motion.div
                className='absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500'
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              />
            </motion.article>
          ))}
        </motion.div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className='text-center mt-16'
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='px-10 py-4 border-2 border-amber-500 text-amber-600 font-semibold rounded-xl hover:bg-gradient-to-r hover:from-amber-500 hover:to-amber-400 hover:text-white hover:border-transparent transition-all duration-300 shadow-lg hover:shadow-amber-500/25'
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default RightBlock