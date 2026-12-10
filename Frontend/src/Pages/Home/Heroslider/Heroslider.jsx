import React from 'react'
import './Heroslider.css'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Autoplay } from 'swiper/modules'
import img1 from '../../../assets/slide1.jpg'

const Heroslider = () => {
  return (
    <div>
      <div id="Heroslider" className="Heroslider_wrapper section">
        <Swiper
          className="swiper"
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          autoplay={{ delay: 1000 }}
          speed={1500}
          modules={[Autoplay]}
        >
          <SwiperSlide>
            <div className="Slides">
              <img className="hero_img" src={img1} alt="Sugar Delight dessert" />
              <div className="content">
                <h3>“Delight Every Bite.”</h3>
                <p>“Handcrafted with premium ingredients for an unforgettable taste experience.”</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="Slides">
              <img className="hero_img" src={img1} alt="Sugar Delight dessert" />
              <div className="content">
                <h3>“Delight Every Bite.”</h3>
                <p>“Handcrafted with premium ingredients for an unforgettable taste experience.”</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="Slides">
              <img className="hero_img" src={img1} alt="Sugar Delight dessert" />
              <div className="content">
                <h3>“Delight Every Bite.”</h3>
                <p>“Handcrafted with premium ingredients for an unforgettable taste experience.”</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}

export default Heroslider
