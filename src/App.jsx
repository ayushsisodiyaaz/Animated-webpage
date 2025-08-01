import React from 'react'
import Navbar from './components/Navbar'
import LandingPage from './components/LandingPage'
import Marquee from './components/Marquee'
import About from './components/About'
import Eyeeffect from './components/Eyeeffect'
import { Featured } from './components/Featured'
import { Footer } from './components/Footer'
import LocomotiveScroll from 'locomotive-scroll';

function App() {

  const locomotiveScroll = new LocomotiveScroll();
  return (
    <div className="min-h-screen w-full text-white bg-zinc-900">
      <Navbar/>
      <LandingPage/>
      <Marquee/>
      <About/>
      <Eyeeffect/>
      {/* <Featured/> */}
      <Footer/>
    </div>
  )
}

export default App
