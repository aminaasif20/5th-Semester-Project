import React from 'react'

const Section2 = () => {
  return (
    <div className="relative w-full h-[500px] sm:h-[600px] mt-10 mb-10">
      {/* Background Image */}
      <img
        src="/images/image2.png"
        alt=""
        className="w-full h-full object-cover"
      />

      {/* Text Overlay */}
      <div className="absolute ml-2 inset-0 flex flex-col justify-center sm:justify-start sm:top-1/4  sm:ml-2 sm:px-20 gap-4">
        <p className="text-white text-lg sm:text-2xl libertinus-mono-regular">
          BY SILO—COPENHAGEN
        </p>

        <h1 className="text-white text-3xl sm:text-5xl my-2 sm:my-4 libertinus-mono-regular leading-snug sm:leading-tight">
          Up to 20% Select
          <br />
          tables & chairs items
        </h1>

        <p className="text-white text-base sm:text-2xl libertinus-mono-regular">
          Designed to last - shop from our catalogue
        </p>

        <button className="bg-white text-black w-32 h-12 sm:w-44 sm:h-16 hover:bg-amber-700 hover:text-white py-2 px-4 transition-all duration-300 libertinus-mono-regular mt-4 sm:ml-20">
          Shop Now
        </button>
      </div>
    </div>
  )
}

export default Section2
