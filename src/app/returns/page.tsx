import type { Metadata } from "next";
import Link from "next/link";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Returns & Refunds Policy | The Urban Casual",
  },
  description:
    "Easy 7-day returns and exchanges at The Urban Casual. Shop mens jeans, tees & shirts online with a hassle-free return process across India.",
  alternates: { canonical: "https://www.theurbancasual.com/returns" },
  robots: { index: true, follow: true },
};

const returnsFaqs: FaqItem[] = [
  {
    question: "What is The Urban Casual's return policy?",
    answer:
      "The Urban Casual offers a 7-day return window on eligible items, so you can exchange or return jeans, tees and shirts that don't fit.",
  },
];

const returnsFaqSchema = buildFaqSchema(returnsFaqs);

export default function ReturnsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(returnsFaqSchema) }}
      />
      <HeaderTop />
      <HeaderMain solid />
      <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <nav className="mb-6 text-sm text-gray-500" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-black transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">
                Returns &amp; Refunds
              </li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Returns &amp; Refunds
          </h1>
          <div className="bg-white shadow-lg rounded-lg p-8 space-y-6 text-gray-600">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Return Window
              </h2>
              <p>You may return eligible items within 7 days of delivery.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Eligibility
              </h2>
              <p>
                Items must be unused, unwashed, and in original packaging with
                tags intact.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Refund Process
              </h2>
              <p>
                Approved refunds are processed within 5–7 business days to your
                original payment method.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                How to Initiate
              </h2>
              <p>
                Email us at{" "}
                <Link href="/contact" className="text-black underline">
                  support
                </Link>{" "}
                with your order number and reason for return.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
