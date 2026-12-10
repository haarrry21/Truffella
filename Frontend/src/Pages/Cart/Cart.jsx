import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from './CartContext'
import './Cart.css'

const Cart = () => {
  const { cartItems, cartCount, updateQuantity, removeFromCart } = useCart()
  const parsePrice = (price) => Number(String(price).replace(/[^\d.]/g, ''))
  const subtotal = cartItems.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0)

  return (
    <main className="cartPage">
      <div className="cartHeader">
        <p className="cartEyebrow">Your sweet selection</p>
        <h1>Your cart</h1>
        <p>{cartCount === 0 ? 'Your cart is waiting for something delicious.' : `${cartCount} treat${cartCount === 1 ? '' : 's'} ready to go.`}</p>
      </div>

      {cartItems.length === 0 ? (
        <section className="emptyCart">
          <i className="ri-shopping-bag-3-line" aria-hidden="true"></i>
          <h2>Your cart is empty</h2>
          <p>Discover a handcrafted favorite and make it yours.</p>
          <Link to="/discover" className="cartAction">Explore treats</Link>
        </section>
      ) : (
        <div className="cartLayout">
          <section className="cartItems" aria-label="Cart items">
            {cartItems.map((item) => (
              <article className="cartItem" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cartItemInfo">
                  <h2>{item.title}</h2>
                  <p>{item.price}</p>
                  <div className="cartItemControls">
                    <div className="quantitySelector" aria-label={`Quantity for ${item.title}`}>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.title}`}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.title}`}>+</button>
                    </div>
                    <button type="button" className="removeButton" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
                <strong className="cartItemTotal">₹ {(parsePrice(item.price) * item.quantity).toLocaleString('en-IN')}</strong>
              </article>
            ))}
          </section>

          <aside className="cartSummary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>₹ {subtotal.toLocaleString('en-IN')}</strong></div>
            <div><span>Delivery</span><strong>Free</strong></div>
            <hr />
            <div className="summaryTotal"><span>Total</span><strong>₹ {subtotal.toLocaleString('en-IN')}</strong></div>
            <Link to="/payment" className="cartAction checkoutButton">Proceed to checkout</Link>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart
