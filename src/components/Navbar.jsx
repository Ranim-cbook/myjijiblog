import { useState } from "react";

export default function Navbar({ current, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: "home",    label: "Home" },
    { id: "news",    label: "News" },
    { id: "about",   label: "About" },
    { id: "contact", label: "Contact Us" },
  ];

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => navigate("home")}>My JiJi</div>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <button
                className={`nav-link ${current === l.id ? "active" : ""}`}
                onClick={() => navigate(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
          <span className="bar" /><span className="bar" /><span className="bar" />
        </button>
      </div>
      {menuOpen && (
        <ul className="mobile-menu">
          {links.map((l) => (
            <li key={l.id}>
              <button
                className={`mobile-link ${current === l.id ? "active" : ""}`}
                onClick={() => { navigate(l.id); setMenuOpen(false); }}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}