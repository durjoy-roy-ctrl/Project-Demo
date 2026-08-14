import { Link } from 'react-router-dom'

const stats = [
  { num: '4,208', label: 'Active listings' },
  { num: '61', label: 'Districts covered' },
  { num: '99.2%', label: 'On-time delivery' },
]

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">Fuel, traded directly</p>
          <h1>Buy and sell petrol without the middleman markup.</h1>
          <p className="lede">
            OctaneLink connects verified fuel sellers with nearby buyers —
            compare live prices, place an order, or list your own supply
            in minutes.
          </p>
          <div className="hero-actions">
            <Link to="/buy" className="btn btn-primary">Browse Listings</Link>
            <Link to="/sell" className="btn btn-ghost">Sell Fuel</Link>
          </div>
        </div>

        <div className="gauge-wrap">
          <div className="gauge">
            <svg viewBox="0 0 260 260">
              <circle cx="130" cy="130" r="112" fill="none" stroke="#234750" strokeWidth="14" />
              <circle
                cx="130" cy="130" r="112" fill="none"
                stroke="#ff7a29" strokeWidth="14"
                strokeDasharray="527"
                strokeDashoffset="132"
                strokeLinecap="round"
                transform="rotate(-90 130 130)"
              />
              <g className="needle">
                <line x1="130" y1="130" x2="130" y2="42" stroke="#ffc857" strokeWidth="4" strokeLinecap="round" />
                <circle cx="130" cy="130" r="8" fill="#ffc857" />
              </g>
            </svg>
            <div className="gauge-readout">
              <span className="price">৳124.50</span>
              <span className="unit">Avg. price / litre</span>
            </div>
          </div>
        </div>
      </section>

      <div className="stat-strip">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num">{s.num}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="section">
        <h2 className="section-title">Available fuel types</h2>
        <p className="section-sub">
          A quick look at what's moving on the platform right now. Head to
          the Buy page for full listings and seller details.
        </p>
        <div className="grid">
          <div className="card">
            <div className="fuel-type">Octane</div>
            <div className="price">৳132<span> / litre</span></div>
            <p>High-performance fuel for petrol engines, sourced from verified regional depots.</p>
            <Link to="/buy" className="btn btn-ghost btn-block">View sellers</Link>
          </div>
          <div className="card">
            <div className="fuel-type">Petrol</div>
            <div className="price">৳124<span> / litre</span></div>
            <p>Standard unleaded petrol, the most commonly listed fuel type on OctaneLink.</p>
            <Link to="/buy" className="btn btn-ghost btn-block">View sellers</Link>
          </div>
          <div className="card">
            <div className="fuel-type">Diesel</div>
            <div className="price">৳109<span> / litre</span></div>
            <p>Bulk diesel supply, popular with transport and generator operators.</p>
            <Link to="/buy" className="btn btn-ghost btn-block">View sellers</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
