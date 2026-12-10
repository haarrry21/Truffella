import React, { useState } from 'react'
import './Testimonial.css'

const testimonials = [
  {
    id: 1,
    name: 'Alvea Matre',
    role: 'Birthday Cake Client',
    quote: 'The cake looked stunning and tasted even better. Every detail felt special and customized just for us.',
    initials: 'AM',
    rating: 5,
  },
  {
    id: 2,
    name: 'Daniel Bennet',
    role: 'Corporate Event Order',
    quote: 'Fresh, elegant, and perfectly delivered. The team made our celebration feel effortless and memorable.',
    initials: 'DB',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophia Johnson',
    role: 'Wedding Dessert Client',
    quote: 'From design to flavor, everything was beautifully done. Our guests are still asking where the dessert came from.',
    initials: 'SJ',
    rating: 5,
  },
  {
    id: 4,
    name: 'Tanvi Bhosale',
    role: 'Anniversary Dessert',
    quote: 'The flavor was rich, the finish was elegant, and the gift box presentation made the surprise unforgettable.',
    initials: 'TB',
    rating: 5,
  },
]

const Testimonial = () => {
  const [startIndex, setStartIndex] = useState(0)
  const visibleTestimonials = [...testimonials, ...testimonials].slice(startIndex, startIndex + 3)

  const goNext = () => setStartIndex((prev) => (prev + 1) % testimonials.length)
  const goPrev = () => setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div className='Testimonials_section'>
      <h3>Testimonials</h3>
      <small>What Our Clients Says</small>

      <div className='Testimonials_slider'>
        <button className='testimonial_arrow left' onClick={goPrev} aria-label='Previous testimonials'>←</button>

        <div className='Testimonials_cards_wrapper'>
          {visibleTestimonials.map((item, index) => (
            <div className='Testimonial_card' key={`${item.id}-${index}`}>
              <div className='quote_mark'>“</div>

              <p className='quote'>{item.quote}</p>

              <div className='stars'>{'★'.repeat(item.rating)}</div>

              <div className='client_row'>
                <div className='avatar'>{item.initials}</div>
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className='testimonial_arrow right' onClick={goNext} aria-label='Next testimonials'>→</button>
      </div>
    </div>
  )
}

export default Testimonial
