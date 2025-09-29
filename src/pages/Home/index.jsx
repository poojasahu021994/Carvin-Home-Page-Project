
import Navbar from '../../component/Navbar'
import Hero from '../../component/Hero'
import OurSolutions from '../../component/OurSolutions'
import KeyFeatures from '../../component/KeyFeatures'
import BrandsSwiper from '../../component/BrandsSwiper'
import HelpSection from '../../component/HelpSection'
import Footer from '../../component/Footer'
import Support from '../../component/Support'

const Home = () => {
  return (
    <div className='mt-3 w-full h-full'>
        <Navbar/>
        <Hero/>
        <Support/>
        <OurSolutions/>
        <KeyFeatures/>
        <HelpSection/>
        <BrandsSwiper/>
        <Footer/>
        
    </div>
  )
}

export default Home