/* eslint-disable @typescript-eslint/no-unused-vars */
import { addToCart } from "@/redux/actions/cartAction";
import { createWishlist } from "@/redux/actions/wishlistAction";
import { AppDispatch, RootState } from "@/redux/store";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { Alert } from "@mui/material";
import { useSession } from "next-auth/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPortal } from "react-dom";

interface propsType {
  img: string;
  title: string;
  desc: string;
  rating: number;
  discPrice: string | number;
  price: string | number;
  stock: number;
  id: number;
  variantId?: number | null;
  slug: string;
  discount?: number | null;
}

const ProductCard: React.FC<propsType> = ({
  img,
  title,
  desc,
  rating,
  discount,
  discPrice,
  price,
  stock,
  id,
  variantId,
  slug,
}) => {
  const { data } = useSession();
  const dispatch = useDispatch<AppDispatch>();
  const [showCartError, setShowCartError] = useState(false);
  const [showCartSuccess, setShowCartSuccess] = useState(false);
  const [showWishlistError, setShowWishlistError] = useState(false);
  const [showWishlistSuccess, setShowWishlistSuccess] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [wishlistLoadingId, setWishlistLoadingId] = useState<number | null>(
    null,
  );
  const [cartLoadingId, setCartLoadingId] = useState<number | null>(null);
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

  const handleAddToWishlist = () => {
    if (!variantId) return;
    setWishlistLoadingId(id);
    dispatch(createWishlist(data?.user?.accessToken, variantId)).finally(() => {
      setWishlistLoadingId(null);
    });
  };

  const handleAddToCart = (variant_id: number, quantity: number) => {
    setCartLoadingId(variant_id);
    dispatch(addToCart(data?.user?.accessToken, variant_id, quantity)).finally(
      () => {
        setCartLoadingId(null);
      },
    );
  };

  const AlertPortal = ({ children }: { children: React.ReactNode }) => {
    if (hydrated && typeof document !== "undefined") {
      return createPortal(children, document.body);
    }
    return null;
  };

  const outOfStock = stock !== undefined && stock <= 0;
  const hasDiscount = typeof discount === "number" && discount > 0;
  const displayPrice =
    discPrice !== undefined && discPrice !== null && discPrice !== ""
      ? discPrice
      : price;
  const showStrike = hasDiscount && price && price !== displayPrice;

  return (
    <>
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

      <article className="group relative flex h-full w-full flex-col bg-white">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#f2f2f2]">
          <Link
            href={`/product/${slug}`}
            aria-label={title}
            className="block h-full w-full"
          >
            <img
              src={img}
              alt={title}
              width={400}
              height={533}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </Link>

          <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
            {hasDiscount && (
              <span className="bg-black px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-white">
                Sale
              </span>
            )}
            {outOfStock && (
              <span className="bg-white px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-gray-700 ring-1 ring-gray-200">
                Sold out
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToWishlist();
            }}
            disabled={
              (wishlistLoading && wishlistLoadingId === id) || !variantId
            }
            aria-label="Add to wishlist"
            title="Add to wishlist"
            className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center bg-white text-gray-700 shadow-sm transition hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-black"
          >
            {wishlistLoading && wishlistLoadingId === id ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <Heart className="h-4 w-4" />
            )}
          </button>

          <div className="absolute inset-x-3 bottom-3 flex translate-y-2 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (variantId) handleAddToCart(variantId, 1);
              }}
              disabled={
                outOfStock ||
                (cartLoading && cartLoadingId === variantId) ||
                !variantId
              }
              aria-label="Add to cart"
              className="flex flex-1 items-center justify-center gap-2 bg-black py-3 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:bg-[#f2b705] hover:text-black disabled:cursor-not-allowed disabled:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              {cartLoading && cartLoadingId === variantId ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>{outOfStock ? "Unavailable" : "Quick add"}</span>
                </>
              )}
            </button>
            <Link
              href={`/product/${slug}`}
              aria-label="Quick view"
              title="Quick view"
              className="flex h-10 w-10 shrink-0 items-center justify-center bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
            >
              <Eye className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1 pt-4 p-2">
          <div className="mb-1 flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#2f69c9]" />
            <span className="h-3 w-3 rounded-full bg-[#161616]" />
            <span className="h-3 w-3 rounded-full bg-[#8b8d8f]" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            {desc ? desc.split(" ").slice(0, 2).join(" ") : "Urban Casual"}
          </p>
          <Link href={`/product/${slug}`} className="focus:outline-none">
            <h3 className="line-clamp-1 text-base font-bold text-gray-900 transition-colors group-hover:text-black">
              {title}
            </h3>
          </Link>
          {/* <div className="mt-2 flex items-center gap-1 text-[#f2b705]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
            <span className="ml-1 text-xs font-semibold text-gray-500">
              {rating?.toFixed(1)}
            </span>
          </div> */}
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-sm font-black text-gray-900">
              Rs. {displayPrice}
            </span>
            {showStrike && (
              <span className="text-sm text-gray-400 line-through">
                Rs. {price}
              </span>
            )}
            {hasDiscount && (
              <span className="ml-auto text-xs font-bold text-emerald-600">
                {discount}% off
              </span>
            )}
          </div>
        </div>
      </article>
    </>
  );
};

export default ProductCard;
