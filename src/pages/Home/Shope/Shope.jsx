import React from 'react'
import bannerImg from '../../../../public/assets/banner/banner.png'
import Products from './Products'

const Shope = () => {
  return (
    <section>
           <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      `url(${bannerImg})`,
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-4xl font-bold">Shop Our Product</h1>
    </div>
  </div>
 
</div>
       <Products headline={'what is your product'}/>
    </section>
 
  )
}

export default Shope