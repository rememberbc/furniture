import React from 'react'
import btnIcon from '../../../assets/assets/banner/button-icon.png'
import img2 from '../../../assets/assets/banner/material1.png'
import img3 from '../../../assets/assets/banner/material2.png'
import img4 from '../../../assets/assets/banner/material3.png'

const Material = () => {
  return (
    <div className="card lg:card-side bg-base-200 shadow-sm mt-8">
    
     <div className="ml-20 mt-30 w-[500px]">
       <p className='text-yellow-600 pt-32 pb-4'>MATERIALS</p>
       <h3 className='text-4xl font-bold pb-3'>We Provide You The Best Experiences</h3>
       <p>You do not have to worry about the result bexause all of these<br/>
       interoirs are made by people who are professionals in their fields<br/>
       materials ..... </p>
              <button
                   
                     className='text-sm text-primary flex gap-2 pt-4'>View All
                   <img src={btnIcon} alt="" />
                    </button>
     </div>
     <div className='flex'>
        <div>
            <img className='pt-8' src={img2} alt="" />
            <img src={img3} alt="" />
        </div>
        <div>
            <img src={img4} alt="" />
        </div>
     </div>
   </div>
  )
}

export default Material