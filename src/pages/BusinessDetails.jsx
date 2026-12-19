import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { businesses } from "../data/businesses";
import { useLanguage } from "../data/LanguageContext";

export default function BusinessDetails() {
  const { id } = useParams();
  const { t } = useLanguage();
  const business = businesses.find(item => item.id === id);

  if (!business) {
    return (
      <section className="business-not-found">
        <h1>{t("notFound")}</h1>
        <p>{t("notFoundDesc")}</p>
        <Link to="/businesses" className="button button-dark">
          <ArrowLeft size={17}/> {t("back")}
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="business-detail-hero">
        <img src={business.image} alt={t(business.name)}/>
        <div className="business-detail-overlay"></div>
        <div className="business-detail-content">
          <Link to="/businesses" className="detail-back">
            <ArrowLeft size={16}/> {t("division")}
          </Link>
          <span className="section-label light">{business.category}</span>
          <h1>{t(business.name)}</h1>
          <p>{t(business.short)}</p>
        </div>
        <span className="detail-number">{business.number}</span>
      </section>

      <section className="business-detail-about">
        <div className="section-label">{t("aboutDivision")}</div>
        <div className="detail-about-grid">
          <h2>{t("opportunities")}</h2>
          <div>
            <p>{t(business.description)}</p>
            <p>{t("groupDesc")}</p>
          </div>
        </div>
      </section>

      <section className="detail-services">
        <div className="section-label">{t("focus")}</div>
        <h2>{t("focusTitle")}</h2>
        <div className="detail-service-grid">
          {business.services.map((service,index) => (
            <div className="detail-service" key={service}>
              <CheckCircle2/>
              <span>{t(service)}</span>
              <small>0{index+1}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-contact">
        <div>
          <span className="section-label light">{t("workTogether")}</span>
          <h2>{t("interested")}<br/><em>{t(business.name)}?</em></h2>
          <p>{t("contactText")}</p>
        </div>
        <Link to="/contact" className="button button-gold">
          {t("enquiry")} <ArrowUpRight size={17}/>
        </Link>
      </section>

      <div className="detail-back-bottom">
        <Link to="/businesses"><ArrowLeft size={16}/> {t("back")}</Link>
      </div>
    </>
  );
}
