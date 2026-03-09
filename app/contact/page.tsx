import type { Metadata } from "next";
import { siteConfig } from "@/src/content";
import { ContactForm } from "@/src/components/ContactForm";

export const metadata: Metadata = {
  title: siteConfig.seo.pages.contact.title,
  description: siteConfig.seo.pages.contact.description,
  openGraph: {
    title: siteConfig.seo.pages.contact.title,
    description: siteConfig.seo.pages.contact.description,
    url: "/contact"
  }
};

export default function ContactPage() {
  const whatsappLink = `https://wa.me/91${siteConfig.phone}`;

  return (
    <div className="section-space">
      <div className="mx-auto max-w-6xl container-px space-y-10">
        <header>
          <h1 className="text-4xl font-semibold [font-family:var(--font-heading)]">{siteConfig.contact.title}</h1>
          <p className="mt-3 text-brand-gray">{siteConfig.contact.subtitle}</p>
        </header>

        <section className="grid gap-6 lg:grid-cols-5">
          <aside className="space-y-4 lg:col-span-2">
            <div className="surface p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-gray">{siteConfig.contact.phoneLabel}</p>
              <a href={`tel:${siteConfig.phone}`} className="focus-ring mt-2 inline-block text-2xl font-semibold hover:text-brand-accent">
                {siteConfig.phone}
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="focus-ring mt-4 inline-flex rounded-full border border-brand-border px-4 py-2 text-sm hover:border-brand-accent hover:text-brand-accent"
              >
                {siteConfig.contact.callNow}
              </a>
            </div>

            <div className="surface p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-brand-gray">{siteConfig.contact.whatsappLabel}</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="focus-ring mt-2 inline-flex rounded-full bg-brand-white px-4 py-2 text-sm font-semibold text-brand-black hover:bg-brand-accent"
              >
                {siteConfig.contact.whatsapp}
              </a>
            </div>

            <div className="surface p-6">
              <h2 className="text-lg font-semibold [font-family:var(--font-heading)]">{siteConfig.contact.mapTitle}</h2>
              <div className="mt-4 flex h-48 items-center justify-center rounded-xl border border-dashed border-brand-border bg-black/50 text-sm text-brand-gray">
                {siteConfig.contact.mapPlaceholder}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}