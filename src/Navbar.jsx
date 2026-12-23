
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
        Hospital Management
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
        <div className="navbar-nav ms-auto gap-lg-3">
          <Link className="nav-link" to="/" onClick={closeMenu}>Home</Link>
          <Link className="nav-link" to="/login" onClick={closeMenu}>Login</Link>
          <Link className="nav-link" to="/register" onClick={closeMenu}>Register</Link>
          <Link className="nav-link" to="/patients" onClick={closeMenu}>Patients</Link>
          <Link className="nav-link" to="/add-doctor" onClick={closeMenu}>Add Doctor</Link>
        </div>
      </div>
    </nav>
  )
}