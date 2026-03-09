import Link from "next/link";
import { siteConfig } from "@/src/content";

export function Footer() {
  return (
    <footer className="border-t border-brand-border">
      <div className="mx-auto max-w-6xl container-px section-space grid gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold [font-family:var(--font-heading)]">{siteConfig.businessName}</h2>
          <p className="mt-3 text-sm text-brand-gray">{siteConfig.footer.rights}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-gray">{siteConfig.footer.quickLinksTitle}</h3>
          <ul className="mt-3 space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm hover:text-brand-accent transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-gray">{siteConfig.footer.contactTitle}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${siteConfig.phone}`} className="focus-ring hover:text-brand-accent transition-colors duration-200">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="focus-ring hover:text-brand-accent transition-colors duration-200">
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-widest text-brand-gray">{siteConfig.footer.socialsTitle}</h3>
          <ul className="mt-3 flex gap-4 text-sm">
            {siteConfig.footer.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className="focus-ring hover:text-brand-accent transition-colors duration-200" aria-label={social.label}>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}