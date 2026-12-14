"use client";

import { useState, type FormEvent } from "react";
import styles from "./BrandPages.module.css";

export function ContactEnquiryForm() {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setDraft(`Hello, I would like to make an enquiry.\nName: ${form.get("name")}\nEmail: ${form.get("email")}\nEnquiry type: ${form.get("topic")}\nMessage: ${form.get("message")}`);
    setStatus("Your enquiry draft is ready. It has not been sent.");
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Draft copied. It has not been sent to AARTI JEWELLERS.");
    } catch {
      setStatus("Copy is unavailable in this browser. Select and copy the draft text manually.");
    }
  }

  return (
    <form className={`${styles.formCard} ${styles.contactForm}`} onSubmit={prepareDraft}>
      <p className={styles.eyebrow}>SEND AN ENQUIRY</p>
      <h2>What would you like to know?</h2>
      <p className={styles.formIntro}>Fill in the details below to prepare a message you can copy and share.</p>
      <div className={styles.contactFields}>
        <div className={styles.field}><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></div>
        <div className={styles.field}><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className={styles.field}><label htmlFor="contact-topic">Enquiry type</label><select id="contact-topic" name="topic" defaultValue="Product enquiry"><option>Product enquiry</option><option>Design inspiration</option><option>Wedding or occasion</option><option>General question</option></select></div>
        <div className={`${styles.field} ${styles.contactMessage}`}><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" required minLength={5} maxLength={2000} /></div>
      </div>
      <button className={styles.button} type="submit">Prepare enquiry draft</button>
      {draft && <div className={styles.draft} aria-label="Enquiry draft"><pre>{draft}</pre><button className={styles.copyButton} type="button" onClick={copyDraft}>Copy draft</button></div>}
      <p className={styles.status} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
