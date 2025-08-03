import React, { useState } from 'react'
import ProductCart from './ProductCart'
import { products } from './../../../utils/Products';
import btnIcon from '../../../assets/assets/banner/button-icon.png'




const Products = ({headline}) => {
    const categories=["Chair","Beds","Sofa","Lamp"]
    const [selectedCategory, setSelectedCategory] = useState("Chair");
    const [visibleProducts, setVisibleProducts] = useState(4)
     const filteredProducts = products.filter((product) => product.category === selectedCategory)

     const loadMoreProducts =()=>{
        setVisibleProducts((prev)=>prev + 4)
    }
  return (
        <div>
            <div>
            <h3 className='text-4xl font-bold text-center my-8'>{headline}</h3>
            {/*Catagory*/}

            <div className='bg-[#EEEEEE] text-center items-center justify-center mx-auto h-12 w-3/12'>
             <div className='flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4'>
                {
                    categories.map((category)=>(
                        <button onClick={()=>{
                            setSelectedCategory(category);
                            setVisibleProducts(4)
                        }} key={category}  className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-primary hover:text-white ${selectedCategory === category ? 'bg-white text-primary': 'text-secondary'}`}>{category}</button>
                    ))
                }
             </div>

            </div>

            {/*product*/}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-[1200px] mx-auto gap-6 mt-6'>
                {
                    filteredProducts.slice(0,visibleProducts).map((product,index)=>(
                        <ProductCart key={index} product={product}/>
                    ))
                }
            </div>
            {/* load more button */}
            {
                visibleProducts <filteredProducts.length && (
                    <div className='text-center items-center justify-center flex mt-8 font-semibold'>
                        <button 
                        onClick={loadMoreProducts}
                         className='text-sm text-primary flex gap-2 '>View All
                           <img src={btnIcon} alt="" />
                        </button>
                    </div>
                )
            }
           </div>
        </div>
  )
}

export default Products