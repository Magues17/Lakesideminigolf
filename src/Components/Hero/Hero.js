import React from "react";
import "./Hero.css";
// import dark_arrow from '../../assets/edu/dark-arrow.png'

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
  <span class="lakeside">Lakeside </span>
  <span class="minigolf"> Mini Golf</span>
</h1>
      <p>
        Come enjoy a day of laughter, friendly competition, and unforgettable
        memories at our beautifully designed mini golf course — perfect for all ages!
      </p>

      {/* <p className="hero-hours">
        Hours<br />
        Saturday 11:00 AM – 8:00 PM<br />
        Sunday 12:00 PM – 5:00 PM
      </p> */}
    </div>
  </div>
</div>

  );
};

export default Hero;




