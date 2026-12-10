"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { products } from "@/data/products";
import styles from "./sections/SiteRefinements.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections/all" },
  { label: "Wedding", href: "/collections/bridal" },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Shortcuts point to searches over actual product text; they do not claim
// that unmodeled jewellery types have their own catalogue inventory.
const menuGroups = [
  { title: "Rings", links: [{ label: "Meher Solitaire Ring", query: "Meher Solitaire Ring" }] },
  { title: "Earrings", links: [{ label: "Aaranya Gold Jhumkas", query: "Aaranya Gold Jhumkas" }, { label: "Ira Pearl Drop Earrings", query: "Ira Pearl Drop Earrings" }] },
  { title: "Necklaces", links: [{ label: "The Noor Diamond Necklace", query: "The Noor Diamond Necklace" }, { label: "Aadhya Bridal Choker", query: "Aadhya Bridal Choker" }] },
  { title: "Bangles & bracelets", links: [{ label: "Gulabi Heritage Bangles", query: "Gulabi Heritage Bangles" }, { label: "Vira Men's Kada", query: "Vira Men's Kada" }] },
  { title: "Other jewellery", links: [{ label: "Saanjh Silver Pendant", query: "Saanjh Silver Pendant" }, { label: "Men's jewellery", query: "Men's" }] },
];

const collections = [
  ["All jewellery", "/collections/all"], ["Gold", "/collections/gold"],
  ["Diamond", "/collections/diamond"], ["Silver", "/collections/silver"],
  ["Bridal", "/collections/bridal"], ["Daily wear", "/collections/daily"],
  ["Festive", "/collections/festive"], ["Men's", "/collections/men"],
  ["Best sellers", "/collections/best-sellers"],
];

const searchSuggestions = Array.from(new Set(products.flatMap((product) => [
  product.name, product.category, product.metal, product.purity, product.occasion,
])));

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenus = () => { setMobileOpen(false); setMegaOpen(false); };

  useEffect(() => {
    if (!mobileOpen && !megaOpen && !searchOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setMegaOpen(false);
      setSearchOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [mobileOpen, megaOpen, searchOpen]);

  const searchForm = (mobile = false) => (
    <form className={mobile ? `${styles.anchor} search-strip` : "header-search"} action="/collections/all" role="search">
      <Search size={16} aria-hidden="true" />
      <input name="q" placeholder="Search jewellery" list="catalogue-search-suggestions" aria-label="Search jewellery by name, category, metal, purity, or occasion" />
      {mobile && <button type="submit">Search <ArrowUpRight size={15} /></button>}
    </form>
  );

  return (
    <>
      <div className={`${styles.anchor} announcement`} role="note">
        <span>Discover jewellery for everyday moments and celebrations</span>
      </div>
      <header className={`${styles.anchor} header`}>
        <div className="header-main">
          <Link href="/" className="brand" aria-label="AARTI JEWELLERS home">
            <Image src="/brand/logo.webp" alt="AARTI JEWELLERS" width={76} height={76} priority />
          </Link>
          {searchForm()}
          <Link className="header-contact" href="/contact">Enquire with us <ArrowUpRight size={14} /></Link>
          <div className="header-actions">
            <button className="mobile-search-button" aria-label="Search" aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setMobileOpen(false); }}>
              <Search size={18} />
            </button>
            <button className="menu-button" onClick={() => { setMobileOpen(!mobileOpen); setSearchOpen(false); }} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <button className="nav-menu-trigger" type="button" aria-expanded={megaOpen} aria-controls="jewellery-mega-menu" onClick={() => setMegaOpen(!megaOpen)} onMouseEnter={() => setMegaOpen(true)}>
            Jewellery <ChevronDown size={14} aria-hidden="true" />
          </button>
          {navigation.slice(1).map((item) => <Link href={item.href} key={item.label} onClick={closeMenus}>{item.label}</Link>)}
        </nav>
        {megaOpen && <div id="jewellery-mega-menu" className={`${styles.anchor} mega-menu`} onMouseLeave={() => setMegaOpen(false)}>
          <div className="mega-menu-inner">
            {menuGroups.map((group) => <section className="mega-menu-group" key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((item) => <Link key={item.label} href={`/collections/all?q=${encodeURIComponent(item.query)}`} onClick={closeMenus}>{item.label}</Link>)}
            </section>)}
            <section className="mega-menu-group mega-menu-collections" aria-label="Collections">
              <h2>Collections</h2>
              {collections.map(([label, href]) => <Link key={href} href={href} onClick={closeMenus}>{label}</Link>)}
            </section>
          </div>
        </div>}
      </header>
      {searchOpen && searchForm(true)}
      <datalist id="catalogue-search-suggestions">
        {searchSuggestions.map((suggestion) => <option value={suggestion} key={suggestion} />)}
      </datalist>
      {mobileOpen && <nav className={`${styles.anchor} mobile-nav`} aria-label="Mobile navigation">
        <Link onClick={closeMenus} href="/">Home</Link>
        <details>
          <summary>Jewellery</summary>
          {menuGroups.flatMap((group) => group.links).map((item) => <Link onClick={closeMenus} key={item.label} href={`/collections/all?q=${encodeURIComponent(item.query)}`}>{item.label}</Link>)}
        </details>
        {navigation.slice(1).map((item) => <Link onClick={closeMenus} key={item.label} href={item.href}>{item.label}</Link>)}
        <div className="mobile-collection-links"><span>Explore collections</span>
          {collections.map(([label, href]) => <Link onClick={closeMenus} key={href} href={href}>{label}</Link>)}
        </div>
        <Link onClick={closeMenus} className="mobile-contact-link" href="/contact">Enquire with us</Link>
      </nav>}
    </>
  );
}

export function Footer() {
  return (
    <footer className={`${styles.anchor} footer`}>
      <div className="footer-top">
        <div>
          <Image src="/brand/logo.webp" alt="AARTI JEWELLERS" width={88} height={88} />
          <p className="footer-claim">Gold, diamond and silver jewellery.<br />Find a piece for your next moment.</p>
        </div>
        <div><h4>Shop</h4><Link href="/collections/gold">Gold jewellery</Link><Link href="/collections/diamond">Diamond jewellery</Link><Link href="/collections/bridal">Bridal collection</Link><Link href="/collections/silver">Silver jewellery</Link></div>
        <div><h4>Discover</h4><Link href="/about">Our story</Link><Link href="/craftsmanship">Craftsmanship</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link></div>
        <div><h4>Need a hand?</h4><p>For questions about a design, get in touch with our team.</p><Link href="/contact" className="footer-cta">Contact us <ArrowUpRight size={14} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} AARTI JEWELLERS</span><span>MADE FOR YOUR MOMENTS</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
    </footer>
  );
}
