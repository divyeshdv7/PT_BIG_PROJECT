import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Building2, Globe2, Lightbulb, Sprout } from "lucide-react";
import { useLanguage } from "../data/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  const businesses = [
    ["01", t("business1"), t("business1Short")],
    ["02", t("business2"), t("business2Short")],
    ["03", t("business3"), t("business3Short")],
    ["04", t("business7"), t("business7Short")],
    ["05", t("business5"), t("business5Short")],
    ["06", t("business6"), t("business6Short")]
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-image"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="eyebrow light">{t("welcome")}</span>
          <h1>{t("heroTitle")}<br/><em>{t("heroTitle2")}</em></h1>
          <p>{t("heroDesc")}</p>
          <div className="hero-actions">
            <Link to="/businesses" className="button button-gold">
              {t("explore")} <ArrowUpRight size={17}/>
            </Link>
            <Link to="/about" className="text-link light-link">
              {t("discover")} <ArrowRight size={17}/>
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>INNOVATION</span><span>·</span><span>GROWTH</span>
          <span>·</span><span>OPPORTUNITY</span>
        </div>
        <div className="hero-index">01 / 04</div>
      </section>

      <section className="intro section-padding">
        <div className="section-label">01 — {t("who")}</div>
        <div className="intro-grid">
          <h2>{t("introTitle")}</h2>
          <div className="intro-copy">
            <p>{t("introDesc")}</p>
            <p>{t("introDesc2")}</p>
            <Link to="/about" className="under-link">
              {t("learn")} <ArrowUpRight size={16}/>
            </Link>
          </div>
        </div>
      </section>

      <section className="business-section section-padding">
        <div className="section-heading">
          <div>
            <div className="section-label">02 — {t("portfolio")}</div>
            <h2>{t("portfolioTitle")}</h2>
          </div>
          <Link to="/businesses" className="under-link">
            {t("viewAll")} <ArrowUpRight size={16}/>
          </Link>
        </div>

        <div className="business-grid">
          {businesses.map(([number, title, description]) => (
            <article className="business-card" key={number}>
              <span className="card-number">{number}</span>
              <div className="card-icon"><Building2 size={23}/></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to="/businesses" aria-label={title}>
                <ArrowUpRight size={19}/>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="vision-section">
        <div className="vision-content">
          <div className="section-label light">03 — {t("approach")}</div>
          <h2>{t("approachTitle")}</h2>
          <p>{t("approachDesc")}</p>
          <Link to="/about" className="button button-outline">
            {t("vision")} <ArrowUpRight size={17}/>
          </Link>
        </div>
        <div className="vision-stats">
          <div><Globe2/><strong>01</strong><span>Unified Vision</span></div>
          <div><Lightbulb/><strong>06</strong><span>Business Divisions</span></div>
          <div><Sprout/><strong>∞</strong><span>Possibilities</span></div>
        </div>
      </section>

      <section className="contact-strip section-padding">
        <div>
          <div className="section-label">04 — {t("connect")}</div>
          <h2>{t("connectTitle")}</h2>
        </div>
        <Link to="/contact" className="button button-dark">
          {t("start")} <ArrowUpRight size={17}/>
        </Link>
      </section>
    </>
  );
}
