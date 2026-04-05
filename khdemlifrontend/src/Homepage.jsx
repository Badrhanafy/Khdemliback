import React from 'react'
import Navbar from './components/Navbar'
import Hero from './homepage/Hero'
import Features from './homepage/Features'
import Map from './components/Map'
import Contact from './homepage/Contact'
import Footer from './components/Footer'

function Homepage() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Features/>
        <Map/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Homepage