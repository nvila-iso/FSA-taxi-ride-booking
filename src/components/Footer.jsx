import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-nav">
          <Link to="/services">Services</Link>
          <Link to="/booking">Book a Ride</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>&copy; {new Date().getFullYear()} Get-Over-Here~></div>
      </div>
    </footer>
  );
}
