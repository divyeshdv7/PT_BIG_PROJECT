
import React, { useState } from "react";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../data/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const subject = data.get("subject").trim();
    const message = data.get("message").trim();
    const phone = data.get("phone").trim();

    if (name.length < 2 || message.length < 10) {
      setStatus("Please enter a valid name and a message of at least 10 characters.");
      setStatusType("error");
      return;
    }

    setLoading(true);
    setStatus("");
    setStatusType("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your message.");
      }

      setStatus(result.message);
      setStatusType("success");
      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus(
        error.message || "Something went wrong. Please try again later."
      );
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="section-label light">{t("getInTouch")}</div>
        <h1>{t("contactHero")}</h1>
        <p>{t("contactDesc")}</p>
      </section>

      <section className="section-padding contact-page">
        <div className="contact-info">
          <div className="section-label">{t("contactInfo")}</div>
          <h2>{t("contactTitle")}</h2>
          <p>{t("contactText")}</p>

          <div className="contact-detail">
            <Mail />
            <span>
              <small>{t("email")}</small><br />
              bigprojectindia@gmail.com
            </span>
          </div>

          <div className="contact-detail">
            <Mail />
            <span>
              <small>{t("PHONE")}</small><br />
              +91 9751936778 and +62 816281195
            </span>
          </div>

          <div className="contact-detail">
            <MapPin />
            <span>
              <small>{t("location")}</small><br />
              {t("locationValue")}
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            {t("yourName")}
            <input
              name="name"
              type="text"
              required
              minLength="2"
              maxLength="80"
              autoComplete="name"
              placeholder={t("namePlaceholder")}
            />
          </label>

          <label>
            {t("emailAddress")}
            <input
              name="email"
              type="email"
              required
              maxLength="254"
              autoComplete="email"
              placeholder={t("emailPlaceholder")}
            />
          </label>
          
          <label>
  Phone Number (Optional)
  <input
    name="phone"
    type="tel"
    maxLength="20"
    autoComplete="tel"
    placeholder="Enter your phone number"
  />
</label>
          <label>
            {t("subject")}
            <input
              name="subject"
              type="text"
              required
              minLength="3"
              maxLength="120"
              placeholder={t("subjectPlaceholder")}
            />
          </label>

          <label>
            {t("message")}
            <textarea
              name="message"
              required
              minLength="10"
              maxLength="3000"
              rows="5"
              placeholder={t("messagePlaceholder")}
            />
          </label>

          <button
            className="button button-dark"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : t("send")}
            {!loading && <ArrowUpRight size={17} />}
          </button>

          {status && (
  <div
    className={`form-status ${statusType}`}
    role={statusType === "error" ? "alert" : "status"}
    aria-live="polite"
  >
    <span className="status-icon">
      {statusType === "success" ? "✓" : "!"}
    </span>
    <span>{status}</span>
  </div>
)}

          <small className="form-note">{t("formNote")}</small>
        </form>
      </section>
    </>
  );
}
