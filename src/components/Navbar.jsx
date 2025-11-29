import { NavLink } from "react-router-dom";
import { useState } from "react";
import "./../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="brand">
        <NavLink to="/">MathVisuals</NavLink>
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <NavLink to="/calculus">Calculus</NavLink>
        <NavLink to="/algebra">Algebra</NavLink>
        <NavLink to="/trigonometry">Trigonometry</NavLink>
        <NavLink to="/geometry">Geometry</NavLink>
      </div>
    </nav>
  );
}
