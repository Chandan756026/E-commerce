/* eslint-disable @typescript-eslint/no-unused-vars */
import type { Metadata } from "next";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "../components/HeaderTop";
// import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewProduct from "@/components/HomeProduct";
import Footer from "@/components/Footer";
import Testimonial from "@/components/Testimonial";
import SingleProduct from "@/components/SingleProduct";
import Featured from "@/components/Featured";
import PageTransition from "@/components/animations/PageTransition";
import AnimationWrapper from "@/components/animations/AnimationWrapper";
import HomeCategories from "@/components/HomeCategories";
import GuestIdInitializer from "@/components/GuestIdInitializer";
import {
  CategoryShortcutStrip,
  EssentialTeesSection,
  LimitedDropSection,
} from "@/components/HomeFigmaSections";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Mens Casual Wear Online India | The Urban Casual",
  },
  description:
    "Shop mens casual wear online at The Urban Casual — trendy jeans, t-shirts & shirts for everyday city style. Pan-India delivery, easy returns.",
  alternates: {
    canonical: "https://www.theurbancasual.com",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Urban Casual",
  legalName: "Teetide Green Fashion Pvt. Ltd",
  url: "https://www.theurbancasual.com",
  logo: "https://www.theurbancasual.com/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@theurbancasual.com",
    contactType: "customer service",
    availableLanguage: "English",
  },
  sameAs: [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "The Urban Casual",
  url: "https://www.theurbancasual.com",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://www.theurbancasual.com/products?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const homeFaqs: FaqItem[] = [
  {
    question: "Is The Urban Casual an Indian mens fashion brand?",
    answer:
      "Yes. The Urban Casual is an Indian menswear brand owned and operated by Teetide Green Fashion Pvt. Ltd, selling jeans, t-shirts, shirts and casual wear online across India.",
  },
  {
    question: "Does The Urban Casual deliver all over India?",
    answer:
      "Yes, The Urban Casual ships pan-India. Standard delivery takes 5-7 business days within India.",
  },
  {
    question: "What is The Urban Casual's return policy?",
    answer:
      "The Urban Casual offers a 7-day return window on eligible items, so you can exchange or return jeans, tees and shirts that don't fit.",
  },
  {
    question:
      "What makes The Urban Casual different from other mens fashion sites in India?",
    answer:
      "The Urban Casual focuses only on menswear — jeans, t-shirts, shirts and casual essentials — curated specifically for everyday city style rather than a broad general catalogue.",
  },
];

const homeFaqSchema = buildFaqSchema(homeFaqs);

export default function Home() {
  return (
    <PageTransition>
      <GuestIdInitializer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HeaderTop />
      <HeaderMain solid />
      {/* <Navbar /> */}
      <main className="overflow-hidden bg-[#f5f7fb] text-[#141414]">
        <Hero />
        <CategoryShortcutStrip />
        <AnimationWrapper animation="slideUp" delay={0.2}>
          <NewProduct
            eyebrow="Just Landed"
            name="New Arrivals"
            subtitle="Fresh fits for your everyday rotation."
            startIndex={0}
          />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={0.4}>
          <SingleProduct />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={1.0}>
          <HomeCategories />
        </AnimationWrapper>{" "}
        <AnimationWrapper animation="slideUp" delay={1.2}>
          <EssentialTeesSection />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={1.4}>
          <NewProduct
            eyebrow="Community Favourites"
            name="The Ones Everyone's Wearing"
            subtitle=""
            startIndex={4}
          />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={1.6}>
          <Featured />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={1.8}>
          <LimitedDropSection />
        </AnimationWrapper>
        <AnimationWrapper animation="slideUp" delay={2.0}>
          <Testimonial />
        </AnimationWrapper>
        <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#10151b] p-5 text-white sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
              <div>
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.28em] text-[#f2b705]">
                  Help
                </span>
                <h2 className="max-w-sm text-3xl font-black tracking-tight sm:text-4xl">
                  Frequently Asked Questions
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/60">
                  Quick answers about shopping, shipping, and returns at The
                  Urban Casual.
                </p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {homeFaqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                  >
                    <h3 className="mb-2 text-base font-bold text-white">
                      {faq.question}
                    </h3>
                    <p className="text-sm leading-6 text-white/62">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}
