import React from 'react'
import './Header.css'
import heroImage from '../../../assets/hero-1.jpg'

const Header = () => {
  return (
    <div className={"header"}>
        <img src={heroImage} alt="Truffella artisanal cake" />
        <h3>Welcome to <span>Truffella</span></h3>
        <h1>Baked with <span>Love</span>,<br/>
         <span>Crafted</span> with Perfection</h1>
         <p>"Indulge in artisanal cakes and delicate pastries made with the finest ingredients.Every slice is a handcrafted celebration waiting to be savored". </p>
        <button><a href="/discover">Discover Menu</a></button>
    </div>
  )
}

export default Header;
