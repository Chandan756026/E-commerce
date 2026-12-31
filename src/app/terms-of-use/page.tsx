import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import React from "react";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Review the terms and conditions governing your use of The Urban Casual website and services.",
  alternates: { canonical: "https://www.theurbancasual.com/terms-of-use" },
  robots: { index: true, follow: true },
};

const page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <section className="mt-24 mx-20 p-10 bg-[var(--background)]">
        <h1 className="text-4xl font-bold mb-6">Terms of Use</h1>

        <p className="mb-6">
          By accessing or using Urban Casual services, you agree to these Terms
          of Use.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">1. Eligibility</h2>
        <p>You must be at least 18 years old to use this site.</p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">
          2. Account Responsibility
        </h2>
        <p>You are responsible for maintaining your account security.</p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">
          3. Intellectual Property
        </h2>
        <p>
          All content belongs to Urban Casual and is protected by copyright
          laws.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">4. Disclaimer</h2>
        <p>Services are provided “as is” without warranties of any kind.</p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">5. Governing Law</h2>
        <p>These terms are governed by the laws of India.</p>

        <h2 className="text-2xl font-semibold mt-6 mb-3">Contact</h2>
        <p>
          Email:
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
