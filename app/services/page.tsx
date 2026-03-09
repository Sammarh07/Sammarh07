import type { Metadata } from "next";
import { siteConfig } from "@/src/content";
import { ButtonLink } from "@/src/components/ButtonLink";

export const metadata: Metadata = {
  title: siteConfig.seo.pages.services.title,
  description: siteConfig.seo.pages.services.description,
  openGraph: {
    title: siteConfig.seo.pages.services.title,
    description: siteConfig.seo.pages.services.description,
    url: "/services"
  }
};

export default function ServicesPage() {
  return (
    <div className="section-space">
      <div className="mx-auto max-w-6xl container-px space-y-12">
        <header>
          <h1 className="text-4xl font-semibold [font-family:var(--font-heading)]">{siteConfig.services.title}</h1>
          <p className="mt-3 max-w-2xl text-brand-gray">{siteConfig.services.intro}</p>
        </header>

        <section className="space-y-5">
          {siteConfig.services.items.map((service) => (
            <article key={service.title} className="surface p-6 sm:p-8">
              <h2 className="text-2xl font-semibold [font-family:var(--font-heading)]">{service.title}</h2>
              <div className="mt-5 grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.18em] text-brand-gray">{siteConfig.services.labels.includes}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-brand-gray">
                    {service.includes.map((point) => (
                      <li key={point}>- {point}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.18em] text-brand-gray">{siteConfig.services.labels.whoItsFor}</h3>
                  <p className="mt-3 text-sm text-brand-gray">{service.whoItsFor}</p>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.18em] text-brand-gray">{siteConfig.services.labels.outcomes}</h3>
                  <p className="mt-3 text-sm text-brand-gray">{service.outcomes}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2 className="text-2xl font-semibold [font-family:var(--font-heading)]">{siteConfig.services.packages.title}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {siteConfig.services.packages.cards.map((card) => (
              <article key={card.name} className="surface p-6">
                <h3 className="text-xl font-semibold [font-family:var(--font-heading)]">{card.name}</h3>
                <p className="mt-2 text-2xl font-semibold">{card.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-brand-gray">
                  {card.points.map((point) => (
                    <li key={point}>- {point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="surface p-8 text-center">
          <h2 className="text-2xl font-semibold [font-family:var(--font-heading)]">{siteConfig.requestQuote}</h2>
          <p className="mt-2 text-brand-gray">{siteConfig.services.labels.ctaBody}</p>
          <ButtonLink href="/contact" className="mt-5">
            {siteConfig.requestQuote}
          </ButtonLink>
        </section>
      </div>
    </div>
  );
}