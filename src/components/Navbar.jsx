
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Languages } from "lucide-react";
import { useLanguage } from "../data/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, changeLanguage, t } = useLanguage();

  const links = [
    [t("home"), "/"],
    [t("about"), "/about"],
    [t("businesses"), "/businesses"],
    [t("contact"), "/contact"]
  ];

  return (
    <header className="navbar">
      <Link
        to="/"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <img
          src="/ptbiglogo.png"
          alt="PT BIG Project House"
          className="navbar-logo"
        />

        <span className="brand-name">
          <strong>PROJECT HOUSE</strong>
          <small>BUILDING POSSIBILITIES</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "nav-links active" : "nav-links"}>
        {links.map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
          >
            {name}
          </NavLink>
        ))}

        <div className="language-switch">
          <Languages size={16} />

          <button
            className={lang === "en" ? "selected" : ""}
            onClick={() => changeLanguage("en")}
          >
            EN
          </button>

          <span>|</span>

          <button
            className={lang === "id" ? "selected" : ""}
            onClick={() => changeLanguage("id")}
          >
            ID
          </button>
        </div>

        <Link
          to="/contact"
          className="nav-cta"
          onClick={() => setOpen(false)}
        >
          {t("talk")} <span>↗</span>
        </Link>
      </nav>
    </header>
  );
}
