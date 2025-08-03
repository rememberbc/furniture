import React from 'react'
import img1 from '../../../assets/assets/banner/expricences.png'
import btnIcon from '../../../assets/assets/banner/button-icon.png'

const Expriences = () => {
  return (
    <div className="card lg:card-side bg-base-200 shadow-sm mt-8">
  <figure>
    <img className='ml-20'
      src={img1}
      alt="Album" />
  </figure>
  <div className="ml-8 mt-30">
    <p className='text-yellow-600 pt-32 pb-4'>EXPERIENCES</p>
    <h3 className='text-4xl font-bold pb-3'>We Provide You The Best Experiences</h3>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br/>
         Temporibus praesentium commodi reprehenderit,<br/>
          mollitia aperiam quia incidunt ad explicabo..... </p>
           <button
                
                  className='text-sm text-primary flex gap-2 pt-4'>View All
                <img src={btnIcon} alt="" />
                 </button>
    
  </div>
</div>
  )
}

export default Expriences