import React from 'react'
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { VscAccount } from "react-icons/vsc";
import { FaRegHeart } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";


const BottomBar = () => {
  return (
    <div className='md:hidden cursor-pointer fixed w-full bottom-0 right-0 bg-white flex items-center justify-around py-4 border-t  '>
        <div className='flex flex-col items-center icons-header2'>
            <HiOutlineShoppingBag size={22}/>
            <span className='text-sm'> Shop</span>

        </div>
        <div className='flex flex-col items-center icons-header2'>
            <VscAccount size={22}/>
            <span className='text-sm'> Login/Register</span>

        </div>
        <div className='flex flex-col items-center icons-header2'>
            <IoSearch size={22}/>
            <span className='text-sm'> Search</span>

        </div>
        <div className='flex flex-col items-center icons-header2'>
            <FaRegHeart size={22}/>
            <span className='text-sm'> Whistlist</span>

        </div>
      

    </div>
  )
}

export default BottomBar
