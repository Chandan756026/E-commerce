import type { Metadata } from "next";
import HeaderTop from "@/components/HeaderTop";
import HeaderMain from "@/components/HeaderMain";
import Footer from "@/components/Footer";
import ProductsClient from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: {
    absolute: "Mens Clothing Online India | Shop All – Urban Casual",
  },
  description:
    "Browse mens clothing online at The Urban Casual. Jeans, t-shirts, shirts & trousers in trendy fits — new drops weekly, shipped across India.",
  alternates: {
    canonical: "https://www.theurbancasual.com/products",
  },
  openGraph: {
    title: "Mens Clothing Online India | Shop All – Urban Casual",
    description:
      "Browse mens clothing online at The Urban Casual. Jeans, t-shirts, shirts & trousers in trendy fits — new drops weekly, shipped across India.",
    type: "website",
  },
};

type ProductsPageProps = {
  searchParams?: Promise<{
    q?: string;
    page?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const searchQuery = resolvedSearchParams?.q ?? "";
  const parsedPage = Number(resolvedSearchParams?.page ?? "1");
  const currentPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1;

  return (
    <>
      <HeaderTop />
      <HeaderMain solid />
      <ProductsClient currentPage={currentPage} searchQuery={searchQuery} />
      <Footer />
    </>
  );
}
