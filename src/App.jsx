import { useState } from 'react'
import { getTotal, getCount } from './utils'
import './App.css'

const yarn = {
  Rose: '#F29DB5',
  Butter: '#FFD966',
  Sage: '#9CC5A1',
  Sky: '#9EC9E8',
  Lilac: '#C3A9E8',
  Peach: '#FFB48A',
}

const products = [
  { id: 1, name: 'Granny Square Cardigan', price: 68, cat: 'Tops', emoji: '🧥', colors: ['Rose', 'Butter', 'Sage'] },
  { id: 2, name: 'Sunflower Crop Top', price: 32, cat: 'Tops', emoji: '👚', colors: ['Butter', 'Peach', 'Sky'] },
  { id: 3, name: 'Boho Lace Dress', price: 85, cat: 'Dresses', emoji: '👗', colors: ['Sage', 'Lilac', 'Rose'] },
  { id: 4, name: 'Cozy Chunky Scarf', price: 24, cat: 'Accessories', emoji: '🧣', colors: ['Sky', 'Lilac', 'Peach'] },
  { id: 5, name: 'Bucket Hat', price: 22, cat: 'Accessories', emoji: '👒', colors: ['Butter', 'Sage', 'Rose'] },
  { id: 6, name: 'Market Tote Bag', price: 38, cat: 'Bags', emoji: '👜', colors: ['Peach', 'Sky', 'Sage'] },
]

const categories = ['All', ...new Set(products.map((p) => p.cat))]

export default function App() {
  const [cart, setCart] = useState([])
  const [filter, setFilter] = useState('All')
  const [picked, setPicked] = useState({})

  const visible = filter === 'All' ? products : products.filter((p) => p.cat === filter)
  const colorOf = (p) => picked[p.id] || p.colors[0]

  const add = (p) => {
    const color = colorOf(p)
    const key = `${p.id}-${color}`
    setCart((c) =>
      c.some((i) => i.key === key)
        ? c.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...p, key, color, qty: 1 }]
    )
  }

  const change = (key, d) =>
    setCart((c) => c.map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0))

  return (
    <div className="shop">
      <header className="topbar">
        <div className="brand">
          <span>🧶</span>
          <span className="brand-name">Loop &amp; Knot</span>
        </div>
        <div className="cart-pill" aria-label={`${getCount(cart)} items in cart`}>
          🛒 <strong>{getCount(cart)}</strong>
        </div>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="script">handmade, stitch by stitch</p>
          <h1>Crochet clothing made with love</h1>
          <p>Soft, colourful pieces crocheted by hand. Pick your yarn colour and wear something one of a kind.</p>
        </div>
        <div className="yarn-balls" aria-hidden="true">
          {Object.values(yarn).slice(0, 4).map((c, i) => (
            <span key={i} style={{ background: c }}>🧶</span>
          ))}
        </div>
      </section>

      <div className="layout">
        <main>
          <div className="chips" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c} className={`chip ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid">
            {visible.map((p) => (
              <article key={p.id} className="card">
                <div className="card-img" style={{ background: yarn[colorOf(p)] }}>
                  <span>{p.emoji}</span>
                </div>
                <div className="card-body">
                  <small>{p.cat}</small>
                  <h3>{p.name}</h3>
                  <div className="swatches" role="group" aria-label="Yarn colour">
                    {p.colors.map((c) => (
                      <button
                        key={c}
                        title={c}
                        aria-label={c}
                        className={`swatch ${colorOf(p) === c ? 'on' : ''}`}
                        style={{ background: yarn[c] }}
                        onClick={() => setPicked({ ...picked, [p.id]: c })}
                      />
                    ))}
                    <span className="color-name">{colorOf(p)}</span>
                  </div>
                  <div className="card-foot">
                    <span className="price">${p.price}</span>
                    <button className="btn" onClick={() => add(p)}>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside className="cart">
          <h2>Your basket</h2>
          {cart.length === 0 ? (
            <p className="empty">Your basket is empty. Choose a piece you love.</p>
          ) : (
            <>
              <ul>
                {cart.map((i) => (
                  <li key={i.key}>
                    <span className="thumb" style={{ background: yarn[i.color] }}>{i.emoji}</span>
                    <div className="info">
                      <strong>{i.name}</strong>
                      <span>{i.color} · ${i.price * i.qty}</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => change(i.key, -1)} aria-label="Remove one">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => change(i.key, 1)} aria-label="Add one">+</button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="total">
                <span>Total</span>
                <strong>${getTotal(cart)}</strong>
              </div>
              <button className="btn checkout">Place order</button>
              <button className="clear" onClick={() => setCart([])}>Clear basket</button>
            </>
          )}
        </aside>
      </div>

      <footer className="footer">Every piece is made to order and takes 5 to 7 days to crochet.</footer>
    </div>
  )
}