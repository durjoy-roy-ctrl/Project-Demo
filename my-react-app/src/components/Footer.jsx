export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <span>© {new Date().getFullYear()} OctaneLink</span>
        <span>Built with React &amp; React Router</span>
      </div>
    </footer>
  )
}
