import React from 'react'
import btnIcon from '../../../public/assets/banner/button-icon.png'

const Button = () => {
  return (
   <div>
        <button className='text-sm text-primary'>More Info 
            <img src={btnIcon} alt="" />
        </button>
   </div>
  )
}

export default Button