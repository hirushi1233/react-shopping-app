import { useState } from 'react'
import { getTotal, getCount } from './utils'
import './App.css'

const products = [
  { id: 1, name: 'Classic T-Shirt', price: 15, cat: 'Clothing', emoji: '👕', bg: '#FFD9E8' },
  { id: 2, name: 'Running Sneakers', price: 60, cat: 'Shoes', emoji: '👟', bg: '#D6E4FF' },
  { id: 3, name: 'City Backpack', price: 35, cat: 'Bags', emoji: '🎒', bg: '#FFE9B8' },
  { id: 4, name: 'Sunglasses', price: 22, cat: 'Accessories', emoji: '🕶️', bg: '#D5F5E3' },
  { id: 5, name: 'Denim Jacket', price: 48, cat: 'Clothing', emoji: '🧥', bg: '#E4DAFF' },
  { id: 6, name: 'Wrist Watch', price: 75, cat: 'Accessories', emoji: '⌚', bg: '#FFDCCB' },
]

const categories = ['All', ...new Set(products.map((p) => p.cat))]

export default function App() {
  const [cart, setCart] = useState([])
  const [filter, setFilter] = useState('All')

  const visible = filter === 'All' ? products : products.filter((p) => p.cat === filter)

  const add = (p) =>
    setCart((c) =>
      c.some((i) => i.id === p.id)
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...p, qty: 1 }]
    )

  const change = (id, delta) =>
    setCart((c) =>
      c.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    )

  return (
    <div className="shop">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">🛍️</span>
          <span className="brand-name">Cartly</span>
        </div>
        <div className="cart-pill" aria-label={`${getCount(cart)} items in cart`}>
          🛒 <strong>{getCount(cart)}</strong>
        </div>
      </header>

      <section className="hero">
        <h1>Latest Fashions for every day</h1>
        <p>Pick your favourites and build your cart in seconds.</p>
      </section>

      <div className="layout">
        <main>
          <div className="chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid">
            {visible.map((p) => (
              <article key={p.id} className="card">
                <div className="card-img" style={{ background: p.bg }}>
                  <span>{p.emoji}</span>
                </div>
                <div className="card-body">
                  <small>{p.cat}</small>
                  <h3>{p.name}</h3>
                  <div className="card-foot">
                    <span className="price">${p.price}</span>
                    <button className="btn" onClick={() => add(p)}>
                      Add to cart
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside className="cart">
          <h2>Your cart</h2>
          {cart.length === 0 ? (
            <p className="empty">Your cart is empty. Add something you like.</p>
          ) : (
            <>
              <ul>
                {cart.map((i) => (
                  <li key={i.id}>
                    <span className="thumb" style={{ background: i.bg }}>{i.emoji}</span>
                    <div className="info">
                      <strong>{i.name}</strong>
                      <span>${i.price * i.qty}</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => change(i.id, -1)} aria-label="Remove one">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => change(i.id, 1)} aria-label="Add one">+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="total">
                <span>Total</span>
                <strong>${getTotal(cart)}</strong>
              </div>
              <button className="btn checkout">Checkout</button>
              <button className="clear" onClick={() => setCart([])}>Clear cart</button>
            </>
          )}
        </aside>
      </div>
    </div>
  )
}