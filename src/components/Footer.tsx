
import { ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <a href="/" className="footer-logo">
            BuiltbyNur<span>.</span>
          </a>
          <p>Thoughtful technology. Practical solutions.</p>
        </div>

        <a href="mailto:sjamerahkhalid@gmail.com" className="footer-email">
          Get in touch <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BuiltbyNur. All rights reserved.</p>
        <p>Designed & built with care.</p>
      </div>
    </footer>
  )
}

export default Footer
