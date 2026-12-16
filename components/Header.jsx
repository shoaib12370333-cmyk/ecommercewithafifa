"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SmartLink from "./SmartLink";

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

  // Also close the menu when the page changes with the browser's back button.
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <div className="wrap">
        <SmartLink href="/" className="logo" onClick={close}>
          <span className="logo-mark" aria-hidden="true">A</span>
          {brandName}
        </SmartLink>
        <SmartLink href="/contact" className="btn btn-primary header-cta-mobile" onClick={close}>
          Contact
        </SmartLink>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"}>
          {LINKS.map(([href, label]) => (
            <SmartLink key={href} href={href} className="nav-link" aria-current={path === href ? "page" : undefined} onClick={close}>
              {label}
            </SmartLink>
          ))}
          <SmartLink href="/contact" className="btn btn-primary" onClick={close}>
            Free Consultation
          </SmartLink>
        </nav>
      </div>
    </header>
  );
}
