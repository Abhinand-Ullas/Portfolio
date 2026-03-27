import React from 'react';
import './HeroSection.css';
import { ArrowRight } from 'lucide-react';
import profileImg from '../assets/myimage.jpg';

const HeroSection = () => {
  return (
    <section className="container hero-container" id="home">
      <div className="hero-content">
        <div className="hero-image-wrapper">
          <img src={profileImg} alt="Abhinand Ullas P" className="hero-image" />
        </div>
        
        <h1 className="hero-title">
          Abhinand Ullas P
        </h1>
        <h2 className="hero-subtitle">
          <span className="text-gradient">Computer Science Engineer</span> | Android App Developer
        </h2>
        
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
