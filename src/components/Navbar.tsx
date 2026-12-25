
import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenu = () => setMenuOpen(false)

  const goToSection = (section: string) => {
    closeMenu()

    if (location.pathname === '/portfolio') {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
      })
    } else {
      navigate('/portfolio', {
        state: { scrollTo: section },
      })
    }
  }

  return (
    <header className="navbar">
      <Link to="/portfolio" className="nav-logo" onClick={closeMenu}>
        BuiltbyNur<span>.</span>
      </Link>

      <button
        type="button"
        className="nav-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
        <NavLink to="/portfolio" onClick={closeMenu}>
          Home
        </NavLink>

        <button type="button" onClick={() => goToSection('about')}>
          About
        </button>

        <button type="button" onClick={() => goToSection('projects')}>
          Projects
        </button>

        <button type="button" onClick={() => goToSection('contact')}>
          Contact
        </button>
      </nav>

      <a href="mailto:sjamerahkhalid@gmail.com" className="nav-cta">
        Let's talk <ArrowUpRight size={16} />
      </a>
    </header>
  )
}

export default Navbar
