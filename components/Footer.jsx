import Link from "next/link";
import { whatsappLink } from "@/lib/utils";

export default function Footer({ settings }) {
  const socials = [
    ["Instagram", settings.instagram],
    ["Facebook", settings.facebook],
    ["LinkedIn", settings.linkedin],
    ["TikTok", settings.tiktok],
  ].filter(([, url]) => url);
  const whatsapp = whatsappLink(settings.whatsapp);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{settings.brandName}</h2>
            <p>{settings.tagline}</p>
            <p>{settings.location}</p>
          </div>
          <div>
            <h3>Pages</h3>
            <ul>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/services#pricing">Pricing</Link></li>
              <li><Link href="/results">Results</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><Link href="/contact">Contact form</Link></li>
              {settings.email && <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>}
              {whatsapp && <li><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {socials.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {settings.brandName}
        </div>
      </div>
    </footer>
  );
}
