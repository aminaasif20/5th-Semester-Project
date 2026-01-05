import React from 'react'
import LeftBlock from './LeftBlock';
import RightBlock from './RightBlock';

const Blogs = () => {
  return (
    <section className=' w-[100%] overflow-hidden h-[100%] mt-24'>
         <div className='w-full justify-center items-center flex'>
        <div className='relative w-full object-center'>
          <img
          className='w-full h-72 object-cover'
          src="/images/shopHome2.png" alt="" />
        </div>
       <h1 className='absolute bold text-5xl libertinus-mono-regular'>Blog
       </h1>
       <h4 className='absolute mt-32 '>HOME / <span className='text-amber-800'>Blog</span></h4>

      </div>
      <div className='flex flex-row mb-10'>
        <LeftBlock/>
        <RightBlock/>
        </div>


    </section>
  )
}

export default Blogs;
