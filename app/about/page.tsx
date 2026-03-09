import type { Metadata } from "next";
import { siteConfig } from "@/src/content";

export const metadata: Metadata = {
  title: siteConfig.seo.pages.about.title,
  description: siteConfig.seo.pages.about.description,
  openGraph: {
    title: siteConfig.seo.pages.about.title,
    description: siteConfig.seo.pages.about.description,
    url: "/about"
  }
};

export default function AboutPage() {
  return (
    <div className="section-space">
      <div className="mx-auto max-w-6xl container-px space-y-12">
        <header>
          <h1 className="text-4xl font-semibold [font-family:var(--font-heading)]">{siteConfig.about.title}</h1>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <article className="surface p-6 md:col-span-1">
            <h2 className="text-xl font-semibold [font-family:var(--font-heading)]">{siteConfig.about.missionTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-gray">{siteConfig.about.mission}</p>
          </article>

          <article className="surface p-6 md:col-span-2">
            <h2 className="text-xl font-semibold [font-family:var(--font-heading)]">{siteConfig.about.storyTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-gray">{siteConfig.about.story}</p>
          </article>
        </section>

        <section>
          <h2 className="text-2xl font-semibold [font-family:var(--font-heading)]">{siteConfig.about.valuesTitle}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {siteConfig.about.values.map((value) => (
              <div key={value} className="surface p-5 text-sm text-brand-gray">
                {value}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold [font-family:var(--font-heading)]">{siteConfig.about.howWeWork.title}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {siteConfig.about.howWeWork.steps.map((step, index) => (
              <article key={step.title} className="surface p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-brand-gray">
                  {siteConfig.about.howWeWork.stepLabel} {index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold [font-family:var(--font-heading)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}