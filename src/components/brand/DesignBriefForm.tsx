"use client";

import { useState, type FormEvent } from "react";
import styles from "./BrandPages.module.css";

export function DesignBriefForm() {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");

  function prepareBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setDraft([
      "AARTI JEWELLERS custom jewellery enquiry draft",
      `Jewellery type: ${form.get("piece")}`,
      `Design preference: ${form.get("preference")}`,
      `Metal preference: ${form.get("metal")}`,
      `Gemstone preference: ${form.get("stone") || "Not specified"}`,
      `Enquiry message: ${form.get("message") || "Not specified"}`,
    ].join("\n"));
    setStatus("Your design brief is ready. It has not been sent and no order has been placed.");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Design brief copied. It has not been sent.");
    } catch {
      setStatus("Copy is unavailable in this browser. Select and copy the brief text manually.");
    }
  }

  return (
    <form className={styles.formCard} onSubmit={prepareBrief}>
      <h2>Shape your design brief</h2>
      <p className={styles.formIntro}>These are preference prompts only. The brief stays in this page until you choose to copy it.</p>
      <div className={styles.field}><label htmlFor="design-piece">Jewellery type</label><select id="design-piece" name="piece"><option>Ring</option><option>Necklace</option><option>Earrings</option><option>Bangle</option><option>Bracelet</option><option>Pendant</option><option>Mangalsutra</option></select></div>
      <div className={styles.field}><label htmlFor="design-preference">Design preference</label><select id="design-preference" name="preference"><option>Unsure / open to discussion</option><option>Minimal</option><option>Ornamental</option><option>Contemporary</option></select></div>
      <div className={styles.field}><label htmlFor="design-metal">Metal preference</label><select id="design-metal" name="metal"><option>Yellow gold</option><option>White gold</option><option>Rose gold</option><option>Platinum</option><option>Unsure</option></select></div>
      <div className={styles.field}><label htmlFor="design-stone">Gemstone preference (optional)</label><input id="design-stone" name="stone" maxLength={80} placeholder="Leave blank if undecided" /></div>
      <div className={styles.field}><label htmlFor="design-message">Enquiry message (optional)</label><textarea id="design-message" name="message" maxLength={1500} rows={5} placeholder="Share an occasion, inspiration or detail you have in mind." /></div>
      <button className={styles.button} type="submit">Prepare design brief</button>
      {draft && <div className={styles.draft} aria-label="Design brief"><pre>{draft}</pre><button className={styles.copyButton} type="button" onClick={copyBrief}>Copy brief</button></div>}
      <p className={styles.status} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
