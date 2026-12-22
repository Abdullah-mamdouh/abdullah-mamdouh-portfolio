import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name.en,
    alternateName: profile.name.ar,
    jobTitle: profile.title.en,
    email: `mailto:${profile.email}`,
    url: `${SITE_URL}/${locale}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    sameAs: [profile.socials.github, profile.socials.linkedin, profile.socials.codeforces],
    knowsAbout: ["Flutter", "Dart", "Android", "iOS", "Clean Architecture", "Mobile Development"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Skills locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Projects locale={locale} dict={dict} />
      <Achievements locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
    </>
  );
}
