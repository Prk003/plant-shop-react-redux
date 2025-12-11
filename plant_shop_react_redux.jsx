# Plant Shop — React + Redux Toolkit (single-file repo layout)

This document contains a complete React + Redux Toolkit project you can copy into a new repository. It uses React, Redux Toolkit, React Router, and Tailwind CSS. The project implements the full assignment requirements: landing page, product listing, cart, header, add-to-cart behavior, grouped categories, and all cart controls.

---

## package.json

```json
{
  "name": "plant-shop",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.14.1",
    "@reduxjs/toolkit": "^1.9.5",
    "react-redux": "^8.1.1"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "tailwindcss": "^3.5.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## Project structure (place these files under `src/`)

```
src/
  main.jsx
  App.jsx
  index.css
  data/products.js
  store/store.js
  store/cartSlice.js
  store/productsSlice.js
  pages/Landing.jsx
  pages/ProductListing.jsx
  pages/CartPage.jsx
  components/Header.jsx
  components/ProductCard.jsx
  components/CategorySection.jsx
```

---

## tailwind.config.cjs (root)

```js
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
  plugins: [],
}
```

## postcss.config.cjs (root)

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## src/main.jsx

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import store from './store/store'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)
```

---

## src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
body { @apply bg-gray-50 text-gray-900; }
```

---

## src/data/products.js

```js
// 6 unique houseplants grouped into categories
const products = [
  {
    id: 'p1',
    name: 'Monstera Deliciosa',
    price: 25.0,
    category: 'Indoor',
    thumbnail: 'https://images.unsplash.com/photo-1524594154900-0b9b8e3f2c6b?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: 'p2',
    name: 'Fiddle Leaf Fig',
    price: 45.0,
    category: 'Indoor',
    thumbnail: 'https://images.unsplash.com/photo-1543274055-90f6e3a7d4f6?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: 'p3',
    name: 'Aloe Vera',
    price: 12.0,
    category: 'Succulents',
    thumbnail: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: 'p4',
    name: 'Snake Plant',
    price: 18.0,
    category: 'Air Purifying',
    thumbnail: 'https://images.unsplash.com/photo-1546484959-f7b9a6b6c1a5?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: 'p5',
    name: 'Peace Lily',
    price: 22.0,
    category: 'Flowering',
    thumbnail: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=400&q=60'
  },
  {
    id: 'p6',
    name: 'Jade Plant',
    price: 15.0,
    category: 'Succulents',
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=60'
  }
]

export default products
```

---

## src/store/productsSlice.js

```js
import { createSlice } from '@reduxjs/toolkit'
import products from '../data/products'

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: products
  },
  reducers: {}
})

export default productsSlice.reducer
```

---

## src/store/cartSlice.js

```js
import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    // items keyed by product id: { id, name, price, thumbnail, quantity }
    items: {}
  },
  reducers: {
    addToCart(state, action) {
      const p = action.payload
      if (state.items[p.id]) {
        state.items[p.id].quantity += 1
      } else {
        state.items[p.id] = { ...p, quantity: 1 }
      }
    },
    increaseQuantity(state, action) {
      const id = action.payload
      if (state.items[id]) state.items[id].quantity += 1
    },
    decreaseQuantity(state, action) {
      const id = action.payload
      if (!state.items[id]) return
      state.items[id].quantity -= 1
      if (state.items[id].quantity <= 0) delete state.items[id]
    },
    removeItem(state, action) {
      const id = action.payload
      if (state.items[id]) delete state.items[id]
    },
    clearCart(state) {
      state.items = {}
    }
  }
})

export const { addToCart, increaseQuantity, decreaseQuantity, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
```

---

## src/store/store.js

```js
import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './productsSlice'
import cartReducer from './cartSlice'

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer
  }
})

export default store
```

---

## src/components/Header.jsx

```jsx
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const cartItems = useSelector((state) => state.cart.items)
  const totalCount = Object.values(cartItems).reduce((s, it) => s + it.quantity, 0)
  const location = useLocation()

  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/" className="text-2xl font-bold">Plant Boutique</Link>
        <nav className="hidden md:flex gap-3 text-sm text-gray-600">
          <Link to="/" className={location.pathname === '/' ? 'underline' : ''}>Products</Link>
          <Link to="/cart" className={location.pathname === '/cart' ? 'underline' : ''}>Cart</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/cart" className="relative inline-flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 6M7 13l-2 5h14"/>
          </svg>
          <span className="ml-2 text-sm">Cart</span>
          <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs px-2 rounded-full">{totalCount}</span>
        </Link>
      </div>
    </header>
  )
}
```

---

## src/components/ProductCard.jsx

```jsx
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const inCart = useSelector((state) => !!state.cart.items[product.id])

  function handleAdd() {
    dispatch(addToCart(product))
  }

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <img src={product.thumbnail} alt={product.name} className="h-40 w-full object-cover rounded" />
      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">${product.price.toFixed(2)}</p>
      <button
        onClick={handleAdd}
        disabled={inCart}
        className={`mt-auto py-2 px-3 rounded ${inCart ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
      >
        {inCart ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  )
}
```

---

## src/components/CategorySection.jsx

```jsx
import React from 'react'
import ProductCard from './ProductCard'

export default function CategorySection({ title, products }) {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}
```

---

## src/pages/Landing.jsx

```jsx
import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center p-8">
      <div className="bg-white/80 backdrop-blur rounded-lg p-8 max-w-3xl text-center">
        <h1 className="text-4xl font-bold mb-4">Plant Boutique</h1>
        <p className="mb-6">We curate the best houseplants to add life to your home. From easy-care succulents to statement leafy plants — find your perfect green companion.</p>
        <Link to="/products" className="inline-block bg-green-600 text-white px-6 py-3 rounded shadow">Get Started</Link>
      </div>
    </div>
  )
}
```

---

## src/pages/ProductListing.jsx

```jsx
import React from 'react'
import { useSelector } from 'react-redux'
import CategorySection from '../components/CategorySection'

export default function ProductListing() {
  const products = useSelector((state) => state.products.items)

  // group by category
  const grouped = products.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || []
    acc[p.category].push(p)
    return acc
  }, {})

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Shop Plants</h1>
      {Object.entries(grouped).map(([cat, items]) => (
        <CategorySection key={cat} title={cat} products={items} />
      ))}
    </div>
  )
}
```

---

## src/pages/CartPage.jsx

```jsx
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeItem } from '../store/cartSlice'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const itemsObj = useSelector((state) => state.cart.items)
  const items = Object.values(itemsObj)
  const dispatch = useDispatch()

  const totalItems = items.reduce((s, it) => s + it.quantity, 0)
  const totalCost = items.reduce((s, it) => s + it.quantity * it.price, 0)

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
      <div className="mb-4">Total Items: <strong>{totalItems}</strong></div>
      <div className="mb-6">Total Cost: <strong>${totalCost.toFixed(2)}</strong></div>

      <div className="space-y-4">
        {items.length === 0 && (
          <div className="bg-white p-6 rounded shadow text-center">
            Your cart is empty. <Link to="/products" className="text-green-600 underline">Continue shopping</Link>
          </div>
        )}

        {items.map(it => (
          <div key={it.id} className="bg-white p-4 rounded shadow flex items-center gap-4">
            <img src={it.thumbnail} alt={it.name} className="w-20 h-20 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm text-gray-600">Unit Price: ${it.price.toFixed(2)}</div>
            </div>

            <div className="flex items-center gap-2">
              <button aria-label="decrease" onClick={() => dispatch(decreaseQuantity(it.id))} className="px-3 py-1 bg-gray-200 rounded">-</button>
              <div className="w-8 text-center">{it.quantity}</div>
              <button aria-label="increase" onClick={() => dispatch(increaseQuantity(it.id))} className="px-3 py-1 bg-gray-200 rounded">+</button>
            </div>

            <div className="w-24 text-right">${(it.price * it.quantity).toFixed(2)}</div>

            <div className="flex flex-col gap-2">
              <button onClick={() => dispatch(removeItem(it.id))} className="text-sm text-red-600 underline">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={() => alert('Coming Soon')} className="bg-blue-600 text-white px-4 py-2 rounded">Checkout</button>
        <Link to="/products" className="px-4 py-2 border rounded">Continue Shopping</Link>
      </div>
    </div>
  )
}
```

---

## src/App.jsx

```jsx
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Landing from './pages/Landing'
import ProductListing from './pages/ProductListing'
import CartPage from './pages/CartPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
```

---

## README (instructions to run)

```md
# Plant Shop

## Setup

1. Install dependencies: `npm install` or `yarn`
2. Start dev server: `npm run start` (Vite)
3. Visit http://localhost:5173

This project uses:
- React 18
- React Router v6
- Redux Toolkit
- Tailwind CSS

Check the `src/data/products.js` to edit plant data.
```

---

## Notes & Grading checklist mapping

- GitHub: push all files to a public repo and include this README.
- Redux: `store/store.js`, `store/cartSlice.js`, `store/productsSlice.js` included.
- Landing: `pages/Landing.jsx` has background, company name, paragraph, and Get Started link to `/products`.
- Product listing: `pages/ProductListing.jsx` displays 6 products grouped by category. `components/ProductCard.jsx` shows thumbnail, name, price, and Add to Cart.
- Add to Cart behavior: implemented in `cartSlice` and `ProductCard` — header count updates; button disabled when item in cart.
- Header: `components/Header.jsx` present on all pages and shows live item count and navigation.
- Cart page: `pages/CartPage.jsx` shows thumbnails, names, unit price, increase/decrease, delete, totals, checkout message, and continue shopping link.

---

If you want, I can:
- Export this as a ready-to-upload zip (instructions),
- Generate Git commands to create the repository and push it to GitHub,
- Or convert the styling from Tailwind to plain CSS.

