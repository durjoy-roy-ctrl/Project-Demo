import { useState } from 'react'

const initialForm = {
  name: '',
  fuelType: 'Petrol',
  quantity: '',
  price: '',
  location: '',
}

export default function Sell() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">List your supply</p>
        <h2 className="section-title">Sell fuel on OctaneLink</h2>
        <p className="section-sub">
          Fill in your listing details below. Buyers nearby will be able to
          find and order from you directly.
        </p>

        {submitted && (
          <div className="success-banner">
            Your listing was submitted for review. It'll appear on the Buy
            page once approved.
          </div>
        )}

        <form className="form-panel" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Seller / business name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Karim Fuel Depot"
              required
            />
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="fuelType">Fuel type</label>
              <select id="fuelType" name="fuelType" value={form.fuelType} onChange={handleChange}>
                <option>Petrol</option>
                <option>Octane</option>
                <option>Diesel</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="quantity">Quantity (litres)</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                value={form.quantity}
                onChange={handleChange}
                placeholder="500"
                required
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="price">Price per litre (৳)</label>
              <input
                id="price"
                name="price"
                type="number"
                min="1"
                value={form.price}
                onChange={handleChange}
                placeholder="124"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Mirpur, Dhaka"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Submit Listing
          </button>
        </form>
      </section>
    </main>
  )
}
