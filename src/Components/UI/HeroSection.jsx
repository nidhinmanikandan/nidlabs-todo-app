import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Manage Your Tasks Effortlessly</h1>
        <p>
          Stay organized, boost productivity, and never miss a task again.
          Our Todo App helps you keep track of your daily goals in one place.
        </p>
        <div className="hero-buttons">
          <button className="cta-btn1">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
