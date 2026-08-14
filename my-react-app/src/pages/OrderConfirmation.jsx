import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function OrderConfirmation() {
  const { orders } = useCart()
  const latest = orders[0]

  return (
    <main className="container">
      <section className="section" style={{ display: 'flex', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ maxWidth: 480 }}>
          <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>
          <h2 className="section-title" style={{ fontSize: 30 }}>Order placed successfully!</h2>
          {latest ? (
            <p className="section-sub" style={{ margin: '12px auto' }}>
              Order #{latest.id.toString().slice(-6)} for ৳{latest.total.toLocaleString()} has
              been sent to the seller(s). You'll be contacted at the number you provided.
            </p>
          ) : (
            <p className="section-sub" style={{ margin: '12px auto' }}>No recent order found.</p>
          )}
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/orders" className="btn btn-primary">View My Orders</Link>
            <Link to="/buy" className="btn btn-ghost">Continue Shopping</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
