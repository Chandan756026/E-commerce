import type { Metadata } from "next";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import Footer from "@/components/Footer";
import CollectionClient from "@/components/CollectionClient";

const API_URL = "https://api.theurbancasual.com";
const SITE_URL = "https://www.theurbancasual.com";

async function getCollection(slug: string) {
  try {
    const res = await fetch(`${API_URL}/collections/${slug}`, {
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
  const collection = await getCollection(slug);

  if (!collection) {
    return { title: "Collection" };
  }

  const title = collection.name;
  const description =
    collection.description ||
    `Shop the ${collection.name} collection at The Urban Casual.`;
  const image = collection.images?.[0]?.image;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | The Urban Casual`,
      description,
      type: "website",
      images: image ? [{ url: image, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | The Urban Casual`,
      description,
      images: image ? [image] : undefined,
    },
    alternates: {
      canonical: `${SITE_URL}/collection/${slug}`,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollection(slug);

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
        name: collection?.name || "Collection",
        item: `${SITE_URL}/collection/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HeaderTop />
      <HeaderMain solid />
      <CollectionClient />
      <Footer />
    </>
  );
}
