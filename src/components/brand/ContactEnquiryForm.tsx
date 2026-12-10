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
    <form className={styles.formCard} onSubmit={prepareDraft}>
      <h2>Write to us</h2>
      <p className={styles.formIntro}>Prepare an enquiry draft to share using your preferred contact method. This form does not send your details to a server.</p>
      <div className={styles.field}><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} /></div>
      <div className={styles.field}><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
      <div className={styles.field}><label htmlFor="contact-topic">What can we help with?</label><select id="contact-topic" name="topic" defaultValue="Product enquiry"><option>Product enquiry</option><option>Design inspiration</option><option>Wedding or occasion</option><option>General question</option></select></div>
      <div className={styles.field}><label htmlFor="contact-message">Enquiry</label><textarea id="contact-message" name="message" required minLength={5} maxLength={2000} /></div>
      <button className={styles.button} type="submit">Prepare enquiry draft</button>
      {draft && <div className={styles.draft} aria-label="Enquiry draft"><pre>{draft}</pre><button className={styles.copyButton} type="button" onClick={copyDraft}>Copy draft</button></div>}
      <p className={styles.status} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
