import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { items, placeOrder } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState({ fullName: '', phone: '', street: '', city: '', payment: 'Cash on Delivery' })

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const total = items.reduce((sum, i) => sum + i.pricePerLitre * i.litres, 0)

  function handleChange(e) {
    const { name, value } = e.target
    setAddress((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    placeOrder(address)
    navigate('/order-confirmation')
  }

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Almost there</p>
        <h2 className="section-title">Checkout</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 32 }}>
          <form className="form-panel" onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
            <div className="field">
              <label htmlFor="fullName">Full name</label>
              <input id="fullName" name="fullName" value={address.fullName} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone number</label>
              <input id="phone" name="phone" value={address.phone} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="street">Delivery address</label>
              <input id="street" name="street" value={address.street} onChange={handleChange} placeholder="House, road, area" required />
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input id="city" name="city" value={address.city} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="payment">Payment method</label>
              <select id="payment" name="payment" value={address.payment} onChange={handleChange}>
                <option>Cash on Delivery</option>
                <option>bKash</option>
                <option>Nagad</option>
                <option>Card</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-block">Place Order — ৳{total.toLocaleString()}</button>
          </form>

          <div className="form-panel" style={{ maxWidth: '100%', height: 'fit-content' }}>
            <h3 style={{ fontSize: 16, textTransform: 'none', letterSpacing: 0, marginBottom: 16 }}>Order Summary</h3>
            {items.map((i) => (
              <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 10, color: 'var(--text-dim)' }}>
                <span>{i.seller} ({i.litres}L)</span>
                <span>৳{(i.pricePerLitre * i.litres).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--line)', marginTop: 12, paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
              <span>Total</span>
              <span className="price">৳{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
