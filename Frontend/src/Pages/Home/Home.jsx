import React from 'react'
import Header from './Header/Header'
import Heroslider from './Heroslider/Heroslider'
import Categories from './Categories/Category'
import Servicess from './Servicess/Services'
import Testimonials from './Testimonials/Testimonial'
import Cards from '../../Components/Cards/Cards'



function Home() {
  return (
    <div>
      <Header />
      <Heroslider />
      <Cards />
      <Categories />
      <Servicess />
      <Testimonials />
    </div>
  )
}

export default Home
