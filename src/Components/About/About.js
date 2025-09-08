import React from 'react'
import './About.css'
import about_img from "../../assets/Lakeside/lkg.jpg"
import play_icon from "../../assets/edu/play-icon.png"

const About = ({setPlayState}) => {


  return (
    <div className='about'>
        <div className='about-left'>
        <div className="about-video">
        <div className="about-video">
  <iframe
    className='hero-video'
    src="https://www.youtube.com/embed/Tu6OR0VGuXU?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0&playsinline=1"
    title="Lakeside Mini Golf Video"
    frameBorder="0"
    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>

</div>

        </div>
        <div className='about-right'>
            <h3> ABOUT US </h3>
            <h2> Lakeside Mini Golf</h2>
            <p>Nestled beside beautiful Lake Gaston, Lakeside Mini Golf offers a fun and scenic escape for friends and families alike. We’re proud to host one of the prettiest mini golf courses you’ll ever play on — complete with lush landscaping, tranquil water features, and challenging holes designed for all ages.

              Whether you’re a local or just visiting the area, Lakeside Mini Golf is the perfect way to unwind and enjoy time together. Our well-maintained greens and laid-back vibe make us the go-to spot for unforgettable fun in Henrico, NC.</p>

            
        </div>
    </div>
  )
}

export default About