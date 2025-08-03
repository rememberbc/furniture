import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';

import img1 from '../../../assets/assets/banner/testimonial1.png'
import img4 from '../../../assets/assets/banner/testimonial1.png'
import img2 from '../../../assets/assets/banner/testimonial2.png'
import img5 from '../../../assets/assets/banner/testimonial2.png'
import img3 from '../../../assets/assets/banner/testimonial3.png'
import img6 from '../../../assets/assets/banner/testimonial3.png'


const Testimonials = () => {
  return (
     <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper mt-8"
      >
       
        <SwiperSlide>
            <img src={img1} alt="" />
        
        </SwiperSlide>
        <SwiperSlide>
            <img src={img2} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={img3} alt="" />
            
        </SwiperSlide>
        <SwiperSlide>
            <img src={img4} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={img5} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={img6} alt="" />
            
        </SwiperSlide>
       
      </Swiper>
  )
}

export default Testimonials