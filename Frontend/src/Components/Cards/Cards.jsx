import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../Pages/Cart/CartContext'
import './Cards.css'
import productImg from '../../assets/Card1.jpg'
import productImg2 from '../../assets/Card2.jpg'
import productImg3 from '../../assets/Card3.jpg'
import productImg4 from '../../assets/Card4.jpg'

const defaultProducts = [
  {
    id: 1,
    title: 'Royal Chocolate Truffle',
    rating: 4.9,
    price: '₹ 699',
    image: productImg,
  },
  {
    id: 2,
    title: 'Blueberry Cheese Cake',
    rating: 4.8,
    price: '₹ 599',
    image: productImg2,
  },
  {
    id: 3,
    title: 'Strawberry Velvet Cake',
    rating: 5.0,
    price: '₹ 800',
    image: productImg3,
  },
  {
    id: 4,
    title: 'Rose Pistachio',
    rating: 4.7,
    price: '₹ 749',
    image: productImg4,
  },
]

const Cards = ({
  products = defaultProducts,
  isSlider = true,
}) => {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [startIndex, setStartIndex] = useState(0)

  if (products.length === 0) {
    return null
  }

  const visibleProducts = isSlider
    ? [...products, ...products].slice(startIndex, startIndex + 3)
    : products

  const goNext = () => {
    setStartIndex((prev) => (prev + 1) % products.length)
  }

  const goPrev = () => {
    setStartIndex((prev) => (prev - 1 + products.length) % products.length)
  }

  const openProduct = (product) => {
    navigate(`/product/${product.id}`, { state: { product } })
  }

  const renderCard = (product, index) => (
    <div
      className='product_card'
      key={`${product.id}-${index}`}
      onClick={() => openProduct(product)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          openProduct(product)
        }
      }}
      role='button'
      tabIndex={0}
    >
      <div className='image_wrap'>
        <img src={product.image} alt={product.title} className='product_image' />
        <span className='rating_badge'>★ {product.rating}</span>
      </div>

      <div className='product_info'>
        <h4>{product.title}</h4>
        {product.description && <p>{product.description}</p>}

        <div className='product_meta'>
          <span className='price'>{product.price}</span>
          <button
            className='order_button'
            aria-label={`Add ${product.title} to cart`}
            onClick={(event) => {
              event.stopPropagation()
              addToCart(product)
            }}
          >
            <i className='ri-shopping-cart-line' aria-hidden='true'></i>
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className='Cards_wrapper section'>
      {isSlider ? (
        <div className='slider_shell'>
          <button className='slider_arrow left' onClick={goPrev} aria-label='Previous products'>←</button>

          <div className='cards_grid'>
            {visibleProducts.map((product, index) => renderCard(product, index))}
          </div>

          <button className='slider_arrow right' onClick={goNext} aria-label='Next products'>→</button>
        </div>
      ) : (
        <div className='cards_grid cards_grid_full'>
          {visibleProducts.map((product, index) => renderCard(product, index))}
        </div>
      )}
    </div>
  )
}

export default Cards