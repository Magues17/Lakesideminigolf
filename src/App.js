// App.js
import { Element } from 'react-scroll'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Snowcones from './Components/Snow/snowcones'
import Title from './Components/Title/Title'
import CoverFlowCarousel from './Components/Carousel/CoverFlowCarousel'
import Booking from './Components/Booking/booking'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import FloatingBar from './Components/FloatingBar/FloatingBar'
import Footer from './Components/Footer/Footer'
import Terms from './Components/Policy/Terms'

const App = () => (
  <>
    <Navbar />

    <Element name="hero">
      <Hero />
    </Element>

    <Element name="snowcones">
      <Snowcones />
    </Element>

    <Element name="gallery">
      <Title subTitle="" title="Gallery & Special Events" />
      <div className="split-panel">
        <div className="panel panel--left">
          <CoverFlowCarousel />
        </div>
        <div className="panel panel--right">
          <Booking />
        </div>
      </div>
    </Element>

    <Element name="about">
      <About />
    </Element>

    <Element name="contact">
      <Contact />
    </Element>
      
    <FloatingBar />
    
    <Footer />
  </>
)
export default App
