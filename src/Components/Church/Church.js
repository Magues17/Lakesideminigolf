import React from 'react';
import './Church.css';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import gallery_1 from '../../assets/edu/gallery-1.png';
import gallery_2 from '../../assets/edu/gallery-2.png';
import gallery_3 from '../../assets/edu/gallery-3.png';
import gallery_4 from '../../assets/edu/gallery-4.png';
import white_arrow from '../../assets/edu/white-arrow.png';

const Church = () => {
  const settings = {
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    arrows: true,
    centerMode: true,
    centerPadding: "30px",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false
        }
      }
    ]
  };

  return (
    <div className='church'>
      <Slider {...settings} className="gallery-carousel">
        <img src={gallery_1} alt='' />
        <img src={gallery_2} alt='' />
        <img src={gallery_3} alt='' />
        <img src={gallery_4} alt='' />
      </Slider>

      <button className='btn dark-btn'>
        See more here <img src={white_arrow} alt='' />
      </button>
    </div>
  );
};

export default Church;
