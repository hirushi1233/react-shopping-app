export function getTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price, 0)
}