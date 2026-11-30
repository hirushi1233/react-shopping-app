import { useState } from 'react'
import { getTotal } from './utils'
import './App.css'

const products = [
  { id: 1, name: 'T-Shirt', price: 15 },
  { id: 2, name: 'Sneakers', price: 60 },
  { id: 3, name: 'Backpack', price: 35 },
]

export default function App() {
  const [cart, setCart] = useState([])

  return (
    <div className="app">
      <h1>Shopping App</h1>
      <div className="products">
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            <button onClick={() => setCart([...cart, p])}>Add to cart</button>
          </div>
        ))}
      </div>
      <h2>Cart ({cart.length} items)</h2>
      <p>Total: ${getTotal(cart)}</p>
      <button onClick={() => setCart([])}>Clear cart</button>
    </div>
  )
}