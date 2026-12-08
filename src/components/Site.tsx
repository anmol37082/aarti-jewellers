"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Search,
  X,
} from "lucide-react";

const nav = [
  ["All jewellery", "/collections/all"],
  ["Gold", "/collections/gold"],
  ["Diamond", "/collections/diamond"],
  ["Bridal", "/collections/bridal"],
  ["Silver", "/collections/silver"],
  ["Our story", "/about"],
  ["Custom design", "/design-your-jewellery"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-main">
          <Link href="/" className="brand" aria-label="AARTI JEWELLERS home">
            <Image
              src="/brand/logo.webp"
              alt="AARTI JEWELLERS"
              width={76}
              height={76}
              priority
            />
          </Link>
          <form className="header-search" action="/collections/all">
            <Search size={16} aria-hidden="true" />
            <input name="q" placeholder="Search jewellery" />
          </form>
          <div className="header-actions">
            <button
              className="mobile-search-button"
              aria-label="Search"
              aria-expanded={search}
              onClick={() => setSearch(!search)}
            >
              <Search size={18} />
            </button>
            <button
              className="menu-button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([name, url]) => (
            <Link key={name} href={url}>
              {name}
            </Link>
          ))}
        </nav>
      </header>
      {search && (
        <form className="search-strip" action="/collections/all">
          <input name="q" placeholder="Search jewellery" autoFocus />
          <button>
            Search <ArrowUpRight size={15} />
          </button>
        </form>
      )}
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map(([name, url]) => (
            <Link onClick={() => setOpen(false)} key={name} href={url}>
              {name}
            </Link>
          ))}
          <Link onClick={() => setOpen(false)} href="/contact">
            Contact
          </Link>
        </nav>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Image
            src="/brand/logo.webp"
            alt="AARTI JEWELLERS"
            width={88}
            height={88}
          />
          <p className="footer-claim">
            Gold, diamond and silver jewellery.
            <br />
            Find a piece for your next moment.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/collections/gold">Gold jewellery</Link>
          <Link href="/collections/diamond">Diamond jewellery</Link>
          <Link href="/collections/bridal">Bridal collection</Link>
          <Link href="/collections/silver">Silver jewellery</Link>
        </div>
        <div>
          <h4>Discover</h4>
          <Link href="/about">Our story</Link>
          <Link href="/craftsmanship">Craftsmanship</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Need a hand?</h4>
          <p>For questions about a design, get in touch with our team.</p>
          <Link href="/contact" className="footer-cta">
            Contact us <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AARTI JEWELLERS</span>
        <span>MADE FOR YOUR MOMENTS</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
