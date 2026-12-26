import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import data from "../data/posts.json";
import Icon from "./Icons.jsx";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-icon">
            <Icon name="aperture" size={30} />
          </span>
          <span className="logo-text">
            {data.siteInfo.name}
            <small>{data.siteInfo.tagline}</small>
          </span>
        </Link>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {/* NavLink بيضيف class اسمها active للصفحة الحالية */}
          <NavLink to="/" end onClick={() => setOpen(false)}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" onClick={() => setOpen(false)}>
            المدونة
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>
            من نحن
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/blog" className="search-btn" title="بحث">
            <Icon name="search" size={22} />
          </Link>
          <Link to="/blog" className="btn btn-primary nav-cta">
            ابدأ القراءة
          </Link>
          <button className="menu-btn" onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
