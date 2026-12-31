/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import React from "react";
import { AppDispatch, RootState } from "@/redux/store";
import {
  applyCartCoupon,
  deleteCart,
  getAllCart,
  removeCartCoupon,
  updateCartQuantity,
} from "@/redux/actions/cartAction";
import { useRouter } from "next/navigation";
import { getAllDeliveries } from "@/redux/actions/deliveryAction";
import Link from "next/link";

interface CartImage {
  image: string;
}

interface CartVariant {
  price?: string | number;
  final_price?: number;
  images?: CartImage[];
  color_display?: string;
  size_display?: string;
}

interface CartProduct {
  id: number;
  name: string;
  gallery?: CartImage[];
  image_url?: string | null;
  description?: string;
}

interface CartItem {
  id: number;
  product: CartProduct;
  variant?: CartVariant;
  quantity: number;
  item_total: number;
  remaining_stock?: number;
}

interface CartType {
  overall_total?: number | string;
  subtotal?: number | string;
  cart_total?: number | string;
  discount_amount?: number | string;
  coupon_discount?: number | string;
  coupon_code?: string | null;
  coupon?: {
    code?: string | null;
  } | null;
  applied_coupon?: {
    code?: string | null;
    discount_amount?: number | string;
  } | null;
  data?: CartItem[];
}

const formatAmount = (value: number | string | undefined | null) => {
  if (value === undefined || value === null || value === "") return "0";
  return String(value);
};

const toNumber = (value: number | string | undefined | null) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const Cart = () => {
  const { data, status, update } = useSession();
  const [isCheckingAddress, setIsCheckingAddress] = useState(false);
  const [removeTargetId, setRemoveTargetId] = useState<number | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponInputError, setCouponInputError] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading, error, carts } = useSelector(
    (state: RootState) => state.cart.allCarts,
  );
  const { allDeliveries } = useSelector((state: RootState) => state.delivery);

  const cartDetails = carts as CartType;
  type DeliveryAddress = { id: number; [key: string]: any };
  const deliveryAddresses: DeliveryAddress[] = allDeliveries?.deliveries || [];

  const { cart: deleteCartStat } = useSelector(
    (state: RootState) => state.cart.deleteCart,
  );
  const { cart: updateCartStat } = useSelector(
    (state: RootState) => state.cart.updateCart,
  );
  const {
    loading: applyCouponLoading,
    error: applyCouponError,
    success: applyCouponSuccess,
  } = useSelector((state: RootState) => state.cart.applyCoupon);
  const {
    loading: removeCouponLoading,
    error: removeCouponError,
  } = useSelector((state: RootState) => state.cart.removeCoupon);

  const appliedCouponCode =
    cartDetails?.coupon_code ||
    cartDetails?.coupon?.code ||
    cartDetails?.applied_coupon?.code ||
    "";
  const discountAmount =
    toNumber(cartDetails?.discount_amount) ||
    toNumber(cartDetails?.coupon_discount) ||
    toNumber(cartDetails?.applied_coupon?.discount_amount);
  const cartTotal = cartDetails?.overall_total ?? 0;
  const subtotal =
    cartDetails?.subtotal ??
    cartDetails?.cart_total ??
    (discountAmount ? toNumber(cartTotal) + discountAmount : cartTotal);
  const cartItems = cartDetails?.data ?? [];
  const cartItemCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );

  const handleCheckout = async () => {
    setIsCheckingAddress(true);
    try {
      let accessToken = data?.user?.accessToken;

      // Token may have expired since last session fetch. Force a session
      // refetch (server re-mints access from the refresh cookie) before giving up.
      if (!accessToken) {
        const refreshed = (await update()) as typeof data;
        accessToken = refreshed?.user?.accessToken;
      }

      if (!accessToken) {
        router.push(
          `/login?from=${encodeURIComponent(window.location.pathname)}`,
        );
        return;
      }

      if (deliveryAddresses.length === 0) {
        router.push(
          `/checkout/add-address?from=${encodeURIComponent(window.location.pathname)}`,
        );
      } else {
        router.push("/checkout/select-address");
      }
    } catch (error) {
      console.error("Error during checkout:", error);
    } finally {
      setIsCheckingAddress(false);
    }
  };

  const handleRemoveFromCart = (cartItemId: number) => {
    dispatch(deleteCart(data?.user?.accessToken, cartItemId));
    setRemoveTargetId(null);
  };

  const handleQuantityChange = (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    dispatch(
      updateCartQuantity(data?.user?.accessToken, cartItemId, newQuantity),
    );
  };

  const handleApplyCoupon = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedCode = couponCode.trim();

    if (!trimmedCode) {
      setCouponInputError("Enter a coupon code");
      return;
    }

    setCouponInputError("");
    dispatch(applyCartCoupon(data?.user?.accessToken, trimmedCode));
  };

  const handleRemoveCoupon = () => {
    setCouponInputError("");
    dispatch(removeCartCoupon(data?.user?.accessToken));
  };

  useEffect(() => {
    if (status === "loading") return;
    dispatch(getAllCart(data?.user?.accessToken));
    if (data?.user?.accessToken) {
      dispatch(getAllDeliveries(data.user.accessToken));
    }
  }, [
    status,
    data,
    data?.user?.accessToken,
    dispatch,
    deleteCartStat,
    updateCartStat,
  ]);

  useEffect(() => {
    if (applyCouponSuccess) setCouponCode("");
  }, [applyCouponSuccess]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#eaeded] px-4 pt-28 pb-10">
        <div className="mx-auto max-w-7xl bg-white p-8">
          <div className="flex min-h-[360px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-b-black" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#eaeded] px-4 pt-28 pb-10">
        <div className="mx-auto max-w-7xl bg-white p-8 text-center">
          <h2 className="mb-3 text-2xl font-semibold text-red-600">Error</h2>
          <p className="text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Remove Confirmation Modal */}
      {removeTargetId !== null && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRemoveTargetId(null);
          }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl p-7 w-full max-w-sm mx-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-full mb-4 mx-auto">
              <svg
                className="w-6 h-6 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1 text-center">
              Remove Item
            </h2>
            <p className="text-gray-500 text-sm mb-6 text-center">
              This item will be removed from your cart.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setRemoveTargetId(null)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRemoveFromCart(removeTargetId)}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[#eaeded] px-3 pt-28 pb-10 sm:px-5 lg:px-8">
        {cartItems.length === 0 ? (
          <div className="mx-auto max-w-7xl bg-white px-5 py-12 shadow-sm sm:px-8">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-10 w-10 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h1 className="mb-2 text-3xl font-normal text-[#0f1111]">
                Your cart is empty
              </h1>
              <p className="mb-7 text-sm text-[#565959]">
                Shop today&apos;s styles and add your favorites to the cart.
              </p>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-sm bg-black px-7 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0 bg-white shadow-sm">
              <div className="border-b border-[#ddd] px-4 pt-5 pb-3 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-normal leading-tight text-[#0f1111] sm:text-[32px]">
                      Shopping Cart
                    </h1>
                    <Link
                      href="/"
                      className="mt-1 inline-block text-sm text-[#007185] hover:text-[#c7511f] hover:underline"
                    >
                      Continue shopping
                    </Link>
                  </div>
                  <span className="hidden pt-8 text-sm text-[#565959] md:block">
                    Price
                  </span>
                </div>
              </div>

              <div className="border-b border-[#ddd] px-4 py-3 sm:px-6">
                <p className="text-sm text-[#0f1111]">
                  Part of your order qualifies for{" "}
                  <span className="font-semibold text-[#007600]">
                    FREE Delivery
                  </span>
                  . Choose FREE Delivery option at checkout.
                </p>
              </div>

              <div>
                {cartItems.map((cartItem) => {
                const isLowStock =
                  cartItem.remaining_stock != null &&
                  cartItem.remaining_stock <= 5;
                const unitPrice =
                  cartItem.variant?.final_price ?? cartItem.variant?.price ?? 0;
                return (
                  <article
                    className="grid gap-4 border-b border-[#ddd] px-4 py-5 sm:px-6 md:grid-cols-[156px_minmax(0,1fr)_128px]"
                    key={cartItem.id}
                  >
                    <div className="flex justify-center md:block">
                      <img
                        src={
                          cartItem.variant?.images?.[0]?.image ||
                          cartItem.product.gallery?.[0]?.image ||
                          cartItem.product.image_url ||
                          "/placeholder.png"
                        }
                        alt={cartItem.product.name}
                        width={156}
                        height={156}
                        className="h-36 w-36 object-contain sm:h-40 sm:w-40 md:h-[156px] md:w-[156px]"
                      />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-lg font-normal leading-snug text-[#0f1111]">
                        {cartItem.product.name}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#007600]">
                        In stock
                      </p>
                      <p className="mt-1 text-xs text-[#565959]">
                        Eligible for FREE Shipping
                      </p>
                      <p className="mt-1 text-sm text-[#565959]">
                        Rs. {formatAmount(unitPrice)} each
                      </p>

                      {(cartItem.variant?.color_display ||
                        cartItem.variant?.size_display) && (
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#0f1111]">
                          {cartItem.variant?.color_display && (
                            <p>
                              <span className="font-semibold">Color:</span>{" "}
                              {cartItem.variant.color_display}
                            </p>
                          )}
                          {cartItem.variant?.size_display && (
                            <p>
                              <span className="font-semibold">Size:</span>{" "}
                              {cartItem.variant.size_display}
                            </p>
                          )}
                        </div>
                      )}

                      {isLowStock && (
                        <p className="mt-2 text-sm font-medium text-[#b12704]">
                          Only {cartItem.remaining_stock} left in stock
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                        <div className="flex h-9 items-center overflow-hidden rounded-full border border-[#d5d9d9] bg-[#f0f2f2] shadow-sm">
                          <button
                            className="flex h-9 w-9 items-center justify-center text-lg text-[#0f1111] transition hover:bg-[#e3e6e6]"
                            onClick={() =>
                              handleQuantityChange(
                                cartItem.id,
                                cartItem.quantity - 1,
                              )
                            }
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            className="h-9 w-11 border-x border-[#d5d9d9] bg-white text-center text-sm text-[#0f1111] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            value={cartItem.quantity}
                            min="1"
                            max={cartItem.remaining_stock || 999}
                            onChange={(e) =>
                              handleQuantityChange(
                                cartItem.id,
                                Number(e.target.value),
                              )
                            }
                            aria-label="Quantity"
                          />
                          <button
                            className="flex h-9 w-9 items-center justify-center text-lg text-[#0f1111] transition hover:bg-[#e3e6e6]"
                            onClick={() =>
                              handleQuantityChange(
                                cartItem.id,
                                cartItem.quantity + 1,
                              )
                            }
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="hidden h-5 border-l border-[#ddd] sm:block" />
                        <button
                          className="text-[#007185] transition hover:text-[#c7511f] hover:underline"
                          onClick={() => setRemoveTargetId(cartItem.id)}
                          aria-label={`Remove ${cartItem.product.name} from cart`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="text-lg font-bold text-[#0f1111]">
                        Rs. {formatAmount(cartItem.item_total)}
                      </p>
                    </div>
                  </article>
                );
              })}
              </div>

              <div className="px-4 py-4 text-right sm:px-6">
                <p className="text-lg text-[#0f1111]">
                  Subtotal ({cartItemCount}{" "}
                  {cartItemCount === 1 ? "item" : "items"}):{" "}
                  <span className="font-bold">Rs. {formatAmount(subtotal)}</span>
                </p>
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <div className="bg-white p-5 shadow-sm">
                <p className="mb-3 text-sm text-[#0f1111]">
                  Part of your order qualifies for{" "}
                  <span className="font-semibold text-[#007600]">
                    FREE Delivery
                  </span>
                  .
                </p>
                <div className="mb-4 text-lg text-[#0f1111]">
                  Subtotal ({cartItemCount}{" "}
                  {cartItemCount === 1 ? "item" : "items"}):{" "}
                  <span className="font-bold">Rs. {formatAmount(subtotal)}</span>
                </div>
                <button
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-sm bg-black px-4 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-55"
                  onClick={handleCheckout}
                  disabled={isCheckingAddress}
                >
                  {isCheckingAddress ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />
                        <path
                          d="m12 2a10 10 0 0 1 10 10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-75"
                        />
                      </svg>
                      Checking...
                    </span>
                  ) : (
                    "Proceed to Buy"
                  )}
                </button>
              </div>

              <div className="bg-white p-5 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-[#0f1111]">
                  Order Summary
                </h2>
                <div className="mb-5 border-b border-[#ddd] pb-5">
                  <h3 className="mb-3 text-sm font-semibold text-[#0f1111]">
                    Apply coupon
                  </h3>
                  {appliedCouponCode ? (
                    <div className="border border-green-200 bg-green-50 p-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-green-800">
                            {appliedCouponCode}
                          </p>
                          <p className="text-xs text-green-700">
                            Coupon applied
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveCoupon}
                          disabled={removeCouponLoading}
                          className="shrink-0 rounded-sm border border-green-300 bg-white px-3 py-1.5 text-xs font-semibold text-green-800 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {removeCouponLoading ? "Removing..." : "Remove"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(event) => {
                          setCouponCode(event.target.value.toUpperCase());
                          setCouponInputError("");
                        }}
                        placeholder="Enter coupon code"
                        className="min-w-0 flex-1 rounded-sm border border-[#888c8c] px-3 py-2 text-sm uppercase outline-none transition focus:border-[#007185] focus:ring-2 focus:ring-[#c8f3fa]"
                      />
                      <button
                        type="submit"
                        disabled={applyCouponLoading}
                        className="rounded-sm bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                      >
                        {applyCouponLoading ? "Applying..." : "Apply"}
                      </button>
                    </form>
                  )}
                  {(couponInputError || applyCouponError || removeCouponError) && (
                    <p className="mt-2 text-xs font-medium text-red-500">
                      {couponInputError || applyCouponError || removeCouponError}
                    </p>
                  )}
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4 text-[#565959]">
                    <span>
                      Subtotal ({cartItemCount}{" "}
                      {cartItemCount === 1 ? "item" : "items"})
                    </span>
                    <span className="font-medium text-[#0f1111]">
                      Rs. {formatAmount(subtotal)}
                    </span>
                  </div>
                  {(discountAmount > 0 || appliedCouponCode) && (
                    <div className="flex justify-between gap-4 text-green-700">
                      <span>
                        Coupon Discount
                        {appliedCouponCode ? ` (${appliedCouponCode})` : ""}
                      </span>
                      <span className="font-semibold">
                        {discountAmount > 0
                          ? `- Rs. ${formatAmount(discountAmount)}`
                          : "Applied"}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 text-[#565959]">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#007600]">Free</span>
                  </div>
                  <div className="flex justify-between gap-4 text-[#565959]">
                    <span>Tax</span>
                    <span>Included</span>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#ddd] pt-4">
                  <span className="text-base font-bold text-[#0f1111]">
                    Total
                  </span>
                  <span className="text-xl font-bold text-[#0f1111]">
                    Rs. {formatAmount(cartTotal)}
                  </span>
                </div>
                <Link
                  href="/"
                  className="mt-4 block text-center text-sm text-[#007185] transition hover:text-[#c7511f] hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
