const items=[
  ["Can I enquire about a specific design?","Yes. Use the Contact page to begin an enquiry. Verified contact details will be added once supplied by the business."],
  ["Is this an online store?","No. This is a jewellery showcase website for presenting collections and designs."],
  ["Can I complete a purchase or payment online?","No. The website does not process payments or create orders."],
  ["Can I request a custom jewellery design?","Yes. The Design Your Jewellery page lets you create a custom design brief."]
];
export default function FAQs(){return <><div className="page-hero"><p className="eyebrow">HERE TO HELP</p><h1>Frequently asked questions</h1><p>A few helpful details about exploring AARTI jewellery and this showcase.</p></div><section className="page-body"><div className="faq-list">{items.map(([q,a])=><article className="faq-item" key={q}><h2>{q}</h2><p>{a}</p></article>)}</div></section></>}
