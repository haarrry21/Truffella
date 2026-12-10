import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className='Footer'>
      <div className='Footer_container'>
        <div className='Footer_brand'>
          <h3>Truffella</h3>
          <p>
            Freshly baked happiness for every celebration, crafted with love and premium ingredients.
          </p>
          <div className='social_icons'>
            <i className='ri-instagram-line'></i>
            <i className='ri-facebook-fill'></i>
            <i className='ri-twitter-x-line'></i>
            <i className='ri-pinterest-line'></i>
          </div>
        </div>

        <div className='Footer_links'>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Shop</li>
            <li>Categories</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className='Footer_links'>
          <h4>Support</h4>
          <ul>
            <li>FAQs</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>Privacy Policy</li>
            <li>Terms</li>
          </ul>
        </div>

        <div className='Footer_contact'>
          <h4>Contact Us</h4>
          <ul>
            <li>143 Sugar Street,Navi Mumbai </li>
            <li>+91 999-765-9821</li>
            <li>hello@truffella.com</li>
            <li>Mon - Sat: 9AM - 9PM</li>
          </ul>
        </div>
      </div>

      <div className='Footer_bottom'>
        © 2026 Truffella. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
