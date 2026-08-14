import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const listings = [
  { id: 1, seller: 'Karim Fuel Depot', type: 'Petrol', qty: '500 L', pricePerLitre: 124, location: 'Mirpur, Dhaka' },
  { id: 2, seller: 'Ashraf & Sons', type: 'Octane', qty: '200 L', pricePerLitre: 132, location: 'Gulshan, Dhaka' },
  { id: 3, seller: 'Rupganj Traders', type: 'Diesel', qty: '1200 L', pricePerLitre: 109, location: 'Rupganj, Narayanganj' },
  { id: 4, seller: 'Chattogram Fuel Co.', type: 'Petrol', qty: '800 L', pricePerLitre: 123, location: 'Agrabad, Chattogram' },
  { id: 5, seller: 'Sylhet Bulk Supply', type: 'Diesel', qty: '600 L', pricePerLitre: 110, location: 'Zindabazar, Sylhet' },
]

const fuelTypes = ['All', 'Petrol', 'Octane', 'Diesel']

export default function Buy() {
  const [filter, setFilter] = useState('All')
  const [added, setAdded] = useState(null)
  const { addToCart } = useCart()

  const filtered = filter === 'All'
    ? listings
    : listings.filter((l) => l.type === filter)

  function handleAdd(listing) {
    addToCart(listing, 50)
    setAdded(listing.id)
    setTimeout(() => setAdded(null), 1200)
  }

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Marketplace</p>
        <h2 className="section-title">Buy fuel from verified sellers</h2>
        <p className="section-sub">
          Filter by fuel type to find the right listing near you.
        </p>

        <div className="hero-actions" style={{ marginBottom: 28 }}>
          {fuelTypes.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={filter === type ? 'btn btn-primary' : 'btn btn-ghost'}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="listings">
          {filtered.map((l) => (
            <div className="listing-row" key={l.id}>
              <div>
                <div className="seller">{l.seller}</div>
                <div className="meta">{l.location}</div>
              </div>
              <div className="meta">{l.type}</div>
              <div className="meta">{l.qty} available</div>
              <div className="price">৳{l.pricePerLitre}/L</div>
              <button className="btn btn-primary" onClick={() => handleAdd(l)}>
                {added === l.id ? 'Added ✓' : 'Add to Cart'}
              </button>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="section-sub">No listings match this fuel type right now.</p>
          )}
        </div>
      </section>
    </main>
  )
}
