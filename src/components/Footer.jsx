import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../data/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link to="/" className="brand footer-brand">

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
          <p className="footer-description">{t("footerDesc")}</p>
        </div>

        <div className="footer-column">
          <h4>{t("footerExplore")}</h4>
          <Link to="/">{t("home")}</Link>
          <Link to="/about">{t("about")}</Link>
          <Link to="/businesses">{t("businesses")}</Link>
          <Link to="/contact">{t("contact")}</Link>
        </div>

        <div className="footer-column">
          <h4>{t("footerConnect")}</h4>
          <a href="https://www.instagram.com/herlinapadmavati/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={14}/>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14}/>
          </a>
          <a href="mailto:bigprojectindia@gmail.com">
            Email <ArrowUpRight size={14}/>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PT BIG Project House. {t("footerRights")}</span>
        <span>{t("tagline")}</span>
      </div>
    </footer>
  );
}
