import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Buy Fuel' },
  { to: '/sell', label: 'Sell Fuel' },
  { to: '/about', label: 'How It Works' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { items } = useCart()
  const { user } = useAuth()
  const cartCount = items.length

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          Octane<span className="dot">Link</span>
        </NavLink>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink to="/cart" className="cart-link" title="Cart">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>

          {user ? (
            <NavLink to="/profile" className="nav-user">
              {user.name}
            </NavLink>
          ) : (
            <NavLink to="/login" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: 14 }}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
