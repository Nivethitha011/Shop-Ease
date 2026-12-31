import { useEffect, useState } from 'react'
import hero from './assets/hero.jpg'
import './App.css'

const toy = (id, name, price, category, age, about) =>
  ({ id, name, price, category, age, about, image: `${import.meta.env.BASE_URL}images/${id}.jpg` })

const products = [
  toy('teddy', 'Cream teddy bear', 699, 'Soft toys', '1+', 'A plush cream bear with a satin bow.'),
  toy('penguin', 'Happy penguin plush', 549, 'Soft toys', '1+', 'A soft, smiling penguin to cuddle.'),
  toy('ball', 'Soft colour ball', 249, 'Soft toys', '1+', 'A cushiony patchwork ball for indoor play.'),
  toy('kristal', 'BFF Kristal doll', 1999, 'Dolls', '4+', 'A fashion doll with outfits and accessories.'),
  toy('volleyball', 'Volleyball player doll', 899, 'Dolls', '3+', 'A sporty doll with her own volleyball.'),
  toy('flashcards', 'Talking flash cards', 799, 'Learning', '2+', 'Insert a card to hear the word.'),
  toy('cube', '3x3 speed cube', 299, 'Puzzles', '6+', 'A smooth-turning stickerless cube.'),
  toy('doctor', 'Doctor play set', 999, 'Pretend play', '3+', 'A carry case with toy medical tools.'),
]
const categories = [...new Set(products.map(p => p.category))]
const rupees = n => '₹' + n.toLocaleString('en-IN')

function ToyImg({ toy, ...props }) {
  return <img {...props} src={toy.image} alt={toy.name} />
}

function Header({ count }) {
  return (
    <header className="header">
      <a className="logo" href="#/"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />ShopEase</a>
      <nav>
        <a className="nb" href="#/">Home</a><a className="nb" href="#/shop">Shop</a><a className="nb" href="#/signin">Sign in</a>
        <a className="nb cart" href="#/bag">Cart ({count})</a>
      </nav>
    </header>
  )
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="card">
      <a href={`#/product/${product.id}`}>
        <ToyImg toy={product} />
        <h3>{product.name}</h3>
      </a>
      <p>{rupees(product.price)}, age {product.age}</p>
      <button className="btn" onClick={() => onAdd(product.id)}>Add to cart</button>
    </article>
  )
}

function Home({ onAdd }) {
  return (
    <>
      <section className="hero banner">
        <div>
          <h1>Toys that get played with</h1>
          <p>Soft toys, dolls, puzzles and more for ages 1 and up.</p>
          <a className="btn" href="#/shop">Shop all toys</a>
        </div>
        <img src={hero} alt="Teddy bear, penguin, flash cards, cube and doctor set" />
      </section>
      <ul className="perks"><li>🚚 Free delivery</li><li>💵 Cash on delivery</li><li>↩️ Easy 7-day returns</li></ul>
      <h2>Shop by category</h2>
      <div className="tiles">
        {categories.map(c => <a key={c} href={`#/shop/${encodeURIComponent(c)}`}><ToyImg toy={products.find(p => p.category === c)} />{c}</a>)}
      </div>
      <h2>Favourites on the shelf</h2>
      <div className="grid">{products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}</div>
    </>
  )
}

function Shop({ start, onAdd }) {
  const [category, setCategory] = useState(start || 'All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const list = products.filter(p => (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase()))
  if (sort !== 'featured') list.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  return (
    <>
      <h2>All toys</h2>
      <div className="filters">
        <input aria-label="Search toys" placeholder="Search toys" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
          {['All', ...categories].map(c => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length === 0 && <p>No toys match. Try another name or category.</p>}
      <div className="grid">{list.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}</div>
    </>
  )
}

function Product({ id, onAdd }) {
  const p = products.find(x => x.id === id)
  if (!p) return <p>Toy not found. <a href="#/shop">Back to the shop</a></p>
  return (
    <section className="hero">
      <ToyImg className="panel" toy={p} />
      <div>
        <h1>{p.name}</h1>
        <p>{p.about}</p>
        <p>{p.category}, age {p.age}</p>
        <h2>{rupees(p.price)}</h2>
        <button className="btn" onClick={() => onAdd(p.id)}>Add to cart</button>
      </div>
    </section>
  )
}

function Bag({ bag, setQty }) {
  const items = products.filter(p => bag[p.id])
  const total = items.reduce((s, p) => s + p.price * bag[p.id], 0)
  if (!items.length) return <p>Your cart is empty. <a href="#/shop">Pick a toy</a></p>
  return (
    <>
      <h2>Your cart</h2>
      {items.map(p => (
        <div className="row" key={p.id}>
          <ToyImg toy={p} />
          <span>{p.name}</span>
          <button aria-label={`Fewer ${p.name}`} onClick={() => setQty(p.id, bag[p.id] - 1)}>−</button>
          <span>{bag[p.id]}</span>
          <button aria-label={`More ${p.name}`} onClick={() => setQty(p.id, bag[p.id] + 1)}>+</button>
          <strong>{rupees(p.price * bag[p.id])}</strong>
        </div>
      ))}
      <h3>Total: {rupees(total)}</h3>
      <a className="btn" href="#/checkout">Checkout</a>
    </>
  )
}

const Field = ({ label, ...props }) => <label>{label}<input required {...props} /></label>

function Checkout({ bag, onOrder }) {
  const [pay, setPay] = useState('Cash on delivery')
  const items = products.filter(p => bag[p.id])
  return (
    <form className="checkout" onSubmit={e => { e.preventDefault(); onOrder() }}>
      <div className="box">
        <h2>Delivery address</h2>
        <Field label="Full name" />
        <Field label="Phone" type="tel" pattern="[0-9]{10}" title="10 digits" />
        <Field label="Address" />
        <Field label="PIN code" pattern="[0-9]{6}" title="6 digits" />
        <h2>Payment</h2>
        {['Cash on delivery', 'UPI', 'Card'].map(m => (
          <label className="pay" key={m}><input type="radio" name="pay" checked={pay === m} onChange={() => setPay(m)} />{m}</label>
        ))}
        <small>Demo store: no money is taken.</small>
      </div>
      <aside className="box">
        <h2>Order summary</h2>
        {items.map(p => <p className="line" key={p.id}><span>{p.name} × {bag[p.id]}</span><b>{rupees(p.price * bag[p.id])}</b></p>)}
        <p className="line total"><span>Total</span><b>{rupees(items.reduce((s, p) => s + p.price * bag[p.id], 0))}</b></p>
        <button className="btn">Place order</button>
      </aside>
    </form>
  )
}

function SignIn() {
  return (
    <div className="login">
      <div className="art">
        <h2>Welcome to ShopEase</h2>
        <img src={hero} alt="" />
      </div>
      <form onSubmit={e => { e.preventDefault(); location.hash = '#/' }}>
        <h2>Sign in</h2>
        <Field label="Email" type="email" />
        <Field label="Password" type="password" />
        <button className="btn">Sign in</button>
        <small>Demo only: nothing is sent or saved.</small>
      </form>
    </div>
  )
}

function Done() {
  return (
    <div className="done" role="status">
      <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" /><path d="M28 52l15 15 30-32" /></svg>
      <h1>Order placed!</h1>
      <p>Thank you for shopping. Your toys are getting packed.</p>
      <a className="btn" href="#/shop">Continue shopping</a>
    </div>
  )
}

const load = () => { try { return JSON.parse(localStorage.getItem('bag')) || {} } catch { return {} } }

function App() {
  const [hash, setHash] = useState(location.hash)
  const [bag, setBag] = useState(load)

  const [toast, setToast] = useState(null)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    const go = () => { setHash(location.hash); scrollTo(0, 0) }
    addEventListener('hashchange', go)
    return () => removeEventListener('hashchange', go)
  }, [])
  useEffect(() => localStorage.setItem('bag', JSON.stringify(bag)), [bag])

  const setQty = (id, n) => setBag(b => ({ ...b, [id]: Math.max(0, n) }))
  const add = id => {
    setBag(b => ({ ...b, [id]: (b[id] || 0) + 1 }))
    setToast({ name: products.find(p => p.id === id).name, at: Date.now() })
  }
  const [, page = '', arg] = hash.split('/')
  const count = Object.values(bag).reduce((a, b) => a + b, 0)

  const views = {
    '': <Home onAdd={add} />,
    shop: <Shop key={arg} start={arg && decodeURIComponent(arg)} onAdd={add} />,
    product: <Product id={arg} onAdd={add} />,
    bag: <Bag bag={bag} setQty={setQty} />,
    checkout: count ? <Checkout bag={bag} onOrder={() => { setBag({}); location.hash = '#/done' }} /> : <Bag bag={bag} setQty={setQty} />,
    signin: <SignIn />,
    done: <Done />,
  }
  return (
    <>
      <Header count={count} />
      <main>{views[page] || views['']}</main>
      {toast && (
        <div className="toast" role="status" key={toast.at}>
          <span>✅ {toast.name} added to cart</span><a href="#/bag">View cart</a>
        </div>
      )}
    </>
  )
}

export default App
