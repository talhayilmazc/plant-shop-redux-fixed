
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectTotalCount } from '../store/slices/cartSlice'

export default function Header() {
  const count = useSelector(selectTotalCount)
  const loc = useLocation()
  return (
    <header>
      <div className="container nav">
        <Link to="/" className="brand">GreenNest</Link>
        <nav className="nav-links">
          {loc.pathname !== '/products' && <Link to="/products">Products</Link>}
          {loc.pathname !== '/cart' && <Link to="/cart">Cart</Link>}
          <Link to="/cart" className="cart-icon" aria-label="Shopping cart">
            🛒
            <span className="badge">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
