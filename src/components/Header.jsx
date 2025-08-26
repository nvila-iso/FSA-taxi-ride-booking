import { NavLink, Link } from "react-router";
import logoUrl from "../assets/logo.svg";

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="main">
        <Link to="/" aria-label="Get-Over-Here home" className="logo">
          <img src={logoUrl} alt="" width="120" height="24" />
        </Link>
        <div className="spacer" />
        <div className="nav-items">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Services
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Book a Ride
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Contact
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
