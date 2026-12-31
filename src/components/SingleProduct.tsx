/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { createWishlist } from "@/redux/actions/wishlistAction";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useSession } from "next-auth/react";
import { getAllProduct, getProductBySlug } from "@/redux/actions/productAction";
import { getHeaderCategories } from "@/redux/actions/categoryAction";
import { createPortal } from "react-dom";
import { Alert } from "@mui/material";
import { addToCart } from "@/redux/actions/cartAction";
import { ArrowRight } from "lucide-react";
import {
  findJeansCategory,
  getCategoryDisplayName,
  getCategoryHref,
} from "@/utils/categoryHelpers";
import type { NavigationCategory } from "@/utils/categoryHelpers";
// import { AiFillStar } from "react-icons/ai";
// import { BsHeart, BsShieldCheck, BsTruck } from "react-icons/bs";
// import { BiRefresh } from "react-icons/bi";

const SingleProduct = () => {
  // const [selectedColor, setSelectedColor] = useState(0);
  // const [selectedSize, setSelectedSize] = useState(0);
  // const [quantity, setQuantity] = useState(1);
  // const [showDescription, setShowDescription] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSession();
  const { productDetails, allProducts } = useSelector(
    (state: RootState) => state.product,
  );
  const { products } = allProducts as {
    products?: { id: number; slug: string; name?: string }[];
  };
  const pickedRef = useRef(false);
  const { product } = productDetails as unknown as {
    product: {
      gallery: { image: string }[];
      image_url?: string | null;
      name: string;
      description: string;
      rating: number;
      id: number;
      variants?: {
        id: number;
        price: string | number;
        final_price: number;
        discount: { value?: number } | null;
        stock: number;
        images?: { image: string }[];
        color_display?: string;
        size_display?: string;
        is_default: boolean;
      }[];
    };
  };

  // const defaultVariant =
  // product?.variants?.find((v) => v.is_default) ?? product?.variants?.[0];
  // const price = defaultVariant?.price;
  // const finalPrice = defaultVariant?.final_price;
  // const discount = defaultVariant?.discount?.value ?? null;
  // const stock = defaultVariant?.stock ?? 0;
  // const outOfStock = stock <= 0;
  // const hasDiscount = typeof discount === "number" && discount > 0;
  // const displayPrice = finalPrice ?? price;
  const [showCartError, setShowCartError] = useState(false);
  const [showCartSuccess, setShowCartSuccess] = useState(false);
  const [showWishlistError, setShowWishlistError] = useState(false);
  const [showWishlistSuccess, setShowWishlistSuccess] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [selectedImage, setSelectedImage] = useState<
    { image: string } | undefined
  >(undefined);
  // const [wishlistLoadingId, setWishlistLoadingId] = useState<number | null>(
  //   null
  // );
  // const [cartLoadingId, setCartLoadingId] = useState<number | null>(null);
  const { createCart } = useSelector((state: RootState) => state.cart);
  const { createWishlist: wishlistState } = useSelector(
    (state: RootState) => state.wishlist,
  );
  const {
    categories: headerCategories,
    loading: headerCategoriesLoading,
    loaded: headerCategoriesLoaded,
  } = useSelector((state: RootState) => state.category.headerCategories) as {
    categories: NavigationCategory[];
    loading: boolean;
    loaded: boolean;
  };
  const featuredCategory = findJeansCategory(headerCategories);
  const featuredCategoryCta = featuredCategory
    ? {
        href: getCategoryHref(featuredCategory),
        label: `Shop ${getCategoryDisplayName(featuredCategory)}`,
      }
    : {
        href: "/products",
        label: "Shop Products",
      };

  const {
    // loading: cartLoading,
    error: cartError,
    cart,
  } = createCart as {
    loading: boolean;
    error: string | null;
    cart: string | null;
  };

  const {
    // loading: wishlistLoading,
    error: wishlistError,
    wishlist,
  } = wishlistState as {
    loading: boolean;
    error: string | null;
    wishlist: string | null;
  };

  // const handleAddToWishlist = (product_id: number) => {
  //   dispatch(createWishlist(data?.user?.accessToken, product_id)).finally(
  //     () => {},
  //   );
  // };

  const handleAddToCart = (variant_id: number, quantity: number) => {
    // setCartLoadingId(variant_id);
    dispatch(addToCart(data?.user?.accessToken, variant_id, quantity)).finally(
      () => {
        // setCartLoadingId(null);
      },
    );
  };

  // Create portal for alerts to render at document body level
  const AlertPortal = ({ children }: { children: React.ReactNode }) => {
    if (hydrated && typeof document !== "undefined") {
      return createPortal(children, document.body);
    }
    return null;
  };

  useEffect(() => {
    if (!headerCategoriesLoaded && !headerCategoriesLoading) {
      dispatch(getHeaderCategories());
    }
  }, [dispatch, headerCategoriesLoaded, headerCategoriesLoading]);

  useEffect(() => {
    if (cartError) {
      setShowCartError(true);
      const timer = setTimeout(() => {
        setShowCartError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [cartError]);

  useEffect(() => {
    if (cart) {
      setShowCartSuccess(true);
      const timer = setTimeout(() => {
        setShowCartSuccess(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  useEffect(() => {
    if (wishlistError) {
      setShowWishlistError(true);
      const timer = setTimeout(() => {
        setShowWishlistError(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [wishlistError]);

  useEffect(() => {
    if (wishlist) {
      setShowWishlistSuccess(true);
      const timer = setTimeout(() => {
        setShowWishlistSuccess(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [wishlist]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // console.log(product);

  // const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  // const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  // const [quantity, setQuantity] = useState(1);

  // const discount = Math.round(
  //   ((product.originalPrice - product.price) / product.originalPrice) * 100
  // );

  useEffect(() => {
    if (!products?.length) {
      dispatch(getAllProduct(20));
      return;
    }
    // Pick one jeans product once from the fetched list for the Perfect Fit section.
    if (pickedRef.current) return;
    pickedRef.current = true;
    const jeansProducts = products.filter((item) => {
      const searchable = `${item.name || ""} ${item.slug || ""}`.toLowerCase();
      return searchable.includes("jean");
    });
    const candidates = jeansProducts.length ? jeansProducts : products;
    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    dispatch(getProductBySlug(selected.slug ?? selected.id));
  }, [dispatch, products]);
  useEffect(() => {
    if (product?.gallery && product.gallery.length > 0) {
      setSelectedImage({ ...product.gallery[0] });
    } else if (product?.image_url) {
      setSelectedImage({ image: product.image_url });
    }
  }, [product]);

  if (!product?.name) {
    return (
      <section className="bg-[#f3f4f0] px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="h-[520px] animate-pulse bg-gray-200" />
          <div className="flex flex-col justify-center">
            <div className="mb-4 h-3 w-24 animate-pulse rounded bg-gray-200" />
            <div className="mb-6 h-16 w-4/5 animate-pulse rounded bg-gray-200" />
            <div className="h-24 w-full animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f3f4f0] px-4 py-14 sm:px-6 lg:px-10">
      <AlertPortal>
        {cartError && showCartError && (
          <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert severity="error" onClose={() => setShowCartError(false)}>
              Failed to add to cart
            </Alert>
          </div>
        )}

        {cart && showCartSuccess && (
          <div className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert severity="success" onClose={() => setShowCartSuccess(false)}>
              Added to cart
            </Alert>
          </div>
        )}

        {wishlistError && showWishlistError && (
          <div className="fixed top-32 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert severity="error" onClose={() => setShowWishlistError(false)}>
              Failed to add to wishlist
            </Alert>
          </div>
        )}
        {wishlist && showWishlistSuccess && (
          <div className="fixed top-32 right-4 left-4 sm:left-auto sm:w-96 z-[9999] shadow-2xl">
            <Alert
              severity="success"
              onClose={() => setShowWishlistSuccess(false)}
            >
              Added to wishlist
            </Alert>
          </div>
        )}
      </AlertPortal>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-stretch">
        <div className="flex min-h-[520px] flex-col bg-gray-100">
          <div className="relative flex-1 overflow-hidden">
            <div className="relative h-[520px] w-full lg:h-full">
              <img
                src={selectedImage?.image || "/cover1.jpg"}
                alt={product.name}
                className="absolute inset-0 h-full w-full object-center object-cover hover:cursor-pointer hover:scale-105 hover:transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>
          {/* {product.gallery?.length > 1 && (
            <div className="grid grid-cols-4 gap-2 bg-white p-2">
              {product.gallery.slice(0, 4).map((image, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setSelectedImage(image.image ? { ...image } : undefined)
                  }
                  className={`relative h-20 overflow-hidden bg-gray-100 hover:cursor-pointer ${
                    selectedImage?.image === image.image
                      ? "ring-2 ring-black"
                      : "ring-1 ring-gray-200"
                  }`}
                  aria-label={`View ${product.name} image ${index + 1}`}
                >
                  <img
                    src={image.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover "
                  />
                </button>
              ))}
            </div>
          )} */}
        </div>

        <div className="flex flex-col justify-center bg-[#f3f4f0] py-4 lg:px-10">
          <span className="mb-5 block text-[11px] font-black uppercase tracking-[0.35em] text-gray-400">
            Urban Denim
          </span>
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl">
            The perfect fit.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600">
            Designed for everyday movement. Built to keep up with your style.
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Explore relaxed, straight, and regular fits.
            {/* Featured today: <span className="font-bold text-black">{product.name}</span> */}
          </p>

          {/* <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-2xl font-black text-black">Rs. {displayPrice}</p>
            {hasDiscount && price && String(price) !== String(finalPrice) && (
              <p className="text-base font-medium text-gray-400 line-through">
                Rs. {price}
              </p>
            )}
            {hasDiscount && (
              <span className="bg-black px-2.5 py-1 text-xs font-black uppercase tracking-[0.16em] text-white">
                {discount}% off
              </span>
            )}
            <span
              className={`text-sm font-bold ${
                outOfStock ? "text-red-600" : "text-green-700"
              }`}
            >
              {outOfStock ? "Currently out of stock" : "In stock"}
            </span>
          </div> */}

          {/* {product.description && (
            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500">
              {product.description}
            </p>
          )} */}

          <span className="mt-5 inline-block text-sm font-bold uppercase tracking-[0.18em] text-black underline decoration-2 underline-offset-4 transition hover:translate-x-1">
            <a
              href={featuredCategoryCta.href}
              className="flex items-center gap-1"
            >
              {featuredCategoryCta.label} <ArrowRight />
            </a>
          </span>

          <div className="mt-8 border-t border-gray-300 py-7">
            <div className="grid grid-cols-3 gap-5">
              {["Slim", "Straight", "Relaxed"].map((fit) => (
                <div key={fit}>
                  <p className="text-sm font-black uppercase tracking-[0.18em] text-black">
                    {fit}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Explore the fit</p>
                </div>
              ))}
            </div>
          </div>

          {/* <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="flex min-h-12 flex-1 items-center justify-center bg-black px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-[#f2b705] hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:cursor-not-allowed disabled:bg-gray-400"
              disabled={cartLoading || outOfStock || !defaultVariant?.id}
              onClick={(e) => {
                e.stopPropagation();
                if (defaultVariant?.id) handleAddToCart(defaultVariant.id, 1);
              }}
            >
              {cartLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>{outOfStock ? "Out of Stock" : "Shop This Fit"}</>
              )}
            </button>
            <button
              type="button"
              className="flex min-h-12 flex-1 items-center justify-center border border-black bg-transparent px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
              onClick={(e) => {
                e.stopPropagation();
                if (defaultVariant?.id) handleAddToWishlist(defaultVariant.id);
              }}
              title="Add to wishlist"
              disabled={wishlistLoading || !defaultVariant?.id}
            >
              {wishlistLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
              ) : (
                <>
                  <BsHeart className="mr-2 h-4 w-4" />
                  Wishlist
                </>
              )}
            </button>
          </div>

          <div className="mt-8 grid gap-4 text-sm text-gray-500 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <BsTruck className="h-5 w-5 text-gray-400" />
              Free shipping over ₹999
            </div>
            <div className="flex items-center gap-2">
              <BiRefresh className="h-5 w-5 text-gray-400" />7 days return
              policy
            </div>
            <div className="flex items-center gap-2">
              <BsShieldCheck className="h-5 w-5 text-gray-400" />
              Quality checked
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default SingleProduct;
