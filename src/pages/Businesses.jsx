import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { businesses } from "../data/businesses";
import { useLanguage } from "../data/LanguageContext";

export default function Businesses() {
  const { t } = useLanguage();

  return (
    <>
      <section className="portfolio-hero">
        <div className="portfolio-hero-image"></div>
        <div className="portfolio-hero-content">
          <div className="section-label light">{t("portfolio")}</div>
          <h1>{t("portfolioHero")}</h1>
          <p>{t("portfolioDesc")}</p>
          <span className="portfolio-count">{t("divisions")}</span>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="portfolio-heading">
          <div>
            <div className="section-label">{t("exploreGroup")}</div>
            <h2>{t("businessInterests")}</h2>
          </div>
          <p>{t("groupDesc")}</p>
        </div>

        <div className="portfolio-grid">
          {businesses.map((business) => (
            <Link to={`/businesses/${business.id}`} className="portfolio-card" key={business.id}>
              <div className="portfolio-card-image">
                <img src={business.image} alt={t(business.name)} loading="lazy"/>
                <span className="portfolio-number">{business.number}</span>
                <span className="portfolio-arrow"><ArrowUpRight/></span>
              </div>
              <div className="portfolio-card-content">
                <span className="portfolio-category">{business.category}</span>
                <h3>{t(business.name)}</h3>
                <p>{t(business.short)}</p>
                <span className="portfolio-explore">
                  {t("exploreDivision")} <ArrowUpRight size={15}/>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="portfolio-cta">
        <div>
          <span className="section-label light">{t("grow")}</span>
          <h2>{t("growTitle")}</h2>
        </div>
        <Link to="/contact" className="button button-gold">
          {t("opportunity")} <ArrowUpRight size={17}/>
        </Link>
      </section>
    </>
  );
}
