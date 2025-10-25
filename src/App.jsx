import React from 'react';
import LandingPage from './Pages/LandingPage';
import HeroSection from './Components/UI/HeroSection';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from './Pages/LoginPage';
import DashboardPage from './Pages/DashboardPage';





const App = () => {
  return (
     <Router>
      <Routes>
        <Route path="/" element={<LandingPage />}></Route>
        <Route path ="/LoginPage" element={<LoginPage/>}></Route>
        <Route path="/DashboardPage" element={<DashboardPage />} ></Route>
      </Routes>
    </Router>
  )
}

export default App