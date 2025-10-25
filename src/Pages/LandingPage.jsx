import React from 'react'
import './LandingPage.css'
import Navbar from './../Components/UI/Navbar';
import HeroSection from './../Components/UI/HeroSection';
import {Routes , Route ,Router} from 'react-router-dom';




const LandingPage = () => {
  return (
    <div className = "container">
      <div className="section">
        <Navbar />
       <HeroSection />
      </div>
      
    </div>
  )
}

export default LandingPage