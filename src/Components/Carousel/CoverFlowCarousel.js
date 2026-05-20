// CoverFlowCarousel.js
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./CoverFlowCarousel.css";

import course1 from "../../assets/Lakeside/course1.jpg";
import course2 from "../../assets/Lakeside/course2.jpg";
import course3 from "../../assets/Lakeside/course3.jpg";
import course4 from "../../assets/Lakeside/course4.jpg";
import course5 from "../../assets/Lakeside/flag.jpg";

const slides = [
  { img: course1, title: "PARTIES!", desc: "Inquire about our Party Packages" },
  { img: course2, title: "MINI GOLF", desc: "Each hole has its own surprises." },
  { img: course3, title: "FAMILY FUN", desc: "Capture moments with loved ones." },
  { img: course4, title: "CHALLENGE MODE", desc: "Compete for Top Score and pride." },
  { img: course5, title: "LOCAL VIBES", desc: "Proudly in Lake Gaston, NC." },
];

export default function CoverFlowCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    fade: true,
    cssEase: 'linear',
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <div className="fade-slider-container">
      <Slider {...settings} className="fade-slider">
        {slides.map((slide, idx) => (
          <div key={idx} className="fade-slide">
            <div className="fade-card">
              <img src={slide.img} alt={slide.title} />
              <div className="fade-overlay">
                <h3>{slide.title}</h3>
                <p>{slide.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}