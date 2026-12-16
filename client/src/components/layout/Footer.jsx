import { Link } from 'react-router-dom';
import '../../styles/Footer.css';

function Footer() {
  return (
    <footer className="site-footer">

      <nav className="site-footer__links" aria-label="Footer navigation">
        <Link to="/#about">About</Link>
        <Link to="/#privacy">Privacy</Link>
        <Link to="/#contact">Contact</Link>
      </nav>

      <p>
        © {new Date().getFullYear()} Sweety. Personal Glucose Tracker.
      </p>

    </footer>
  );
}

export default Footer;