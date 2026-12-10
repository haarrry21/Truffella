import React from 'react'
import './Services.css'

const services = [
  {
    id: 1,
    icon: 'ri-leaf-fill',
    title: 'Premium Ingredients',
    text: 'Only the finest ingredients for exceptional taste.',
  },
  {
    id: 2,
    icon: 'ri-service-bell-fill',
    title: 'Expert Bakers',
    text: 'Crafted by skilled bakers with attention to detail.',
  },
  {
    id: 3,
    icon: 'ri-restaurant-fill',
    title: 'Custom Orders',
    text: 'Unique cakes tailored to your special moments.',
  },
  {
    id: 4,
    icon: 'ri-truck-fill',
    title: 'On-Time Delivery',
    text: 'Fresh cakes delivered right when you need them.',
  },
]

const Services = () => {
  return (
    <div className='Services_section'>
      <h3>Our Services</h3>
      <small>Quality is Our First Priority</small>

      <div className='Services_cards_wrapper'>
        {services.map((service) => (
          <div className='Services_cards' key={service.id}>
            <div className='icon_box'>
              <i className={service.icon}></i>
            </div>
            <h1>{service.title}</h1>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
