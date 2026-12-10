"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import styles from "./EnquiryDraft.module.css";

export function EnquiryDraft({ product, code, url }: { product: string; code: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const message = `Hello, I would like to enquire about this jewellery.\nProduct: ${product}\nProduct code: ${code}\nProduct page: ${url}`;

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyStatus("Enquiry draft copied. It has not been sent.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyStatus("Copy is unavailable in this browser. Select and copy the draft text manually.");
    }
  }

  return (
    <aside className={styles.draft} aria-labelledby="enquiry-draft-title">
      <p className={styles.kicker}>PRODUCT ENQUIRY</p>
      <h2 id="enquiry-draft-title">Your enquiry details</h2>
      <pre>{message}</pre>
      <button type="button" onClick={copyMessage}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy enquiry details"}</button>
      <p role="status" aria-live="polite">{copyStatus}</p>
      <p className={styles.note}>This draft is not sent automatically. Verified contact details or a submission service are still required.</p>
    </aside>
  );
}
