import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeaderMain from "@/components/HeaderMain";
import HeaderTop from "@/components/HeaderTop";
import ProductDetails from "@/components/ProductDetails";

const API_URL = "https://api.theurbancasual.com";
const SITE_URL = "https://www.theurbancasual.com";

async function getProduct(slug: string) {
  try {
    const res = await fetch(`${API_URL}/products/${slug}`, {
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
  const product = await getProduct(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const description =
    product.description?.slice(0, 160) ||
    `Shop ${product.name} at The Urban Casual`;
  const image = product.gallery?.[0]?.image;

  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} | The Urban Casual`,
      description,
      type: "website",
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | The Urban Casual`,
      description,
      images: image ? [image] : undefined,
    },
    alternates: {
      canonical: `${SITE_URL}/product/${slug}`,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  const productSchema = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.gallery?.map((g: { image: string }) => g.image) ?? [],
        sku: String(product.id),
        brand: {
          "@type": "Brand",
          name: "The Urban Casual",
        },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/product/${slug}`,
          priceCurrency: "INR",
          price: product.final_price ?? product.price,
          availability:
            product.stock > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          seller: {
            "@type": "Organization",
            name: "The Urban Casual",
          },
        },
      }
    : null;

  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      <HeaderTop />
      <HeaderMain solid />
      <ProductDetails />
      <Footer />
    </>
  );
}
