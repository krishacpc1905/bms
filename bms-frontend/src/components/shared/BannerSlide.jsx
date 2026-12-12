import React from 'react';
import Slider from 'react-slick';
import { banners } from '../../utils/constants';
import './css/bannerslide.css';

const sliderSettings = {
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    speed: 600,
    pauseOnHover: true,
};

const BannerSlide =()  => {
  return (
    <div className="banner-slide">
      <div className="banner-slide-content">
            <Slider {...sliderSettings}>
                {
                    // Slider content
                    banners.map((banner, index) => (
                    <div key={index} className="banner-slide-item">
                        <img src={banner} alt={`Banner ${index + 1}`}  className="banner-slide-image"/>
                    </div>

                    ))

                }
            </Slider>

      </div>
    </div>
  );
}
export default BannerSlide;
