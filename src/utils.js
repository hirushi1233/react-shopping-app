export function getTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0)
}

export function getCount(cart) {
  return cart.reduce((sum, item) => sum + (item.qty ?? 1), 0)
}