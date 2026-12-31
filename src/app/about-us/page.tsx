import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import React from "react";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

export const metadata: Metadata = {
  title: {
    absolute: "About Us | The Urban Casual – Mens Fashion, India",
  },
  description:
    "Meet The Urban Casual, an Indian menswear label by Teetide Green Fashion Pvt. Ltd, designing everyday jeans, tees & shirts for city life.",
  alternates: {
    canonical: "https://www.theurbancasual.com/about-us",
  },
  openGraph: {
    title: "About Us | The Urban Casual – Mens Fashion, India",
    description:
      "Meet The Urban Casual, an Indian menswear label by Teetide Green Fashion Pvt. Ltd, designing everyday jeans, tees & shirts for city life.",
    type: "website",
  },
};

const aboutFaqs: FaqItem[] = [
  {
    question: "Is The Urban Casual an Indian mens fashion brand?",
    answer:
      "Yes. The Urban Casual is an Indian menswear brand owned and operated by Teetide Green Fashion Pvt. Ltd, selling jeans, t-shirts, shirts and casual wear online across India.",
  },
];

const aboutFaqSchema = buildFaqSchema(aboutFaqs);

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutFaqSchema) }}
      />
      <HeaderTop />
      <HeaderMain solid />
      <section className="mt-24 mx-20 p-10 bg-[var(--background)]">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>

        <p className="mb-6 text-lg leading-relaxed">
          At <span className="font-semibold">Urban Casual</span>, we believe
          that fashion is more than just clothing – it&apos;s a reflection of
          identity, expression, and the vibrant energy of city life.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Story</h2>
        <p className="leading-relaxed">
          Urban Casual was founded with a simple yet powerful vision: to
          celebrate individuality and creativity through bold, expressive
          fashion that resonates with the pulse of the city.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Philosophy</h2>
        <p className="leading-relaxed">
          At the core of Urban Casual is a commitment to authenticity,
          innovation, and inclusivity. We believe fashion should be accessible
          to everyone.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Mission</h2>
        <p className="leading-relaxed">
          Our mission is to inspire confidence, ignite creativity, and foster a
          sense of belonging within our community.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Commitment</h2>
        <p className="leading-relaxed">
          We are committed to sustainability, ethical practices, and social
          responsibility, ensuring transparency and fairness in our supply
          chain.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">
          Join the Urban Culture
        </h2>
        <p className="leading-relaxed">
          Whether you&apos;re a trendsetter or a free spirit, Urban Casual
          welcomes you to join our tribe.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default page;
