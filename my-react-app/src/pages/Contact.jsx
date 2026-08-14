import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <main className="container">
      <section className="section">
        <p className="eyebrow">Get in touch</p>
        <h2 className="section-title">Questions about OctaneLink?</h2>
        <p className="section-sub">
          Send us a message and we'll get back to you.
        </p>

        {sent && (
          <div className="success-banner">
            Message sent — thanks for reaching out.
          </div>
        )}

        <form className="form-panel" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="cname">Your name</label>
            <input id="cname" name="cname" required />
          </div>
          <div className="field">
            <label htmlFor="cemail">Email</label>
            <input id="cemail" name="cemail" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="cmessage">Message</label>
            <textarea id="cmessage" name="cmessage" rows="4" required />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Send Message
          </button>
        </form>
      </section>
    </main>
  )
}
