import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/src/content";
import { ButtonLink } from "@/src/components/ButtonLink";

export const metadata: Metadata = {
  title: siteConfig.seo.pages.home.title,
  description: siteConfig.seo.pages.home.description,
  openGraph: {
    title: siteConfig.seo.pages.home.title,
    description: siteConfig.seo.pages.home.description,
    url: "/"
  }
};

export default function HomePage() {
  return (
    <div>
      <section className="section-space">
        <div className="mx-auto grid max-w-6xl items-center gap-10 container-px lg:grid-cols-2">
          <div className="animate-fadeInUp space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-gray">{siteConfig.home.hero.eyebrow}</p>
            <h1 className="text-4xl font-semibold leading-tight [font-family:var(--font-heading)] sm:text-5xl">
              {siteConfig.home.hero.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg">{siteConfig.home.hero.subheadline}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact">{siteConfig.primaryCta}</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                {siteConfig.secondaryCta}
              </ButtonLink>
            </div>
          </div>
          <div className="surface overflow-hidden">
            <Image
              src="/placeholder-image.svg"
              alt={siteConfig.home.hero.imageAlt}
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="pb-14 sm:pb-20">
        <div className="mx-auto grid max-w-6xl gap-3 container-px sm:grid-cols-3">
          {siteConfig.home.trustBadges.map((badge) => (
            <div key={badge} className="surface px-5 py-4 text-center text-sm font-medium text-brand-accent">
              {badge}
            </div>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-brand-border bg-black/40">
        <div className="mx-auto max-w-6xl container-px">
          <h2 className="text-3xl font-semibold [font-family:var(--font-heading)]">{siteConfig.home.servicesPreview.title}</h2>
          <p className="mt-3 max-w-2xl text-brand-gray">{siteConfig.home.servicesPreview.intro}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {siteConfig.home.servicesPreview.items.map((service) => (
              <article key={service.title} className="surface p-6 transition-transform duration-200 hover:-translate-y-1">
                <h3 className="text-xl font-semibold [font-family:var(--font-heading)]">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{service.benefit}</p>
                <Link href="/services" className="focus-ring mt-5 inline-block text-sm font-semibold text-brand-accent">
                  {siteConfig.home.servicesPreview.learnMore}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto max-w-6xl container-px">
          <h2 className="text-3xl font-semibold [font-family:var(--font-heading)]">{siteConfig.home.whyChooseUs.title}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.home.whyChooseUs.cards.map((card) => (
              <div key={card} className="surface p-5 text-sm leading-relaxed text-brand-gray">
                {card}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-brand-border bg-black/40">
        <div className="mx-auto max-w-6xl container-px">
          <h2 className="text-3xl font-semibold [font-family:var(--font-heading)]">{siteConfig.home.testimonials.title}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {siteConfig.home.testimonials.items.map((item) => (
              <blockquote key={item.name} className="surface p-6">
                <p className="text-sm leading-relaxed text-brand-gray">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs uppercase tracking-wider text-brand-gray">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto max-w-6xl container-px">
          <h2 className="text-3xl font-semibold [font-family:var(--font-heading)]">{siteConfig.home.faq.title}</h2>
          <div className="mt-8 space-y-3">
            {siteConfig.home.faq.items.map((item) => (
              <details key={item.question} className="surface p-5">
                <summary className="cursor-pointer text-sm font-semibold">{item.question}</summary>
                <p className="mt-3 text-sm text-brand-gray">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl container-px">
          <div className="surface p-8 text-center sm:p-10">
            <h2 className="text-3xl font-semibold [font-family:var(--font-heading)]">{siteConfig.home.finalCta.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-gray">{siteConfig.home.finalCta.body}</p>
            <p className="mt-5 text-lg font-semibold">{siteConfig.phone}</p>
            <ButtonLink href="/contact" className="mt-6">
              {siteConfig.home.finalCta.button}
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
