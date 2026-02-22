import React from 'react';
import { useNavigate } from "react-router-dom";
const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-left">
          <h1 data-aos="fade-right">Share Your Work.<br/>Build Trust.<br/>Get Recognized.</h1>
          <p data-aos="fade-right" className="hero-sub">
            A platform where customers and creators connect through verified works. Submit your project, get background-verified, and inspire others.
          </p>
          <div data-aos="fade-right" className="hero-ctas">
           <button
      className="btn primary"
      onClick={() => navigate("/customers")}
    >
      ADD YOUR WORK
    </button>

    <button
      className="btn outline"
      onClick={() => navigate("/visitor-auth")}
    >
      EXPLORE MORE
    </button>
          </div>
        </div>

        <div className="hero-right">
          <img src={process.env.PUBLIC_URL + '/assets/character-right.png'} alt="character" className="hero-character" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
