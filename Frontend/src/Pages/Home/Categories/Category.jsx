import React, { useState } from 'react'
import './Category.css'
import scroll1 from '../../../assets/scroll1.jpg'
import scroll2 from '../../../assets/scroll2.jpg'
import scroll3 from '../../../assets/scroll3.jpg'
import scroll4 from '../../../assets/scroll4.jpg'
import scroll5 from '../../../assets/scroll5.jpg'
import scroll6 from '../../../assets/scroll6.jpg'
import scroll7 from '../../../assets/scroll7.jpg'

const categories = [
  { id: 1, name: 'Cupcakes', image: scroll1 },
  { id: 2, name: 'Pastries', image: scroll2 },
  { id: 3, name: 'Brownies', image: scroll3 },
  { id: 4, name: 'Cheesecake', image: scroll4 },
  { id: 5, name: 'Red Velvet', image: scroll5 },
  { id: 6, name: 'Fruit Cake', image: scroll6 },
  { id: 7, name: 'Muffins', image: scroll7 },
]

const Category = () => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0])

  return (
    <div className='Categories'>
      <h3>Explore Categories</h3>
      <small>What are you Craving for?</small>

      <div className='Category_scroller'>
        {categories.map((item) => (
          <button
            key={item.id}
            type='button'
            className={`Category_item ${selectedCategory.id === item.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(item)}
          >
            <img src={item.image} alt={item.name} className='img' />
            <span className='Category_name'>{item.name}</span>
          </button>
        ))}
      </div>

      <div className='preview_panel'>
        <img src={selectedCategory.image} alt={selectedCategory.name} className='preview_image' />
        <div className='preview_text'>
          <span>Featured</span>
          <h4>{selectedCategory.name}</h4>
        </div>
      </div>
    </div>
  )
}

export default Category
