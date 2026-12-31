import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import React from "react";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Read the disclaimer for The Urban Casual. Understand the limitations and terms applicable to our website and products.",
  alternates: { canonical: "https://www.theurbancasual.com/disclaimer" },
  robots: { index: true, follow: true },
};

const page = () => {
  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <section className="mt-24 mx-20 p-10 min-h-[52vh] bg-[var(--background)]">
        <h1 className="text-4xl font-bold mb-6">Disclaimer</h1>

        <p className="leading-relaxed text-gray-700">
          The exact color of the product shown in the photos may differ from the
          actual product’s shade due to lighting conditions during photography
          and variations in screen settings across devices.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700">
          Such minor variations are normal and acceptable as per general trade
          practices.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default page;
