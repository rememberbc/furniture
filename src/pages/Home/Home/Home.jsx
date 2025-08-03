import React from 'react'
import Banner from '../Banner/Banner'
import Choosing from '../../../components/Choosing/Choosing'
import Products from '../Shope/Products'
import Expriences from '../Expriences/Expriences'
import Material from '../Material/Material'
import Testimonials from '../Tastemonials/Testimonials'
import Table from '../../../components/Table/Table'



const Home = () => {
  return (
    <div>
        <Banner/>
        <Choosing/>
        <Products headline="Best Selling Product"/>
        <Expriences/>
        <Material/>
        <Testimonials/>
        <Table/>

    </div>
  
  )
}

export default Home