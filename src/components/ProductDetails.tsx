"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { Alert } from "@mui/material";
import { createPortal } from "react-dom";
import { useSwipeable } from "react-swipeable";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  RefreshCw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { AppDispatch, RootState } from "@/redux/store";
import { getProductBySlug } from "@/redux/actions/productAction";
import { addToCart } from "@/redux/actions/cartAction";
import { createWishlist } from "@/redux/actions/wishlistAction";
import ProductCard from "@/components/ProductCard";
import { BASE_URL } from "@/utils/api";

type ProductImage = {
  id: number;
  image: string;
  alt_text: string | null;
  is_primary: boolean;
  display_order: number;
  card?: string | null;
};

type ProductInfoValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ProductInfoValue[]
  | { [key: string]: ProductInfoValue };

type GalleryImage = ProductImage & {
  product: number;
  uploaded_at: string;
};

type Variant = {
  id: number;
  sku: string;
  price: string;
  final_price: number;
  discount: {
    name?: string;
    type?: string;
    value?: number;
  } | null;
  stock: number;
  color: number;
  size: number;
  images: ProductImage[];
  color_display: string;
  color_hex?: string | null;
  color_code?: string | null;
  hex_code?: string | null;
  size_display: string;
  weight: string;
  length: string;
  width: string;
  height: string;
  is_default: boolean;
};

type Product = {
  id: number;
  name: string;
  description: string;
  slug: string;
  gallery: GalleryImage[];
  image_url: string | null;
  variants: Variant[];
  categories: number[];
  tags: number[];
  price?: string | number;
  final_price?: string | number;
  stock?: number;
  details?: ProductInfoValue;
  care_instructions?: ProductInfoValue;
  composition?: ProductInfoValue;
  manufacturing_info?: ProductInfoValue;
  model_info?: ProductInfoValue;
  size_charts?: ProductInfoValue;
  notes?: ProductInfoValue;
  discount?: {
    name?: string;
    type?: string;
    value?: number;
  } | null;
};

type RelatedProduct = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image_url: string | null;
  variants: Variant[];
};

type DisplayImage = {
  image: string;
  alt_text: string | null;
  card?: string | null;
};

const FALLBACK_PRODUCT_IMAGE = "/logo.png";

const COLOR_HEX_BY_NAME: Record<string, string> = {
  beige: "#d8c3a5",
  black: "#111111",
  blue: "#2563eb",
  brown: "#8b5a2b",
  cream: "#f3ead7",
  green: "#2f7d32",
  grey: "#9ca3af",
  gray: "#9ca3af",
  maroon: "#7f1d1d",
  navy: "#1e3a8a",
  orange: "#f97316",
  pink: "#ec4899",
  purple: "#7c3aed",
  red: "#dc2626",
  white: "#ffffff",
  yellow: "#eab308",
};

const normalizeHexCode = (value?: string | null) => {
  if (!value) return null;
  const trimmed = value.trim();
  const hex = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  return /^#(?:[0-9a-fA-F]{3}){1,2}$/.test(hex) ? hex : null;
};

const getVariantColorHex = (variant: Variant) =>
  normalizeHexCode(variant.color_hex) ||
  normalizeHexCode(variant.color_code) ||
  normalizeHexCode(variant.hex_code) ||
  COLOR_HEX_BY_NAME[variant.color_display.toLowerCase()] ||
  "#d1d5db";

const formatPrice = (value: string | number | undefined | null) => {
  if (value === undefined || value === null || value === "") return "0";
  return String(value);
};

const formatInfoLabel = (value: string) =>
  value.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

const hasInfoValue = (value: ProductInfoValue): boolean => {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "number" || typeof value === "boolean") return true;
  if (Array.isArray(value)) return value.some(hasInfoValue);
  return Object.values(value).some(hasInfoValue);
};

const renderInfoValue = (
  value: ProductInfoValue,
  keyPrefix: string,
): React.ReactNode => {
  if (!hasInfoValue(value)) {
    return <span className="text-gray-400">Not available</span>;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return <span>{String(value)}</span>;
  }

  if (Array.isArray(value)) {
    const visibleItems = value.filter(hasInfoValue);
    return (
      <ul className="list-disc space-y-2 pl-5">
        {visibleItems.map((item, index) => (
          <li key={`${keyPrefix}-${index}`} className="leading-6">
            {renderInfoValue(item, `${keyPrefix}-${index}`)}
          </li>
        ))}
      </ul>
    );
  }

  const objectValue = value as { [key: string]: ProductInfoValue };

  return (
    <dl className="space-y-2">
      {Object.entries(objectValue)
        .filter(([, item]) => hasInfoValue(item))
        .map(([key, item]) => (
          <div
            key={`${keyPrefix}-${key}`}
            className="grid gap-1 sm:grid-cols-3"
          >
            <dt className="font-medium text-gray-900">
              {formatInfoLabel(key)}
            </dt>
            <dd className="sm:col-span-2">
              {renderInfoValue(item, `${keyPrefix}-${key}`)}
            </dd>
          </div>
        ))}
    </dl>
  );
};

const copyToClipboard = async (value: string) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
};

const ProductDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSession();
  const { productDetails } = useSelector((state: RootState) => state.product);
  const { product, loading: productLoading } = productDetails as unknown as {
    product: Product;
    loading: boolean;
  };

  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [relatedLoading, setRelatedLoading] = useState(false);

  const [showCartError, setShowCartError] = useState(false);
  const [showCartSuccess, setShowCartSuccess] = useState(false);
  const [showWishlistError, setShowWishlistError] = useState(false);
  const [showWishlistSuccess, setShowWishlistSuccess] = useState(false);
  const [showShareSuccess, setShowShareSuccess] = useState(false);
  const [showShareError, setShowShareError] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openInfoSections, setOpenInfoSections] = useState<
    Record<string, boolean>
  >({});
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");

  const { createCart } = useSelector((state: RootState) => state.cart);
  const { createWishlist: wishlistState } = useSelector(
    (state: RootState) => state.wishlist,
  );

  const {
    loading: cartLoading,
    error: cartError,
    cart,
  } = createCart as {
    loading: boolean;
    error: string | null;
    cart: string | null;
  };

  const {
    loading: wishlistLoading,
    error: wishlistError,
    wishlist,
  } = wishlistState as {
    loading: boolean;
    error: string | null;
    wishlist: string | null;
  };

  useEffect(() => {
    setSelectedVariant(null);
    setSelectedColor("");
    setSelectedSize("");
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setOpenInfoSections({});
    dispatch(getProductBySlug(slug));
  }, [dispatch, slug]);

  useEffect(() => {
    if (!slug) return;
    setRelatedLoading(true);
    fetch(`${BASE_URL}products/slug/${slug}/related/`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : (data.results ?? []);
        setRelatedProducts(list);
      })
      .catch(() => setRelatedProducts([]))
      .finally(() => setRelatedLoading(false));
  }, [slug]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (product?.variants?.length) {
      const def =
        product.variants.find((v) => v.is_default) || product.variants[0];
      setSelectedVariant(def);
      setSelectedColor(def.color_display);
      setSelectedSize(def.size_display);
    }
  }, [product]);

  useEffect(() => {
    if (!product?.variants || !selectedColor || !selectedSize) return;
    const match = product.variants.find(
      (v) =>
        v.color_display === selectedColor && v.size_display === selectedSize,
    );
    if (match) setSelectedVariant(match);
  }, [selectedColor, selectedSize, product]);

  const displayImages = useMemo((): DisplayImage[] => {
    if (selectedVariant?.images?.length) {
      const variantImages = selectedVariant.images
        .filter((i) => i.card || i.image)
        .map((i) => ({
          image: i.card ?? i.image,
          alt_text: i.alt_text,
        }));

      if (variantImages.length) return variantImages;
    }

    if (product?.gallery?.length) {
      const galleryImages = product.gallery
        .filter((i) => i.image)
        .map((i) => ({
          image: i.image,
          alt_text: i.alt_text,
        }));

      if (galleryImages.length) return galleryImages;
    }

    if (product?.image_url) {
      return [{ image: product.image_url, alt_text: product.name }];
    }

    return [{ image: FALLBACK_PRODUCT_IMAGE, alt_text: "Product image" }];
  }, [selectedVariant, product]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [displayImages]);

  const activeImage = displayImages[activeImageIndex] ?? displayImages[0];
  const hasMultipleImages = displayImages.length > 1;

  const goToImage = useCallback(
    (index: number) => {
      if (!displayImages.length) return;
      setActiveImageIndex(
        ((index % displayImages.length) + displayImages.length) %
          displayImages.length,
      );
    },
    [displayImages.length],
  );

  const showPreviousImage = useCallback(() => {
    goToImage(activeImageIndex - 1);
  }, [activeImageIndex, goToImage]);

  const showNextImage = useCallback(() => {
    goToImage(activeImageIndex + 1);
  }, [activeImageIndex, goToImage]);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => {
      if (hasMultipleImages) showNextImage();
    },
    onSwipedRight: () => {
      if (hasMultipleImages) showPreviousImage();
    },
    swipeDuration: 250,
    preventScrollOnSwipe: true,
    trackMouse: false,
  });

  const colorOptions = useMemo(() => {
    const options = new Map<string, { name: string; hexCode: string }>();

    product?.variants?.forEach((variant) => {
      if (!variant.color_display || options.has(variant.color_display)) return;
      options.set(variant.color_display, {
        name: variant.color_display,
        hexCode: getVariantColorHex(variant),
      });
    });

    return [...options.values()];
  }, [product]);

  const uniqueSizes = useMemo(
    () => [...new Set(product?.variants?.map((v) => v.size_display) ?? [])],
    [product],
  );

  const isSizeAvailableForColor = (size: string) =>
    product?.variants?.some(
      (v) =>
        v.color_display === selectedColor &&
        v.size_display === size &&
        v.stock > 0,
    ) ?? false;

  const handleAddToWishlist = () => {
    if (!selectedVariant?.id) return;
    dispatch(createWishlist(data?.user?.accessToken, selectedVariant.id));
  };

  const handleAddToCart = (variant_id: number, quantity: number) => {
    dispatch(addToCart(data?.user?.accessToken, variant_id, quantity));
  };

  const handleShareProduct = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `https://www.theurbancasual.com/product/${slug}`;
    const shareTitle = product?.name || "The Urban Casual product";

    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: product?.description || shareTitle,
          url: shareUrl,
        });
      } else {
        await copyToClipboard(shareUrl);
      }
      setShowShareSuccess(true);
    } catch (error) {
      if ((error as Error)?.name === "AbortError") return;
      setShowShareError(true);
    }
  };

  const AlertPortal = ({ children }: { children: React.ReactNode }) => {
    if (hydrated && typeof document !== "undefined") {
      return createPortal(children, document.body);
    }
    return null;
  };

  useEffect(() => {
    if (!cartError) return;
    setShowCartError(true);
    const t = setTimeout(() => setShowCartError(false), 4000);
    return () => clearTimeout(t);
  }, [cartError]);

  useEffect(() => {
    if (!cart) return;
    setShowCartSuccess(true);
    const t = setTimeout(() => setShowCartSuccess(false), 4000);
    return () => clearTimeout(t);
  }, [cart]);

  useEffect(() => {
    if (!wishlistError) return;
    setShowWishlistError(true);
    const t = setTimeout(() => setShowWishlistError(false), 4000);
    return () => clearTimeout(t);
  }, [wishlistError]);

  useEffect(() => {
    if (!wishlist) return;
    setShowWishlistSuccess(true);
    const t = setTimeout(() => setShowWishlistSuccess(false), 4000);
    return () => clearTimeout(t);
  }, [wishlist]);

  useEffect(() => {
    if (!showShareSuccess) return;
    const t = setTimeout(() => setShowShareSuccess(false), 3000);
    return () => clearTimeout(t);
  }, [showShareSuccess]);

  useEffect(() => {
    if (!showShareError) return;
    const t = setTimeout(() => setShowShareError(false), 3000);
    return () => clearTimeout(t);
  }, [showShareError]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft" && hasMultipleImages) showPreviousImage();
      if (event.key === "ArrowRight" && hasMultipleImages) showNextImage();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultipleImages, lightboxOpen, showNextImage, showPreviousImage]);

  const price = selectedVariant?.price ?? product?.price;
  const finalPrice = selectedVariant?.final_price ?? product?.final_price;
  const discount =
    selectedVariant?.discount?.value ?? product?.discount?.value ?? null;
  const stock = selectedVariant?.stock ?? product?.stock ?? 0;
  const outOfStock = stock <= 0;
  const hasDiscount = typeof discount === "number" && discount > 0;
  const displayPrice = finalPrice ?? price;
  const productInfoSections = [
    { key: "details", label: "Details", value: product?.details },
    {
      key: "care-instructions",
      label: "Care Instruction",
      value: product?.care_instructions,
    },
    { key: "composition", label: "Composition", value: product?.composition },
    {
      key: "manufacturing-info",
      label: "Manufacturing Info",
      value: product?.manufacturing_info,
    },
    { key: "model-info", label: "Model Info", value: product?.model_info },
    { key: "size-chart", label: "Size Chart", value: product?.size_charts },
    { key: "notes", label: "Notes", value: product?.notes },
  ];
  const toggleInfoSection = (key: string) => {
    setOpenInfoSections((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  if (productLoading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2">
          <div className="h-4 w-10 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-2 animate-pulse rounded bg-gray-200" />
          <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
        </div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[3/4] animate-pulse bg-gray-200" />
            ))}
          </div>
          <div className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="h-9 w-4/5 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-28 animate-pulse rounded bg-gray-200" />
            <div className="h-10 w-44 animate-pulse rounded bg-gray-200" />
            <div className="space-y-2">
              <div className="h-4 animate-pulse rounded bg-gray-200" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200" />
            </div>
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-10 w-20 animate-pulse rounded-full bg-gray-200"
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="h-12 animate-pulse rounded-xl bg-gray-200" />
              <div className="h-12 animate-pulse rounded-xl bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <AlertPortal>
        {cartError && showCartError && (
          <div className="fixed left-4 right-4 top-20 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert severity="error" onClose={() => setShowCartError(false)}>
              Failed to add to cart
            </Alert>
          </div>
        )}
        {cart && showCartSuccess && (
          <div className="fixed left-4 right-4 top-20 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert severity="success" onClose={() => setShowCartSuccess(false)}>
              Added to cart
            </Alert>
          </div>
        )}
        {wishlistError && showWishlistError && (
          <div className="fixed left-4 right-4 top-32 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert severity="error" onClose={() => setShowWishlistError(false)}>
              Failed to add to wishlist
            </Alert>
          </div>
        )}
        {wishlist && showWishlistSuccess && (
          <div className="fixed left-4 right-4 top-32 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert
              severity="success"
              onClose={() => setShowWishlistSuccess(false)}
            >
              Added to wishlist
            </Alert>
          </div>
        )}
        {showShareSuccess && (
          <div className="fixed left-4 right-4 top-44 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert
              severity="success"
              onClose={() => setShowShareSuccess(false)}
            >
              Product link copied
            </Alert>
          </div>
        )}
        {showShareError && (
          <div className="fixed left-4 right-4 top-44 z-[9999] shadow-2xl sm:left-auto sm:w-96">
            <Alert severity="error" onClose={() => setShowShareError(false)}>
              Unable to share this product
            </Alert>
          </div>
        )}
      </AlertPortal>

      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center text-sm font-medium text-gray-500">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-gray-900">
            Products
          </Link>
          {product?.name && (
            <>
              <span className="mx-2 hidden sm:inline">/</span>
              <span className="hidden max-w-xs truncate text-gray-900 sm:inline">
                {product.name}
              </span>
            </>
          )}
        </nav>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] xl:grid-cols-[minmax(0,1.22fr)_minmax(420px,0.78fr)]">
          <section aria-label="Product media" className="min-w-0">
            <div
              className={`grid gap-4 ${
                hasMultipleImages ? "sm:grid-cols-2" : "sm:grid-cols-1"
              }`}
            >
              {displayImages.map((img, index) => (
                <div
                  key={`${img.image}-${index}`}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]"
                >
                  <img
                    src={img.image}
                    alt={img.alt_text ?? product?.name ?? "Product image"}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    loading={index === 0 ? "eager" : "lazy"}
                  />

                  <button
                    type="button"
                    className="absolute inset-0 z-10 cursor-zoom-in"
                    onClick={() => {
                      goToImage(index);
                      setLightboxOpen(true);
                    }}
                    aria-label={`Open product image ${index + 1} zoom`}
                  />

                  {index === 0 && (
                    <>
                      <div className="absolute right-4 top-4 z-20 flex flex-col gap-3">
                        <button
                          type="button"
                          onClick={handleAddToWishlist}
                          disabled={wishlistLoading || !selectedVariant?.id}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-sm ring-1 ring-black/5 transition hover:bg-white disabled:cursor-not-allowed disabled:text-gray-300"
                          aria-label="Add to wishlist"
                          title="Add to wishlist"
                        >
                          {wishlistLoading ? (
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          ) : (
                            <Heart className="h-5 w-5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleShareProduct}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-sm ring-1 ring-black/5 transition hover:bg-white"
                          aria-label="Share product"
                          title="Share product"
                        >
                          <Share2 className="h-5 w-5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </section>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="border-b border-gray-100 pb-5">
                <h1 className="text-2xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-3xl">
                  {product?.name}
                </h1>
                {selectedVariant?.sku && (
                  <p className="mt-2 text-xs font-medium uppercase tracking-widest text-gray-400">
                    SKU: {selectedVariant.sku}
                  </p>
                )}
              </div>

              <div className="border-b border-gray-100 py-5">
                <div className="flex flex-wrap items-end gap-3">
                  <p className="text-3xl font-semibold text-gray-950">
                    Rs. {formatPrice(displayPrice)}
                  </p>
                  {hasDiscount &&
                    price &&
                    String(price) !== String(finalPrice) && (
                      <p className="pb-1 text-base font-medium text-gray-400 line-through">
                        Rs. {formatPrice(price)}
                      </p>
                    )}
                  {hasDiscount && (
                    <span className="mb-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {discount}% off
                    </span>
                  )}
                </div>
                <p
                  className={`mt-3 text-sm font-medium ${
                    outOfStock ? "text-red-600" : "text-green-700"
                  }`}
                >
                  {outOfStock ? "Currently out of stock" : " In stock "}
                </p>
              </div>

              {colorOptions.length > 0 && (
                <div className="border-b border-gray-100 py-5">
                  <h2 className="text-sm font-semibold text-gray-950">
                    Color{" "}
                    <span className="font-normal text-gray-500">
                      {selectedColor}
                    </span>
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {colorOptions.map((color) => (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border transition focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${
                          selectedColor === color.name
                            ? "border-black ring-2 ring-black ring-offset-2"
                            : "border-gray-300 hover:border-gray-600"
                        }`}
                        title={color.name}
                        aria-label={`Select ${color.name} color`}
                      >
                        <span
                          className="h-8 w-8 rounded-full border border-black/10"
                          style={{ backgroundColor: color.hexCode }}
                        />
                        <span className="sr-only">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {uniqueSizes.length > 0 && (
                <div className="border-b border-gray-100 py-5">
                  <h2 className="text-sm font-semibold text-gray-950">
                    Size{" "}
                    <span className="font-normal text-gray-500">
                      {selectedSize}
                    </span>
                  </h2>
                  <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {uniqueSizes.map((size) => {
                      const available = isSizeAvailableForColor(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          disabled={!available}
                          className={`h-11 rounded-xl border text-sm font-semibold transition ${
                            selectedSize === size
                              ? "border-black bg-black text-white"
                              : available
                                ? "border-gray-200 text-gray-800 hover:border-gray-500"
                                : "cursor-not-allowed border-gray-100 text-gray-300 line-through"
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-5">
                <button
                  type="button"
                  disabled={cartLoading || outOfStock || !selectedVariant?.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (selectedVariant?.id) {
                      handleAddToCart(selectedVariant.id, 1);
                    }
                  }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black px-6 text-base font-semibold text-white transition hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  {cartLoading ? (
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5" />
                      {outOfStock ? "Out of stock" : "Add to cart"}
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={wishlistLoading || !selectedVariant?.id}
                    onClick={handleAddToWishlist}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 transition hover:border-gray-400 hover:bg-gray-50 disabled:cursor-not-allowed disabled:text-gray-300"
                  >
                    {wishlistLoading ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    ) : (
                      <Heart className="h-4 w-4" />
                    )}
                    Wishlist
                  </button>
                  <button
                    type="button"
                    onClick={handleShareProduct}
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 transition hover:border-gray-400 hover:bg-gray-50"
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              </div>

              {product?.description && (
                <div className="border-b border-gray-100 py-5">
                  <h2 className="text-sm font-semibold text-gray-950">
                    Description
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {product.description}
                  </p>
                </div>
              )}

              <div className="divide-y divide-gray-100 border-b border-gray-100">
                {productInfoSections.map((section) => {
                  const isOpen = Boolean(openInfoSections[section.key]);
                  return (
                    <div key={section.key} className="py-1">
                      <button
                        type="button"
                        onClick={() => toggleInfoSection(section.key)}
                        className="flex w-full items-center justify-between gap-3 py-3 text-left text-sm font-semibold text-gray-950 transition hover:text-black"
                        aria-expanded={isOpen}
                      >
                        <span>{section.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-gray-400 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-4 text-sm leading-6 text-gray-600">
                          {renderInfoValue(section.value, section.key)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-3 border-gray-100 pt-5 text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-gray-400" />
                  <span>Free shipping on orders over Rs. 999</span>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 text-gray-400" />
                  <span>7-days return policy</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-gray-400" />
                  <span>Secure checkout and quality assurance</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* {selectedVariant && (
          <section className="mt-14 border-t border-gray-200 pt-8 lg:mt-20">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  Product
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-gray-950">
                  Details
                </h2>
              </div>
            </div>
            <dl className="grid overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: "SKU", value: selectedVariant.sku },
                { label: "Color", value: selectedVariant.color_display },
                { label: "Size", value: selectedVariant.size_display },
                {
                  label: "Weight",
                  value: selectedVariant.weight
                    ? `${selectedVariant.weight} kg`
                    : null,
                },
                {
                  label: "Dimensions (L x W x H)",
                  value:
                    selectedVariant.length &&
                    selectedVariant.width &&
                    selectedVariant.height
                      ? `${selectedVariant.length} x ${selectedVariant.width} x ${selectedVariant.height} cm`
                      : null,
                },
              ]
                .filter((d) => d.value)
                .map((d) => (
                  <div
                    key={d.label}
                    className="border-b border-r border-gray-100 bg-white p-5 last:border-r-0"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                      {d.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium text-gray-900">
                      {d.value}
                    </dd>
                  </div>
                ))}
            </dl>
          </section>
        )} */}

        {(relatedLoading || relatedProducts.length > 0) && (
          <section className="mt-14 border-t border-gray-200 pt-8 lg:mt-20">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  More styles
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-gray-950">
                  You might also like
                </h2>
              </div>
              <Link
                href="/products"
                className="hidden text-sm font-semibold text-gray-500 transition hover:text-black sm:block"
              >
                View all
              </Link>
            </div>
            {relatedLoading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-72 rounded-2xl bg-gray-200" />
                    <div className="mt-4 space-y-2">
                      <div className="h-4 w-3/4 rounded bg-gray-200" />
                      <div className="h-4 w-1/2 rounded bg-gray-200" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {relatedProducts.map((rp) => {
                  const defaultVariant =
                    rp.variants?.find((v) => v.is_default) ?? rp.variants?.[0];
                  return (
                    <ProductCard
                      key={rp.id}
                      id={rp.id}
                      slug={rp.slug}
                      title={rp.name}
                      desc={rp.description}
                      img={
                        defaultVariant?.images?.[0]?.card ?? rp.image_url ?? ""
                      }
                      price={defaultVariant?.price ?? 0}
                      discPrice={
                        defaultVariant?.final_price ??
                        defaultVariant?.price ??
                        0
                      }
                      discount={defaultVariant?.discount?.value ?? null}
                      stock={defaultVariant?.stock ?? 0}
                      variantId={defaultVariant?.id ?? null}
                      rating={0}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>

      {lightboxOpen && (
        <AlertPortal>
          <div
            className="fixed inset-0 z-[10000] bg-black/90 p-4 text-white"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setLightboxOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close image zoom"
            >
              <X className="h-6 w-6" />
            </button>

            <div
              {...swipeHandlers}
              className="mx-auto flex h-full max-w-6xl flex-col justify-center gap-4"
            >
              <div className="relative min-h-0 flex-1">
                <img
                  src={activeImage.image}
                  alt={activeImage.alt_text ?? product?.name ?? "Product image"}
                  className="absolute inset-0 h-full w-full object-contain object-center"
                />
                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      onClick={showPreviousImage}
                      className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                      aria-label="Previous product image"
                    >
                      <ChevronLeft className="h-7 w-7" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextImage}
                      className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                      aria-label="Next product image"
                    >
                      <ChevronRight className="h-7 w-7" />
                    </button>
                  </>
                )}
              </div>

              {hasMultipleImages && (
                <div className="mx-auto flex max-w-full gap-2 overflow-x-auto pb-1 pl-2 pt-2">
                  {displayImages.map((img, index) => (
                    <button
                      key={`${img.image}-lightbox-${index}`}
                      type="button"
                      onClick={() => goToImage(index)}
                      className={`relative h-16 w-12 flex-shrink-0 overflow-hidden rounded-md bg-white/10 ${
                        activeImageIndex === index
                          ? "ring-2 ring-white"
                          : "ring-1 ring-white/20"
                      }`}
                      aria-label={`View product image ${index + 1}`}
                    >
                      <img
                        src={img.image}
                        alt={img.alt_text ?? product?.name ?? "Product image"}
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </AlertPortal>
      )}
    </div>
  );
};

export default ProductDetails;
