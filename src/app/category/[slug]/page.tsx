import type { Metadata } from "next";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import Footer from "@/components/Footer";
import CategoryClient from "@/components/CategoryClient";
import { buildFaqSchema, type FaqItem } from "@/utils/seo";

const API_URL = "https://api.theurbancasual.com";
const SITE_URL = "https://www.theurbancasual.com";

interface CategorySeo {
  title: string;
  description: string;
  faqs: FaqItem[];
}

const categorySeoBySlug: Record<string, CategorySeo> = {
  "mens-jeans": {
    title: "Mens Jeans Online India | Slim & Regular Fit – Urban Casual",
    description:
      "Shop mens jeans online at The Urban Casual — slim, regular & straight fit denim in fresh washes. Comfortable stretch fabric, sizes for every fit.",
    faqs: [
      {
        question: "What fits of mens jeans does The Urban Casual offer?",
        answer:
          "The Urban Casual offers slim, regular and straight fit mens jeans in multiple washes, designed with stretch fabric for everyday comfort.",
      },
      {
        question: "How do I pick the right size for mens jeans online?",
        answer:
          "Compare your waist and inseam measurements against the size chart on each jeans product page before ordering, since fits vary slightly by style.",
      },
      {
        question: "Are The Urban Casual jeans true to size?",
        answer:
          "Customers report The Urban Casual jeans fit true to size when the product size guide is followed, with a comfortable, non-restrictive stretch.",
      },
    ],
  },
  "t-shirt": {
    title: "Mens T-Shirts Online India | Cotton Tees – Urban Casual",
    description:
      "Buy mens t-shirts online at The Urban Casual — soft cotton tees in oversized & regular fits, fresh colours for everyday city wear.",
    faqs: [
      {
        question: "What fabric are The Urban Casual mens t-shirts made from?",
        answer:
          "The Urban Casual t-shirts are made from soft cotton, offered in regular and oversized fits for breathable, all-day wear.",
      },
    ],
  },
  shirts: {
    title: "Mens Shirts Online India | Casual & Formal – Urban Casual",
    description:
      "Shop mens shirts online at The Urban Casual — casual, printed & formal styles in breathable fabric, built for work-to-weekend wear.",
    faqs: [
      {
        question:
          "Does The Urban Casual sell both casual and formal mens shirts?",
        answer:
          "Yes, The Urban Casual's shirt range spans casual prints and checks alongside plain shirts suited to office wear.",
      },
    ],
  },
};

async function getCategory(slug: string) {
  try {
    const res = await fetch(`${API_URL}/categories/${slug}/products`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  const seo = categorySeoBySlug[slug];

  if (!category && !seo) {
    return { title: "Category" };
  }

  const title = seo?.title || category.name || "Category";
  const description =
    seo?.description ||
    category.description ||
    (category?.name
      ? `Shop ${category.name} at The Urban Casual. Browse our curated ${category.name.toLowerCase()} collection.`
      : "Shop our curated collection at The Urban Casual.");

  return {
    title: {
      absolute: title,
    },
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | The Urban Casual`,
      description,
    },
    alternates: {
      canonical: `${SITE_URL}/category/${slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategory(slug);
  const seo = categorySeoBySlug[slug];
  const categoryFaqSchema = seo?.faqs.length ? buildFaqSchema(seo.faqs) : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category?.name || "Category",
        item: `${SITE_URL}/category/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {categoryFaqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(categoryFaqSchema),
          }}
        />
      )}
      <HeaderTop />
      <HeaderMain solid />
      <CategoryClient />
      <Footer />
    </>
  );
}
