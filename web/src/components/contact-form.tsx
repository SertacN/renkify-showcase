"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import { contactService } from "@/services/contact.service";

export const ContactForm = () => {
  const t = useTranslations("landing.contact");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await contactService.send({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return <p className="lp-form-success">{t("success")} 🎨</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="lp-form">
      <div className="lp-form-row">
        <div className="lp-field">
          <label htmlFor="contact-name" className="lp-label">
            {t("name")}
          </label>
          <input
            id="contact-name"
            className="lp-input"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="lp-field">
          <label htmlFor="contact-email" className="lp-label">
            {t("email")}
          </label>
          <input
            id="contact-email"
            className="lp-input"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      <div className="lp-field">
        <label htmlFor="contact-subject" className="lp-label">
          {t("subject")}
        </label>
        <input
          id="contact-subject"
          className="lp-input"
          required
          minLength={2}
          maxLength={150}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>
      <div className="lp-field">
        <label htmlFor="contact-message" className="lp-label">
          {t("message")}
        </label>
        <textarea
          id="contact-message"
          className="lp-textarea"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="lp-form-error">
          {t("error")}
        </p>
      )}

      <button
        type="submit"
        className="lp-baloo lp-submit"
        disabled={status === "sending"}
      >
        <Send className="size-4" />
        {status === "sending" ? t("sending") : t("send")}
      </button>
    </form>
  );
};
