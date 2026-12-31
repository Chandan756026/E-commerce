import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read The Urban Casual privacy policy. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "https://www.theurbancasual.com/privacy-policy" },
  robots: { index: true, follow: true },
};

const page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <section className="mt-24 mx-20 p-10 bg-[var(--background)]">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="mb-6">
          Urban Casual (“we”, “us”, or “our”) operates the Urban Casual website
          and services. This policy explains how we collect and use personal
          data.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">
          1. Information Collection
        </h2>
        <p className="leading-relaxed">
          We collect personal data such as name, email, shipping address, and
          payment information to provide and improve our services.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">2. Cookies</h2>
        <p className="leading-relaxed">
          Cookies are used to enhance user experience and analyze website
          traffic.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">3. Data Security</h2>
        <p className="leading-relaxed">
          We implement security measures, but no system is completely secure.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">4. Data Sharing</h2>
        <p className="leading-relaxed">
          Personal data may be shared with trusted third-party service
          providers.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">Contact</h2>
        <p className="leading-relaxed">
          Email:{" "}
          <a
            href="mailto:urbancasualnhb@gmail.com"
            className="text-blue-600 underline"
          >
            urbancasualnhb@gmail.com
          </a>
        </p>
      </section>
      <Footer />
    </>
  );
};

export default page;
