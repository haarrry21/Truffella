const ordersStorageKey = 'truffella-orders'

export const readOrders = () => {
  const storedOrders = localStorage.getItem(ordersStorageKey)
  const orders = storedOrders ? JSON.parse(storedOrders) : []

  if (!Array.isArray(orders)) {
    throw new Error('Saved orders must be a list.')
  }

  return orders
}

export const saveOrder = (order) => {
  const storedOrders = localStorage.getItem(ordersStorageKey)
  const orders = storedOrders ? JSON.parse(storedOrders) : []

  if (!Array.isArray(orders)) {
    throw new Error('Saved orders must be a list.')
  }

  localStorage.setItem(ordersStorageKey, JSON.stringify([order, ...orders]))
}
