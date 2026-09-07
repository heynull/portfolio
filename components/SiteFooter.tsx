import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/lib/portfolio";

const emailAddress = "mosesajila@gmail.com";

function SocialIcon({ label }: { label: (typeof socialLinks)[number]["label"] }) {
  if (label === "GitHub") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path
          d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.604-3.369-1.341-3.369-1.341-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.071 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.091-.646.349-1.087.635-1.337-2.221-.253-4.555-1.111-4.555-4.943 0-1.092.39-1.985 1.029-2.684-.103-.253-.446-1.269.098-2.644 0 0 .84-.269 2.75 1.025A9.58 9.58 0 0 1 12 6.835a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.375.203 2.391.1 2.644.64.699 1.028 1.592 1.028 2.684 0 3.842-2.337 4.687-4.565 4.935.359.309.679.92.679 1.855 0 1.338-.012 2.419-.012 2.748 0 .267.18.578.688.48A10.003 10.003 0 0 0 22 12c0-5.523-4.477-10-10-10Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path
          d="M6.5 8.25H3.25V21H6.5V8.25ZM4.875 3A1.875 1.875 0 1 0 4.875 6.75 1.875 1.875 0 0 0 4.875 3ZM21 13.69c0-3.84-2.05-5.63-4.78-5.63-2.2 0-3.19 1.21-3.74 2.06V8.25H9.23V21h3.25v-6.31c0-1.66.31-3.26 2.36-3.26 2.02 0 2.05 1.89 2.05 3.37V21H21v-7.31Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SiteFooter({ topHref = "#top" }: { topHref?: string }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-footer__invitation">
        <p className="eyebrow">Contact</p>
        <a className="site-footer__headline" href={`mailto:${emailAddress}`}>
          <h2>Have something worth building?</h2>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="contact-link" href={`mailto:${emailAddress}`}>
          {emailAddress} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <blockquote className="site-footer__quote">
        <p>
          <span className="site-footer__quote-mark" aria-hidden="true">“</span>
          <span className="site-footer__quote-line">
            good artists copy, great artists steal
          </span>
          <span className="site-footer__quote-mark" aria-hidden="true">”</span>
        </p>
      </blockquote>

      <div className="site-footer__elsewhere">
        <p className="site-footer__label">Elsewhere</p>
        <nav aria-label="Social links">
          <ul>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a className="site-footer__social-link" href={link.url} target="_blank" rel="noopener noreferrer">
                  <SocialIcon label={link.label} />
                  <span>{link.label}</span>
                  <span className="site-footer__social-arrow" aria-hidden="true">↗</span>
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
