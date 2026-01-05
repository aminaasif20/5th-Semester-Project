import React from 'react'
import { useParams } from 'react-router-dom'
import { blogsData } from './bog'
const BlogsID = () => {
  const {id}=useParams()
  const blog=blogsData.find((b)=> String(b.id)===id);
  if(!blog){
    return <h2 className='w-[100%] overflow-hidden h-screen text-center text-3xl mt-24 libertinus-mono-regular  text-red-500 '>Blog Not Found</h2>
  }
  return (
    <div className='w-[100%] overflow-hidden h-[100%] mt-24 libertinus-mono-regular mb-5'>
      <div className='mx-16'>
        <img className='p-10 object-cover' src={blog.image}alt={blog.name} />
        <h1 className='my-4 px-9 text-2xl'>{blog.name}</h1>
        <p className='mx-10 '>{blog.discription}</p>
      </div>
    </div>
  )
}

export default BlogsID
