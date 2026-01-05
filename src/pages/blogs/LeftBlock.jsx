
import React, { useState } from 'react'
import { IoSearch } from "react-icons/io5";
const LeftBlock = () => {
    


    

  return (
    <div className='flex flex-col justify-start pl-8 py-10  w-[450px] items-start libertinus-mono-regular'>
      {/* search */}
      <div>
        <p className='text-lg my-4'>Search</p>
        <div className='flex'>
          <input 
        className='relative mb-4 h-8 p-2 text-lg outline-none border border-gray-700'
        placeholder='Search ...'
        type="text" />
        <IoSearch
        className='absolute ml-52 mt-1'
        size={20} />
        </div>

      </div>
        {/* Categories */}
        <div className='flex flex-col justify-start items-start  border-b '>
            <h2 className='text-2xl mb-4'>Categories</h2>

            <div className='flex  flex-row  mb-2' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2  text-gray-500'>Decoration </p>
            </div>
            <div className='flex flex-row mb-2' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2 text-gray-500'>Furniture </p>
            </div>
            <div className='flex flex-row mb-2' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2 text-gray-500'>Home Decor </p>
            </div>
            <div className='flex flex-row mb-2' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2 text-gray-500'>Lighting </p>
            </div>
            <div className='flex flex-row mb-2' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2 text-gray-500'>New Arrivals </p>
            </div>
            <div className='flex flex-row mb-8' >
                <input 
                className='w-3.5 mt-1.5 h-3.5'
            // checked='checked'
            type='checkbox'/>
            <p className='ml-2 text-gray-500'>TableWare </p>
            </div>
           
        </div>
        
        
        {/* Color */}
        <div></div>
        
        {/* Feature Product */}
        <div className="mt-4">
      <p className="text-lg font-semibold">Feature Product</p>
      <div className="flex flex-col space-y-4">
    
    {/* Product 1 */}
    <div className="flex mt-5 flex-row items-center">
      <div className="w-18 h-24 bg-[rgb(228,228,228)] p-2 flex justify-center items-center">
        <img className="w-14 h-14 object-contain" src="/images/chair.png" alt="chair" />
      </div>
      <div className="font-light text-gray-600 ml-4">
        <p>Roberta Side Table</p>
        <span className="text-amber-800">$50.0</span>
      </div>
    </div>

    {/* Product 2 */}
    <div className="flex flex-row items-center">
      <div className="w-18 h-24  flex justify-center items-center">
        <img className="object-contain w-18 h-24" src="/images/daumiller-dining-armchair-3.jpg" alt="chair" />
      </div>
      <div className="font-light text-gray-600 ml-4">
        <p>Roberta Side Table</p>
        <span className="text-amber-800">$50.0</span>
      </div>
    </div>

    {/* Product 3 */}
    <div className="flex flex-row items-center">
      <div className="w-18 h-24  flex justify-center items-center">
        <img className="w-18 h-24 object-contain" src="/images/petit-3-chair-4.jpg" alt="chair" />
      </div>
      <div className="font-light text-gray-600 ml-4">
        <p>Roberta Side Table</p>
        <span className="text-amber-800">$50.0</span>
      </div>
    </div>

  </div>
</div>

    </div>
  )
}

export default LeftBlock
