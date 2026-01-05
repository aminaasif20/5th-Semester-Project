import React from 'react'
import { MdOutlineMailOutline } from "react-icons/md";
import { IoArrowForward } from "react-icons/io5";


const Section4 = () => {
  return (
    <div className='flex pt-8 justify-start items-center flex-col m-10'>
      <h1 className='text-2xl text-center libertinus-mono-regular mt-5'>Sign Up For New Stories And <br />Personal Offers. </h1>
      <p className='text-center text-gray-500 my-3 text-xs'>Subscribe to get notified about new stories, news and personal offers.</p>
      <div className='flex border  border-gray-400 flex-row md:w-96 justify-around items-center h-12 px-2 '>
        <MdOutlineMailOutline size={24} />
        <input 
        className='md:w-[75%] px-2 focus:outline-none text-lg'
        type="text" placeholder='Email address...' />
        <button
      
        ><IoArrowForward size={24} /></button>
      </div>

    </div>
  )
}

export default Section4
