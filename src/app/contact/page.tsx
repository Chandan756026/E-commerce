import type { Metadata } from "next";
import Link from "next/link";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us | The Urban Casual Customer Support",
  },
  description:
    "Reach The Urban Casual for order help, sizing questions or general queries. Email support@theurbancasual.com, Mon–Sat, 10 am–6 pm IST.",
  alternates: {
    canonical: "https://www.theurbancasual.com/contact",
  },
  openGraph: {
    title: "Contact Us | The Urban Casual Customer Support",
    description:
      "Reach The Urban Casual for order help, sizing questions or general queries. Email support@theurbancasual.com, Mon–Sat, 10 am–6 pm IST.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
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
              <li className="text-gray-900 font-medium">Contact Us</li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-gray-600 mb-8">
            Have a question or need help? Reach out to us and we&apos;ll get
            back to you as soon as possible.
          </p>
          <div className="bg-white shadow-lg rounded-lg p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                Email
              </h2>
              <p className="text-gray-600">support@theurbancasual.com</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                Business Hours
              </h2>
              <p className="text-gray-600">
                Monday – Saturday, 10 AM – 6 PM IST
              </p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                Owned & Operated By
              </h2>
              <p className="text-gray-600">Teetide Green Fashion Pvt. Ltd</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
