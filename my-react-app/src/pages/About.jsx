const steps = [
  { n: '01', title: 'Sellers list their supply', desc: 'Depots and individual sellers post fuel type, quantity, price, and location.' },
  { n: '02', title: 'Buyers compare listings', desc: 'Filter by fuel type and location to find the best nearby price.' },
  { n: '03', title: 'Order directly', desc: 'Send an order request straight to the seller — no middleman markup.' },
  { n: '04', title: 'Fuel changes hands', desc: 'Buyer and seller coordinate pickup or delivery on their own terms.' },
]

export default function About() {
  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">How it works</p>
        <h2 className="section-title">A direct line between buyers and sellers</h2>

        <div className="about-grid">
          <div>
            <p className="section-sub">
              OctaneLink was built to cut out unnecessary markup in local
              fuel trading. Instead of routing every transaction through a
              fixed retailer, sellers with spare supply can list it directly,
              and buyers nearby can compare and order in a few taps.
            </p>
            <p className="section-sub">
              This is a class project (CSE2200) built to demonstrate
              multi-page navigation in React using React Router — pages for
              Home, Buy, Sell, About, and Contact, all sharing one navbar
              and layout.
            </p>
          </div>

          <div>
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <div className="num">{s.n}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
