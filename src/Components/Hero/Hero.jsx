import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-video-wrapper">
  <iframe
  src="https://www.youtube.com/embed/zPXhrdeKLIo?start=19&autoplay=1&mute=1&controls=0&loop=1&playlist=zPXhrdeKLIo&modestbranding=1&showinfo=0&rel=0"
  frameBorder="0"
  allow="autoplay; fullscreen"
  allowFullScreen
  title="Lakeside Mini Golf Background"
></iframe>

  <div className="hero-overlay">
    <div className="hero-text">
      <h1>
  <span className="lakeside">Lakeside </span>
  <span className="minigolf"> Mini Golf</span>
</h1>

      <div className="hero-divider" aria-hidden="true">
        <span className="hero-divider__line" />
        <svg
          className="hero-divider__wave"
          viewBox="0 0 80 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 8 C10 1, 18 15, 26 8 S42 1, 50 8 S66 15, 78 8"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="hero-divider__line" />
      </div>

      <p className="hero-tagline">
        New Summer Hours!!
      </p>
    </div>
  </div>
</div>

  );
};

export default Hero;




