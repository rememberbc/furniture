import React from 'react'


import img1 from '../../../../public/assets/banner/banner.png'
import { FaSearch } from 'react-icons/fa'

const Banner = () => {
  return (
   <section
  className="h-screen relative bg-cover bg-center text-white "
  style={{
    backgroundImage:
      `url(${img1})`,
  }}
>
 
  <div className="md:pt-48 pt-44 text-center space-y-5 md:w-1/2 mx-auto">
      <h1 className="text-3xl lg:text-3xl font-medium ">
       Make your interior more minimalistic & modern
      </h1>
      <p className='lg:w-1/2 mx-auto'>Turn your room with panto into a lot more minimalist and modern with ease and speed</p>
      
      <div className='relative inline-block'>
        <input type="text" placeholder='Search furniture' className='w-[260px] h-[30px] px-6 py-2 text-white bg-white/25 bg-opacity-25 rounded-full border border-gray-300 focus:outline-none' />
        <div className='absolute right-3 top-1/2 transform -translate-y-1/2 p-2'>
          <FaSearch/>
        </div>
      </div>
    </div>
</section>
  )
}

export default Banner