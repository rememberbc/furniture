import React from 'react'
import Button from './../Button/Button';

const Choosing = () => {
  return (
    
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 bg-slate-100 pt-8 pb-6  gap-4'>
          <div className='bg-slate-400 border rounded-2xl hover:border-green-500 pt-5 bg-opacity-25 ml-12'>
            <h3 className='text-center text-2xl pb-2'>Luxury Facilities</h3>
            <p className='ml-3'>The advantage of hiring a workspace with us is that gives you comfortable service and all around facilities</p>
            <p className="ml-3 mt-2 mb-4"><Button /></p>
        </div>
        <div className='bg-slate-400 border rounded-2xl hover:border-green-500 pt-5 bg-opacity-25'>
            <h3 className='text-center text-2xl pb-2'>Affordable Price</h3>
            <p className='ml-3'>The advantage of hiring a workspace with us is that gives you comfortable service and all around facilities</p>
            <p className="ml-3 mt-2 mb-4"><Button /></p>
        </div>
        <div className='bg-slate-400 border rounded-2xl hover:border-green-500 pt-5 bg-opacity-25'>
            <h3 className='text-center text-2xl pb-2'>Many Choice</h3>
            <p className='ml-3'>The advantage of hiring a workspace with us is that gives you comfortable service and all around facilities</p>
            <p className="ml-3 mt-2 mb-4"><Button /></p>
        </div>
        <div className='bg-slate-400 border rounded-2xl hover:border-green-500 pt-5 bg-opacity-25 mr-12'>
            <h3 className='text-center text-2xl pb-2'>Great Product</h3>
            <p className='ml-3'>The advantage of hiring a workspace with us is that gives you comfortable service and all around facilities</p>
            <p className="ml-3 mt-2 mb-4"><Button /></p>
        </div>
    </div>
        

  )
}

export default Choosing