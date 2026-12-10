import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../Cart/CartContext'
import { saveOrder } from '../Profile/orderStorage'
import './Payment.css'

const createOrderId = () => `TRF-${Date.now()}`

const Payment = () => {
  const { cartItems, clearCart } = useCart()
  const navigate = useNavigate()
  const [isPaid, setIsPaid] = useState(false)
  const [createdOrderId, setCreatedOrderId] = useState('')
  const [submitError, setSubmitError] = useState('')
  const subtotal = cartItems.reduce((total, item) => total + Number(String(item.price).replace(/[^\d.]/g, '')) * item.quantity, 0)

  const handleSubmit = (event) => {
    event.preventDefault()
    const estimatedArrival = new Date()
    estimatedArrival.setDate(estimatedArrival.getDate() + 3)
    const order = {
      id: createOrderId(),
      status: 'upcoming',
      total: subtotal,
      placedAt: new Date().toISOString(),
      estimatedArrival: estimatedArrival.toISOString(),
      items: cartItems.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    }

    try {
      saveOrder(order)
      clearCart()
      setCreatedOrderId(order.id)
      setIsPaid(true)
    } catch {
      setSubmitError('Your order could not be saved. Please try again before leaving checkout.')
    }
  }

  if (isPaid) {
    return (
      <main className="paymentPage">
        <section className="paymentSuccess">
          <i className="ri-checkbox-circle-line" aria-hidden="true"></i>
          <p className="paymentEyebrow">Payment received</p>
          <h1>Your sweet order is confirmed</h1>
          <p>Thank you for choosing Truffella. We will start preparing your treats right away.</p>
          <p>Order #{createdOrderId}</p>
          <Link to="/profile/orders" className="paymentButton">Track my order</Link>
          <Link to="/discover" className="paymentButton">Continue shopping</Link>
        </section>
      </main>
    )
  }

  if (cartItems.length === 0) {
    return (
      <main className="paymentPage">
        <section className="paymentSuccess">
          <i className="ri-shopping-bag-3-line" aria-hidden="true"></i>
          <h1>Your cart is empty</h1>
          <p>Add a treat before heading to payment.</p>
          <Link to="/discover" className="paymentButton">Explore treats</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="paymentPage">
      <div className="paymentHeader">
        <p className="paymentEyebrow">Almost yours</p>
        <h1>Complete your order</h1>
        <p>Secure checkout for your handcrafted treats.</p>
      </div>

      <div className="paymentLayout">
        <form className="paymentForm" onSubmit={handleSubmit}>
          <fieldset>
            <legend>Contact details</legend>
            <label>
              Full name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Email address
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>
            <label>
              Delivery address
              <textarea name="address" placeholder="House number, street and city" rows="3" required></textarea>
            </label>
          </fieldset>

          <fieldset>
            <legend>Payment method</legend>
            <div className="paymentMethods">
              <label className="paymentMethod selectedMethod">
                <input type="radio" name="payment" value="card" defaultChecked />
                <span><i className="ri-bank-card-line" aria-hidden="true"></i> Card</span>
              </label>
              <label className="paymentMethod">
                <input type="radio" name="payment" value="upi" />
                <span><i className="ri-smartphone-line" aria-hidden="true"></i> UPI</span>
              </label>
              <label className="paymentMethod">
                <input type="radio" name="payment" value="cod" />
                <span><i className="ri-hand-coin-line" aria-hidden="true"></i> Cash on delivery</span>
              </label>
            </div>
            <label>
              Card or UPI reference
              <input type="text" name="paymentReference" placeholder="Enter payment details" required />
            </label>
          </fieldset>

          {submitError && <p className="paymentError" role="alert">{submitError}</p>}
          <button type="submit" className="paymentButton">Pay ₹ {subtotal.toLocaleString('en-IN')}</button>
          <button type="button" className="backToCart" onClick={() => navigate('/cart')}>Back to cart</button>
        </form>

        <aside className="paymentSummary">
          <h2>Order summary</h2>
          {cartItems.map((item) => (
            <div className="paymentItem" key={item.id}>
              <img src={item.image} alt="" />
              <div><strong>{item.title}</strong><span>{item.quantity} × {item.price}</span></div>
            </div>
          ))}
          <div className="paymentTotal"><span>Total</span><strong>₹ {subtotal.toLocaleString('en-IN')}</strong></div>
        </aside>
      </div>
    </main>
  )
}

export default Payment
