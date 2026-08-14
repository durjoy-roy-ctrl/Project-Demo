import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { items, removeFromCart, updateLitres } = useCart()
  const navigate = useNavigate()
  const total = items.reduce((sum, i) => sum + i.pricePerLitre * i.litres, 0)

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Your order</p>
        <h2 className="section-title">Cart</h2>

        {items.length === 0 ? (
          <div className="form-panel" style={{ textAlign: 'center', maxWidth: 480 }}>
            <p className="section-sub" style={{ margin: '0 0 16px' }}>Your cart is empty.</p>
            <Link to="/buy" className="btn btn-primary">Browse Listings</Link>
          </div>
        ) : (
          <>
            <div className="listings" style={{ marginBottom: 24 }}>
              {items.map((i) => (
                <div className="listing-row" key={i.id} style={{ gridTemplateColumns: '1.5fr 1fr 1fr auto' }}>
                  <div>
                    <div className="seller">{i.seller}</div>
                    <div className="meta">{i.type} · ৳{i.pricePerLitre}/L</div>
                  </div>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={i.litres}
                      onChange={(e) => updateLitres(i.id, parseInt(e.target.value) || 1)}
                      style={{
                        width: 80, padding: '8px 10px', borderRadius: 6,
                        border: '1px solid var(--line)', background: 'var(--ink)', color: 'var(--text)'
                      }}
                    />
                    <span className="meta" style={{ marginLeft: 6 }}>litres</span>
                  </div>
                  <div className="price">৳{(i.pricePerLitre * i.litres).toLocaleString()}</div>
                  <button className="btn btn-ghost" onClick={() => removeFromCart(i.id)}>Remove</button>
                </div>
              ))}
            </div>

            <div className="form-panel" style={{ maxWidth: 420, marginLeft: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="meta">Items</span>
                <span>{items.length}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, fontSize: 20, fontWeight: 700 }}>
                <span>Total</span>
                <span className="price">৳{total.toLocaleString()}</span>
              </div>
              <button className="btn btn-primary btn-block" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
