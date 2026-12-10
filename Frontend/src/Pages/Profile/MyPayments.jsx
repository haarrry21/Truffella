import { useState } from 'react'
import styles from './Profile.module.css'
import { readOrders } from './orderStorage'

const emptyCard = {
  name: '',
  type: 'debit',
  number: '',
  expiry: '',
  cvv: '',
}

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()

const exampleCards = [
  { name: 'Sample Customer', type: 'debit', lastFour: '4242', expiry: '08/28' },
  { name: 'Sample Customer', type: 'credit', lastFour: '1111', expiry: '11/28' },
]

const examplePayments = [
  { id: 'TRF-2048', date: daysAgo(9), method: 'Card ···· 4242', amount: 1798, status: 'paid' },
  { id: 'TRF-2037', date: daysAgo(20), method: 'UPI', amount: 899, status: 'failed' },
]

const loadPaymentHistory = () => {
  try {
    const orders = readOrders()
    return {
      payments: orders.map((order) => ({
        id: order.id,
        date: order.placedAt,
        method: 'Online checkout',
        amount: Number(order.total),
        status: order.status === 'failed' ? 'failed' : 'paid',
      })),
      error: '',
    }
  } catch {
    return { payments: [], error: 'Payment history could not be loaded.' }
  }
}

const formatPaymentDate = (date) => new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date(date))

const MyPayments = () => {
  const [card, setCard] = useState(emptyCard)
  const [savedCards, setSavedCards] = useState([])
  const [message, setMessage] = useState('')
  const [paymentHistoryState] = useState(loadPaymentHistory)
  const displayedCards = savedCards.length ? savedCards : exampleCards
  const displayedPayments = paymentHistoryState.payments.length ? paymentHistoryState.payments : examplePayments
  const showingExampleCards = savedCards.length === 0
  const showingExamplePayments = paymentHistoryState.payments.length === 0

  const updateCard = (event) => {
    const { name, value } = event.target
    setCard((currentCard) => ({
      ...currentCard,
      [name]: name === 'number' || name === 'cvv' ? value.replace(/\D/g, '') : value,
    }))
    setMessage('')
  }

  const saveCard = (event) => {
    event.preventDefault()
    setSavedCards((currentCards) => [
      ...currentCards,
      {
        name: card.name.trim(),
        type: card.type,
        lastFour: card.number.slice(-4),
        expiry: card.expiry,
      },
    ])
    setCard(emptyCard)
    setMessage('Card saved. Only its last four digits are shown.')
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Your account</p>
        <h1>My payments</h1>
        <p className={styles.subtitle}>Manage your cards and view your past payments.</p>
      </header>

      <section className={`${styles.card} ${styles.paymentDashboard}`} aria-label="Payment options and history">
        <div className={styles.paymentPanel}>
          <div className={styles.paymentSectionHeading}>
            <span className={styles.emptyIcon}>
              <i className="ri-bank-card-line" aria-hidden="true"></i>
            </span>
            <div>
              <h2>Payment options</h2>
              <p>Add a credit or debit card for faster checkout.</p>
            </div>
          </div>

          {showingExampleCards && (
            <p className={styles.sampleDataNote}>Sample cards only — these are not saved or available for checkout.</p>
          )}
          <ul className={styles.savedCards} aria-label={showingExampleCards ? 'Example cards' : 'Saved cards'}>
              {displayedCards.map((savedCard, index) => (
                <li className={styles.savedCard} key={`${savedCard.lastFour}-${index}`}>
                  <i className="ri-bank-card-line" aria-hidden="true"></i>
                  <span>
                    <strong>{savedCard.type === 'credit' ? 'Credit card' : 'Debit card'} ending in {savedCard.lastFour}</strong>
                    <small>{savedCard.name} · Expires {savedCard.expiry}</small>
                  </span>
                </li>
              ))}
          </ul>

          <form onSubmit={saveCard}>
            <div className={styles.paymentFields}>
              <label>
                Cardholder name
                <input
                  type="text"
                  name="name"
                  autoComplete="cc-name"
                  value={card.name}
                  onChange={updateCard}
                  required
                />
              </label>
              <label>
                Card type
                <select name="type" value={card.type} onChange={updateCard}>
                  <option value="debit">Debit card</option>
                  <option value="credit">Credit card</option>
                </select>
              </label>
              <label className={styles.paymentFullWidth}>
                Card number
                <input
                  type="text"
                  name="number"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="1234 5678 9012 3456"
                  value={card.number}
                  onChange={updateCard}
                  minLength="13"
                  maxLength="19"
                  pattern="[0-9]{13,19}"
                  title="Enter a card number with 13 to 19 digits."
                  required
                />
              </label>
              <label>
                Expiration date
                <input
                  type="date"
                  name="expiry"
                  autoComplete="cc-exp"
                  value={card.expiry}
                  onChange={updateCard}
                  required
                />
              </label>
              <label>
                Security code
                <input
                  type="password"
                  name="cvv"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="CVV"
                  value={card.cvv}
                  onChange={updateCard}
                  minLength="3"
                  maxLength="4"
                  pattern="[0-9]{3,4}"
                  title="Enter a 3 or 4 digit security code."
                  required
                />
              </label>
            </div>

            <div className={styles.formFooter}>
              <p className={`${styles.message} ${message ? styles.success : ''}`} role="status">
                {message || 'For your security, card number and security code are not saved.'}
              </p>
              <button className={styles.primaryButton} type="submit">
                <i className="ri-save-line" aria-hidden="true"></i>
                Save card info
              </button>
            </div>
          </form>
        </div>

        <div className={styles.paymentPanel}>
          <div className={styles.paymentSectionHeading}>
            <span className={styles.emptyIcon}>
              <i className="ri-receipt-line" aria-hidden="true"></i>
            </span>
            <div>
              <h2>Payment history</h2>
              <p>Your completed orders and receipts will appear here.</p>
            </div>
          </div>
          {paymentHistoryState.error && (
            <p className={`${styles.notice} ${styles.paymentHistoryError}`} role="alert">
              <i className="ri-error-warning-line" aria-hidden="true"></i>
              {paymentHistoryState.error}
            </p>
          )}
          {showingExamplePayments && (
            <p className={styles.sampleDataNote}>Sample transactions shown until you have payment history.</p>
          )}
          <ul className={styles.paymentHistoryList} aria-label={showingExamplePayments ? 'Example payment history' : 'Payment history'}>
            {displayedPayments.map((payment) => (
              <li className={styles.paymentHistoryRow} key={payment.id}>
                <span className={styles.paymentHistoryIcon}><i className="ri-receipt-line" aria-hidden="true"></i></span>
                <span className={styles.paymentHistoryDetails}>
                  <strong>Order #{payment.id}</strong>
                  <small>{formatPaymentDate(payment.date)} · {payment.method}</small>
                </span>
                <span className={styles.paymentHistoryAmount}>₹{Number(payment.amount).toLocaleString('en-IN')}</span>
                <span className={`${styles.paymentHistoryStatus} ${payment.status === 'failed' ? styles.statusFailed : styles.statusCompleted}`}>
                  {payment.status === 'failed' ? 'Failed' : 'Paid'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default MyPayments
