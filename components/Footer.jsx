import SmartLink from "./SmartLink";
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
              <li><SmartLink href="/services">Services</SmartLink></li>
              <li><SmartLink href="/services#pricing">Pricing</SmartLink></li>
              <li><SmartLink href="/results">Results</SmartLink></li>
              <li><SmartLink href="/blog">Blog</SmartLink></li>
              <li><SmartLink href="/about">About</SmartLink></li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><SmartLink href="/contact">Contact form</SmartLink></li>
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
