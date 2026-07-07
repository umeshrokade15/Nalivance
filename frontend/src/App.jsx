import './App.css'
import Navbar from './Components/navbar'
import Footer from './Components/footer'
import Services from './Components/services'
import Methodology from './Components/methodology'
import Contact from './Components/contact'
import Portfolio from './Components/portfolio'
import About from './Components/about'
import Hero from "./Components/Hero/hero"

function App() {
  
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Methodology />
      <About />
      <Contact />
      <Footer />
    </>
  )
}

export default App
