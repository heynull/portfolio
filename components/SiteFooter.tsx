import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/lib/portfolio";

export function SiteFooter({ topHref = "#top" }: { topHref?: string }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__invitation">
        <p className="eyebrow">Contact</p>
        <div className="site-footer__headline">
          <h2>Have something worth building?</h2>
          <ArrowUpRight aria-hidden="true" />
        </div>
        <a className="contact-link" href="mailto:mosesajila@gmail.com">
          mosesajila@gmail.com <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="site-footer__elsewhere">
        <p className="site-footer__label">Elsewhere</p>
        <nav aria-label="Social links">
          <ul>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="site-footer__base">
        <p>© {new Date().getFullYear()} Moses Ajila</p>
        <a href={topHref}>Back to top <span aria-hidden="true">↑</span></a>
      </div>

      <p className="site-footer__wordmark" aria-hidden="true">Moses Ajila</p>
    </footer>
  );
}
