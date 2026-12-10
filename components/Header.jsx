"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/services#pricing", "Pricing"],
  ["/results", "Results"],
  ["/blog", "Blog"],
  ["/about", "About"],
];

export default function Header({ brandName }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="logo" onClick={close}>
          <span className="logo-mark" aria-hidden="true">A</span>
          {brandName}
        </Link>
        <Link href="/contact" className="btn btn-primary header-cta-mobile" onClick={close}>
          Contact
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="nav-link" aria-current={path === href ? "page" : undefined} onClick={close}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" onClick={close}>
            Free Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
