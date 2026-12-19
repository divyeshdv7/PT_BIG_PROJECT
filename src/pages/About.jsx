import React from "react";
import { Target, Eye, Heart } from "lucide-react";
import { useLanguage } from "../data/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="section-label light">{t("about")}</div>
        <h1>{t("aboutHero")}</h1>
        <p>{t("aboutDesc")}</p>
      </section>

      <section className="section-padding about-content">
        <div className="section-label">{t("story")}</div>
        <div className="intro-grid">
          <h2>{t("storyTitle")}</h2>
          <div className="intro-copy">
            <p>{t("storyDesc")}</p>
            <p>{t("storyDesc2")}</p>
          </div>
        </div>
      </section>

      <section className="values-section section-padding">
        <div className="section-label">{t("foundation")}</div>
        <h2>{t("foundationTitle")}</h2>
        <div className="values-grid">
          <article className="value-card">
            <Target/><h3>{t("mission")}</h3><p>{t("missionDesc")}</p>
          </article>
          <article className="value-card">
            <Eye/><h3>{t("visionTitle")}</h3><p>{t("visionDesc")}</p>
          </article>
          <article className="value-card">
            <Heart/><h3>{t("values")}</h3><p>{t("valuesDesc")}</p>
          </article>
        </div>
      </section>
    </>
  );
}
