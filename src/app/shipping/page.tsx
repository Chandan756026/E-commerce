import type { Metadata } from "next";
import Link from "next/link";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Shipping Policy | The Urban Casual, India",
  },
  description:
    "Read The Urban Casual's shipping policy — delivery timelines, charges and coverage for mens jeans, t-shirts, shirts & casual wear across India.",
  alternates: { canonical: "https://www.theurbancasual.com/shipping" },
  robots: { index: true, follow: true },
};

const shippingFaqs: FaqItem[] = [
  {
    question: "How long does The Urban Casual take to deliver?",
    answer: "Standard delivery takes 5-7 business days within India.",
  },
];

const shippingFaqSchema = buildFaqSchema(shippingFaqs);

export default function ShippingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingFaqSchema) }}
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
              <li className="text-gray-900 font-medium">Shipping Policy</li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Shipping Policy
          </h1>
          <div className="bg-white shadow-lg rounded-lg p-8 space-y-6 text-gray-600">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Free Shipping
              </h2>
              <p>
                We offer free shipping on all orders above ₹499 within India.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Delivery Timeline
              </h2>
              <p>
                Standard delivery takes 5–7 business days. Express options may
                be available at checkout.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Tracking
              </h2>
              <p>
                Once your order ships, you&apos;ll receive a tracking link via
                email or SMS.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Questions?
              </h2>
              <p>
                Contact us at{" "}
                <Link href="/contact" className="text-black underline">
                  support
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
