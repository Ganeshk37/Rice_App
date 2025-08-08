import React from 'react'
import Navbar from '../../components/common/Navbar'
import Footer from '../../components/common/Footer'
import HeroSection from './HeroSection'
import RiceProducts from './RiceProducts'
import TopBrandGrid from './TopBrands'
import StatsSection from './StatsSection'




const Home = () => {
  return (
    <div>

      <HeroSection/> 
 <RiceProducts/>
<TopBrandGrid/> 
<StatsSection/> 


    <Footer/>
          
    </div>
  )
}

export default Home
