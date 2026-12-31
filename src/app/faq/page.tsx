import type { Metadata } from "next";
import Link from "next/link";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

export const metadata: Metadata = {
  title: {
    absolute: "FAQs | Shipping, Sizing & Returns – The Urban Casual",
  },
  description:
    "Answers to common questions on sizing, shipping, payments and returns at The Urban Casual — India's online store for mens jeans, tees & shirts.",
  alternates: {
    canonical: "https://www.theurbancasual.com/faq",
  },
  openGraph: {
    title: "FAQs | Shipping, Sizing & Returns – The Urban Casual",
    description:
      "Answers to common questions on sizing, shipping, payments and returns at The Urban Casual — India's online store for mens jeans, tees & shirts.",
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "How do I track my order?",
    answer:
      "Once your order ships, you'll receive a tracking link via email or SMS.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Orders can be cancelled within 1 hour of placement. Contact us immediately if you need to make changes.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major credit/debit cards, UPI, net banking, and wallets via Razorpay.",
  },
  {
    question: "How long does The Urban Casual take to deliver?",
    answer: "Standard delivery takes 5-7 business days within India.",
  },
  {
    question: "What is The Urban Casual's return policy?",
    answer:
      "The Urban Casual offers a 7-day return window on eligible items, so you can exchange or return jeans, tees and shirts that don't fit.",
  },
  {
    question: "How can I contact The Urban Casual for order support?",
    answer:
      "Email support@theurbancasual.com — the team responds Monday to Saturday, 10 am to 6 pm IST.",
  },
];

const faqSchema = buildFaqSchema(faqs);

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
              <li className="text-gray-900 font-medium">FAQ</li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Frequently Asked Questions
          </h1>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white shadow-sm rounded-lg p-6 border border-gray-100"
              >
                <h2 className="text-base font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h2>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-500">
            Still have questions?{" "}
            <Link href="/contact" className="text-black font-medium underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
