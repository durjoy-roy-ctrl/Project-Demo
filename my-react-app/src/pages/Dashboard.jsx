import { useState } from 'react'
import { Link } from 'react-router-dom'

const myListings = [
  { id: 1, type: 'Petrol', qty: '500 L', price: 124, status: 'Active' },
  { id: 2, type: 'Octane', qty: '150 L', price: 132, status: 'Active' },
  { id: 3, type: 'Diesel', qty: '0 L', price: 109, status: 'Sold out' },
]

const incomingOrders = [
  { id: 101, buyer: 'Nusrat Jahan', type: 'Petrol', litres: 60, total: 7440 },
  { id: 102, buyer: 'Tanvir Ahmed', type: 'Octane', litres: 30, total: 3960 },
]

export default function Dashboard() {
  const [tab, setTab] = useState('listings')

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Seller dashboard</p>
        <h2 className="section-title">Manage your listings</h2>

        <div className="hero-actions" style={{ margin: '24px 0' }}>
          <button
            className={tab === 'listings' ? 'btn btn-primary' : 'btn btn-ghost'}
            onClick={() => setTab('listings')}
          >
            My Listings
          </button>
          <button
            className={tab === 'orders' ? 'btn btn-primary' : 'btn btn-ghost'}
            onClick={() => setTab('orders')}
          >
            Incoming Orders
          </button>
          <Link to="/sell" className="btn btn-ghost">+ Add New Listing</Link>
        </div>

        {tab === 'listings' && (
          <div className="listings">
            {myListings.map((l) => (
              <div className="listing-row" key={l.id} style={{ gridTemplateColumns: '1fr 1fr 1fr auto' }}>
                <div className="seller">{l.type}</div>
                <div className="meta">{l.qty} left</div>
                <div className="price">৳{l.price}/L</div>
                <span style={{ color: l.status === 'Active' ? 'var(--amber)' : 'var(--text-dim)', fontSize: 13, fontWeight: 600 }}>
                  {l.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === 'orders' && (
          <div className="listings">
            {incomingOrders.map((o) => (
              <div className="listing-row" key={o.id} style={{ gridTemplateColumns: '1.3fr 1fr 1fr auto' }}>
                <div className="seller">{o.buyer}</div>
                <div className="meta">{o.type}, {o.litres}L</div>
                <div className="price">৳{o.total.toLocaleString()}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: 13 }}>Accept</button>
                  <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: 13 }}>Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
