import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Profile.module.css'
import { readOrders } from './orderStorage'

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()
const samplePreviousOrders = [
  {
    id: 'TRF-2048',
    status: 'completed',
    total: 1798,
    placedAt: daysAgo(12),
    estimatedArrival: daysAgo(9),
    items: [
      { title: 'Royal Chocolate Truffle', quantity: 1 },
      { title: 'Blueberry Cheesecake', quantity: 1 },
    ],
  },
  {
    id: 'TRF-2037',
    status: 'failed',
    total: 899,
    placedAt: daysAgo(20),
    items: [{ title: 'Melted Lava Cake', quantity: 1 }],
  },
]

const loadOrderState = () => {
  try {
    const currentTime = Date.now()
    const orders = readOrders().map((order) => (
      order.status === 'upcoming' &&
      Number.isFinite(Date.parse(order.estimatedArrival)) &&
      Date.parse(order.estimatedArrival) <= currentTime
        ? { ...order, status: 'completed' }
        : order
    ))

    return { orders, error: '' }
  } catch {
    return { orders: [], error: 'Order history could not be loaded. Please try again later.' }
  }
}

const formatDate = (date) => new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
}).format(new Date(date))

const formatTime = (date) => new Intl.DateTimeFormat('en-IN', {
  hour: 'numeric',
  minute: '2-digit',
}).format(new Date(date))

const MyOrder = () => {
  const [orderState] = useState(loadOrderState)
  const [trackingOrderId, setTrackingOrderId] = useState('')
  const upcomingOrders = orderState.orders.filter((order) => order.status === 'upcoming')
  const previousOrders = orderState.orders.filter((order) => order.status !== 'upcoming')
  const showingSampleOrders = previousOrders.length === 0
  const displayedPreviousOrders = showingSampleOrders ? samplePreviousOrders : previousOrders

  const getOrderSummary = (order) => {
    const itemCount = order.items.reduce((total, item) => total + item.quantity, 0)
    return `${itemCount} ${itemCount === 1 ? 'item' : 'items'} · ₹${Number(order.total).toLocaleString('en-IN')}`
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Your account</p>
        <h1>My Orders</h1>
        <p className={styles.subtitle}>Follow your upcoming deliveries and revisit previous orders.</p>
      </header>

      <div className={styles.orderSections}>
        <section className={`${styles.card} ${styles.orderDashboard}`} aria-label="Upcoming and previous orders">
          {orderState.error && (
            <p className={`${styles.notice} ${styles.orderError}`} role="alert">
              <i className="ri-error-warning-line" aria-hidden="true"></i>
              {orderState.error}
            </p>
          )}

          <div className={styles.orderPanel} role="group" aria-labelledby="upcoming-orders-heading">
          <div className={styles.orderSectionHeading}>
            <span className={styles.orderIcon}><i className="ri-truck-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.eyebrow}>On their way</p>
              <h2 id="upcoming-orders-heading">Upcoming Orders</h2>
            </div>
            <span className={styles.orderCount}>{upcomingOrders.length}</span>
          </div>

          {upcomingOrders.length ? (
            <div className={styles.orderList}>
              {upcomingOrders.map((order) => (
                <article className={styles.upcomingOrderCard} key={order.id}>
                  <div className={styles.orderCardHeading}>
                    <div>
                      <h3>Order #{order.id}</h3>
                      <p>{getOrderSummary(order)}</p>
                    </div>
                    <span className={`${styles.orderStatus} ${styles.statusUpcoming}`}>In progress</span>
                  </div>
                  <div className={styles.arrivalInfo}>
                    <i className="ri-calendar-event-line" aria-hidden="true"></i>
                    <span>Estimated arrival <strong>{formatTime(order.estimatedArrival)}</strong></span>
                  </div>
                  {trackingOrderId === order.id && (
                    <div className={styles.trackingDetails} aria-live="polite">
                      <span className={styles.trackingStepDone}><i className="ri-checkbox-circle-fill" aria-hidden="true"></i>Order confirmed</span>
                      <span className={styles.trackingStepCurrent}><i className="ri-loader-4-line" aria-hidden="true"></i>Preparing your treats</span>
                      <span><i className="ri-map-pin-line" aria-hidden="true"></i>Estimated arrival {formatTime(order.estimatedArrival)}</span>
                    </div>
                  )}
                  <button
                    className={styles.trackOrderButton}
                    type="button"
                    aria-expanded={trackingOrderId === order.id}
                    onClick={() => setTrackingOrderId((currentId) => currentId === order.id ? '' : order.id)}
                  >
                    {trackingOrderId === order.id ? 'Hide tracking' : 'Track order'}
                    <i className={trackingOrderId === order.id ? 'ri-arrow-up-s-line' : 'ri-arrow-right-line'} aria-hidden="true"></i>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.ordersEmptyState}>
              <i className="ri-shopping-bag-3-line" aria-hidden="true"></i>
              <p>No upcoming orders</p>
              <span>New orders will appear here after checkout.</span>
              <Link className={styles.primaryButton} to="/discover">Explore desserts</Link>
            </div>
          )}
          </div>

          <div className={styles.orderPanel} role="group" aria-labelledby="previous-orders-heading">
          <div className={styles.orderSectionHeading}>
            <span className={styles.orderIcon}><i className="ri-history-line" aria-hidden="true"></i></span>
            <div>
              <p className={styles.eyebrow}>Your order archive</p>
              <h2 id="previous-orders-heading">Previous Orders</h2>
            </div>
            <span className={styles.orderCount}>{displayedPreviousOrders.length}</span>
          </div>

          {displayedPreviousOrders.length ? (
            <>
              {showingSampleOrders && (
                <p className={styles.sampleOrderNote}>Sample orders shown until you have previous orders.</p>
              )}
              <div className={styles.previousOrdersGrid}>
                {displayedPreviousOrders.map((order) => {
                const isFailed = order.status === 'failed'
                return (
                  <article className={styles.previousOrderCard} key={order.id}>
                    <div className={styles.previousOrderTop}>
                      <h3>Order #{order.id}</h3>
                      <span className={`${styles.orderStatus} ${isFailed ? styles.statusFailed : styles.statusCompleted}`}>
                        {isFailed ? 'Failed' : 'Completed'}
                      </span>
                    </div>
                    <p className={styles.previousOrderSummary}>{getOrderSummary(order)}</p>
                    <p className={styles.previousOrderDate}>
                      {isFailed ? 'Placed' : 'Completed'} {formatDate(order.estimatedArrival || order.placedAt)}
                    </p>
                    <p className={styles.previousOrderItems}>
                      {order.items.map((item) => `${item.quantity} × ${item.title}`).join(', ')}
                    </p>
                  </article>
                )
                })}
              </div>
            </>
          ) : (
            <div className={styles.ordersEmptyState}>
              <i className="ri-receipt-line" aria-hidden="true"></i>
              <p>No previous orders yet</p>
              <span>Completed orders will be saved here.</span>
            </div>
          )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default MyOrder
