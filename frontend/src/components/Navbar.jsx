import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink className="brand" to="/">
        <span className="brand-mark">C</span> CampusCare
      </NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/complaints">Complaints</NavLink>
        <NavLink className="nav-cta" to="/submit">
          + New complaint
        </NavLink>
      </nav>
    </header>
  );
}
