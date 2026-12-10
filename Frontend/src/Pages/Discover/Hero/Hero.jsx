import React from 'react'
import './Hero.css'
import heroImage from '../../../assets/hero-2.jpg'

const Header = () => {
  return (
    <div className={"header"}>
        <img src={heroImage} alt="" />
        <h1>“Crafted With <span>Love</span> ,<br/>
         <span>Served</span> With Joy”.</h1>
        <p> Sweetness isn't just a taste, it's an experience. Discover delicious cakes and desserts made with the finest ingredients, crafted to celebrate every special moment. </p>
    </div>
  )
}

export default Header;
