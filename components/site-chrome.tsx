import Link from "next/link";
import { getSiteSettings } from "@/lib/content";

export function SiteHeader() {
  const { header } = getSiteSettings();
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {header.logo ? <img src={header.logo} alt={header.siteName} /> : header.siteName}
      </Link>
      <nav className="site-nav" aria-label="Navigație principală">
        {header.menu.map((item) => <Link key={`${item.href}-${item.label}`} href={item.href}>{item.label}</Link>)}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const { footer } = getSiteSettings();
  return (
    <footer className="site-footer">
      <div><strong>{footer.copyright}</strong>{footer.text && <p>{footer.text}</p>}</div>
      <nav className="footer-links" aria-label="Linkuri footer">
        {footer.links.map((item) => <Link key={`${item.href}-${item.label}`} href={item.href}>{item.label}</Link>)}
      </nav>
    </footer>
  );
}
