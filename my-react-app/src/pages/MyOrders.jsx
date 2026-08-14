import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function MyOrders() {
  const { orders } = useCart()

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Order history</p>
        <h2 className="section-title">My Orders</h2>

        {orders.length === 0 ? (
          <div className="form-panel" style={{ maxWidth: 480 }}>
            <p className="section-sub" style={{ margin: '0 0 16px' }}>You haven't placed any orders yet.</p>
            <Link to="/buy" className="btn btn-primary">Browse Listings</Link>
          </div>
        ) : (
          <div className="listings">
            {orders.map((o) => (
              <div key={o.id} className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontWeight: 700 }}>Order #{o.id.toString().slice(-6)}</span>
                  <span className="meta">{o.date}</span>
                </div>
                {o.items.map((i) => (
                  <div key={i.id} className="meta" style={{ marginBottom: 4 }}>
                    {i.seller} — {i.type}, {i.litres}L
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                  <span style={{ color: 'var(--amber)', fontSize: 13, fontWeight: 600 }}>{o.status}</span>
                  <span className="price" style={{ fontWeight: 700 }}>৳{o.total.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
