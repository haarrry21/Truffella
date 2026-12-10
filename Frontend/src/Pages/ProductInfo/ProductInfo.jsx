import React, { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useCart } from '../Cart/CartContext'
import './ProductInfo.css'

const ProductInfo = () => {
  const location = useLocation()
  const product = location.state?.product
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const ingredients = [
    'Belgian dark chocolate',
    'Fresh cream',
    'Cocoa powder',
    'Pure vanilla extract',
    'Roasted hazelnuts',
  ]

  const reviews = [
    { name: 'Aarav Mehta', rating: 5, text: 'Silky, rich and beautifully balanced. It tasted freshly made.' },
    { name: 'Riya Kapoor', rating: 4, text: 'The truffle was delicious and arrived in lovely packaging.' },
    { name: 'Nisha Shah', rating: 5, text: 'A gorgeous dessert for gifting. Will definitely order again.' },
  ]

  if (!product) {
    return (
      <main className="productInfoPage">
        <div className="productInfoEmpty">
          <h2>Product not found</h2>
          <Link to="/discover" className="backLink">Back to Discover</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="productInfoPage">
      <div className="productInfoCard">
        <div className="productInfoImageWrap">
          <img src={product.image} alt={product.title} className="productInfoImage" />
        </div>

        <div className="productInfoContent">
          <p className="productInfoTag">Sweet Treat</p>
          <h1>{product.title}</h1>
          <div className="productMetaRow">
            <span className="productRating">★ {product.rating}</span>
            <span className="productPrice">{product.price}</span>
          </div>

          <p className="productDescription">
            {product.description || 'A handcrafted dessert made with premium ingredients and a rich, indulgent finish.'}
          </p>

          <div className="productInfoActions">
            <div className="quantitySelector" aria-label="Choose quantity">
              <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">-</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button type="button" className="productAddToCart" onClick={() => addToCart(product, quantity)}>
              Add to cart <i className="ri-shopping-cart-line" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="productInfoDetails">
        <section className="ingredientsSection" aria-labelledby="ingredients-title">
          <p className="sectionEyebrow">Made with care</p>
          <h2 id="ingredients-title">Ingredients</h2>
          <ul className="ingredientsList">
            {ingredients.map((ingredient) => (
              <li key={ingredient}><i className="ri-checkbox-circle-line" aria-hidden="true"></i>{ingredient}</li>
            ))}
          </ul>
        </section>

        <section className="reviewsSection" aria-labelledby="reviews-title">
          <div className="reviewsHeading">
            <div>
              <p className="sectionEyebrow">From our customers</p>
              <h2 id="reviews-title">Reviews</h2>
            </div>
            <div className="reviewScore"><strong>{product.rating}  <span>★</span></strong></div>
          </div>
          <div className="reviewsList">
            {reviews.map((review) => (
              <article className="reviewItem" key={review.name}>
                <div className="reviewItemTop"><strong>{review.name}</strong><span>{'★'.repeat(review.rating)}</span></div>
                <p>{review.text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default ProductInfo
