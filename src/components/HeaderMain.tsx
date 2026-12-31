/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import Link from "next/link";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { BiUserCircle } from "react-icons/bi";
import { FiHeart, FiMenu, FiX } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi";
import Navbar from "./Navbar";
import { signOut, useSession } from "next-auth/react";
import { checkSessionRefreshToken } from "@/app/lib/authUtils";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { getCartWishlistCount } from "@/redux/actions/cartAction";
import { getHeaderCategories } from "@/redux/actions/categoryAction";
import { ChevronDown, Search } from "lucide-react";
import {
  checkPhoneVerification,
  sendOtp,
  verifyOtp,
} from "@/redux/actions/userActions";

interface HeaderCategory {
  id: number;
  name: string;
  slug?: string | null;
}

const getCategoryHref = (category: HeaderCategory) =>
  `/category/${category.slug || category.id}`;

const HeaderMain = ({ solid = false }: { solid?: boolean }) => {
  const { data, status } = useSession();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [isNavbarTransparent, setIsNavbarTransparent] = useState(true);
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { createCart, deleteCart, updateCart } = useSelector(
    (state: RootState) => state.cart,
  );
  const { createWishlist, deleteWishlist } = useSelector(
    (state: RootState) => state.wishlist,
  );
  const { cartCount, wishlistCount } = useSelector(
    (state: RootState) => state.count,
  );
  const { current_phone_number } = useSelector(
    (state: RootState) => state.user.phoneVerify.status,
  ) as { current_phone_number?: string };
  const { sendOTP } = useSelector((state: RootState) => state.user);
  const { verifyOTP } = useSelector((state: RootState) => state.user);
  const {
    categories: headerCategories,
    loading: headerCategoriesLoading,
    error: headerCategoriesError,
    loaded: headerCategoriesLoaded,
  } = useSelector((state: RootState) => state.category.headerCategories) as {
    categories: HeaderCategory[];
    loading: boolean;
    error: string | null;
    loaded: boolean;
  };
  const showHeaderCategories =
    !headerCategoriesLoading &&
    !headerCategoriesError &&
    headerCategories.length > 0;
  const categoryNavLinks = showHeaderCategories
    ? headerCategories.map((category) => ({
        label: category.name,
        href: getCategoryHref(category),
      }))
    : [];
  const headerNavLinks = [
    { label: "New Arrivals", href: "/products" },
    ...categoryNavLinks,
    { label: "Sale", href: "/products", accent: true },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();

    if (!query) {
      searchInputRef.current?.focus();
      return;
    }

    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/products?q=${encodeURIComponent(query)}`);
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneLoading(true);
    if (!phone.match(/^\d{10}$/)) {
      setPhoneLoading(false);
      return;
    }
    dispatch(sendOtp(data?.user?.accessToken, phone));
    setPhoneLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneLoading(true);
    setPhone("");
    setOtp("");
    dispatch(verifyOtp(data?.user?.accessToken, otp));
    setPhoneLoading(false);
  };

  const dismissPhoneModal = useCallback(() => {
    setShowPhoneModal(false);
    // Mark dismissed for this session so it won't reopen automatically
    try {
      sessionStorage.setItem("phoneDismissed", "1");
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (status === "loading") return;
    checkSessionRefreshToken(data);
    dispatch(getCartWishlistCount(data?.user?.accessToken));
    if (data?.user?.accessToken) {
      dispatch(checkPhoneVerification(data.user.accessToken));
    }
  }, [
    status,
    data,
    data?.user?.accessToken,
    dispatch,
    verifyOTP.status,
    createCart.cart,
    deleteCart.cart,
    updateCart.cart,
    createWishlist.wishlist,
    deleteWishlist.wishlist,
  ]);

  useEffect(() => {
    if (!headerCategoriesLoaded && !headerCategoriesLoading) {
      dispatch(getHeaderCategories());
    }
  }, [dispatch, headerCategoriesLoaded, headerCategoriesLoading]);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavbarTransparent(window.scrollY <= 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show modal once on load if phone not verified and not already dismissed this session
  useEffect(() => {
    if (current_phone_number === null) {
      try {
        if (!sessionStorage.getItem("phoneDismissed")) {
          setShowPhoneModal(true);
        }
      } catch {
        setShowPhoneModal(true);
      }
    } else {
      setShowPhoneModal(false);
    }
  }, [current_phone_number]);

  // ESC key closes modal and user menu
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showPhoneModal) dismissPhoneModal();
        if (userMenuOpen) setUserMenuOpen(false);
        if (mobileMenuOpen) setMobileMenuOpen(false);
        if (searchOpen) setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [
    showPhoneModal,
    userMenuOpen,
    mobileMenuOpen,
    searchOpen,
    dismissPhoneModal,
  ]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // Close user dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    };
    if (userMenuOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [userMenuOpen]);

  return (
    <div
      className={
        "w-full border-gray-200 px-6 py-1.5 flex justify-between items-center z-50" +
        (solid
          ? " sticky top-0 bg-white shadow-sm"
          : ` fixed top-0 ${
              isNavbarTransparent ? "bg-transparent mt-9" : "bg-white shadow-md"
            }`)
      }
    >
      {/* Logo */}
      <div className="font-semibold text-4xl text-center sm:pb-0 text-gray-900">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo1.png"
            alt="The Urban Casual"
            width={150}
            height={50}
            className="w-[120px]"
          />
        </Link>
      </div>

      {/* Desktop Nav */}
      <div className="w-full sm:w-[300px] md:w-[70%] relative hidden lg:block">
        <Navbar links={headerNavLinks} />
      </div>

      {/* Desktop Right Icons */}
      <div className="hidden md:flex gap-4 text-gray-900 text-[30px] items-center">
        <form
          onSubmit={submitSearch}
          className="relative flex items-center"
          role="search"
        >
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
            className={`h-10 border border-gray-200 bg-white px-3 pr-9 text-sm text-gray-900 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-black ${
              searchOpen
                ? "w-56 opacity-100"
                : "pointer-events-none w-0 border-transparent px-0 opacity-0"
            }`}
          />
          <button
            type={searchOpen ? "submit" : "button"}
            aria-label="Search products"
            onClick={() => {
              if (!searchOpen) {
                setSearchOpen(true);
              }
            }}
            className={searchOpen ? "absolute right-2" : ""}
          >
            <Search className="h-6 w-6" />
          </button>
        </form>
        {data?.user ? (
          <div className="relative" ref={userMenuRef}>
            <button
              className="flex items-center gap-2 text-base hover:outline-1 outline-gray-200 rounded-xl py-1 px-3 cursor-pointer"
              onClick={() => setUserMenuOpen((v) => !v)}
              aria-haspopup="true"
              aria-expanded={userMenuOpen}
              aria-label="User menu"
            >
              <BiUserCircle className="text-[30px]" />
              &nbsp;{data.user?.name?.split(" ")[0]}
              <ChevronDown
                className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
              />
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 mt-1 w-40 bg-white border-t-4 z-50 shadow-xl py-5 shadow-gray-900/20 rounded-xl">
                <ol>
                  <li>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 text-base hover:bg-gray-200 py-1 px-3 cursor-pointer"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/orders"
                      className="flex items-center gap-2 text-base hover:bg-gray-200 py-1 px-3 cursor-pointer"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Orders
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center gap-2 text-base hover:bg-gray-200 py-1 px-3 cursor-pointer"
                    >
                      Logout
                    </button>
                  </li>
                </ol>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full bg-black px-3 py-1 text-base text-white shadow-2xl"
          >
            <BiUserCircle className="text-[30px]" />
            &nbsp; Login
          </Link>
        )}

        <div className="relative">
          <Link
            href="/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <FiHeart />
            <div className="bg-black rounded-full absolute top-0 right-0 w-[18px] h-[18px] text-[12px] text-white grid place-items-center translate-x-1 -translate-y-1">
              {wishlistCount}
            </div>
          </Link>
        </div>
        <div className="relative">
          <Link href="/cart" aria-label={`Cart (${cartCount} items)`}>
            <HiOutlineShoppingBag />
            <div className="bg-black rounded-full absolute top-0 right-0 w-[18px] h-[18px] text-[12px] text-white grid place-items-center translate-x-1 -translate-y-1">
              {cartCount}
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile: cart + hamburger */}
      <div className="flex md:hidden items-center gap-4 text-[28px]">
        <div className="relative">
          <Link href="/cart" aria-label={`Cart (${cartCount} items)`}>
            <HiOutlineShoppingBag />
            <div className="bg-black rounded-full absolute top-0 right-0 w-[16px] h-[16px] text-[10px] text-white grid place-items-center translate-x-1 -translate-y-1">
              {cartCount}
            </div>
          </Link>
        </div>
        <button
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="text-gray-900"
        >
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-200 flex flex-col py-4 px-6 gap-3 z-50 md:hidden">
          <Link
            href="/"
            className="border-b border-gray-100 py-2 text-base font-black uppercase tracking-[0.12em]"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <form
            onSubmit={submitSearch}
            className="flex items-center gap-2 border-b border-gray-100 pb-3"
            role="search"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="min-h-11 flex-1 border border-gray-200 px-3 text-sm outline-none focus:border-black"
            />
            <button
              type="submit"
              className="flex h-11 w-11 items-center justify-center bg-black text-white"
              aria-label="Submit search"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
          {headerNavLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`border-b border-gray-100 py-2 text-base font-black uppercase tracking-[0.12em] ${
                link.label === "Sale" ? "text-red-600" : ""
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {data?.user ? (
            <>
              <Link
                href="/wishlist"
                className="text-base font-medium py-2 border-b border-gray-100 flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FiHeart /> Wishlist{" "}
                {wishlistCount > 0 && (
                  <span className="text-xs bg-black text-white rounded-full px-1.5">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                href="/dashboard"
                className="text-base font-medium py-2 border-b border-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Profile
              </Link>
              <Link
                href="/orders"
                className="text-base font-medium py-2 border-b border-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                Orders
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="text-base font-medium py-2 text-left text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-base font-medium py-2 text-black"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login / Sign Up
            </Link>
          )}
        </div>
      )}

      {/* Phone not verified — unobtrusive banner (not looping modal) */}
      {current_phone_number === null && !showPhoneModal && (
        <button
          className="fixed bottom-4 right-4 z-[9999] bg-amber-50 border border-amber-400 text-amber-800 px-4 py-2 rounded-lg shadow-md text-sm hover:bg-amber-100 transition"
          onClick={() => setShowPhoneModal(true)}
        >
          Verify phone number →
        </button>
      )}

      {/* Phone Verification Modal */}
      {showPhoneModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismissPhoneModal();
          }}
        >
          <div
            ref={modalRef}
            className="bg-white rounded-lg shadow-lg p-8 w-full max-w-sm relative"
            role="dialog"
            aria-modal="true"
            aria-labelledby="phone-modal-title"
          >
            <button
              className="absolute top-2 right-3 text-gray-400 hover:text-gray-700 text-2xl leading-none"
              onClick={dismissPhoneModal}
              aria-label="Close"
            >
              &times;
            </button>
            <h2
              id="phone-modal-title"
              className="text-xl font-bold mb-1 text-center"
            >
              Verify Your Phone
            </h2>
            <p className="text-sm text-gray-500 text-center mb-4">
              Add a phone number for order updates and account security.
            </p>
            <form onSubmit={sendOTP.status ? handleVerifyOtp : handleSendOtp}>
              <div className="mb-4">
                <label
                  className="block text-sm text-gray-600 mb-2"
                  htmlFor="phone-input"
                >
                  Phone Number
                </label>
                <input
                  id="phone-input"
                  type="tel"
                  placeholder="Enter 10-digit phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={sendOTP.status}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              {sendOTP.status && (
                <div className="mb-4">
                  <label
                    className="block text-sm text-gray-600 mb-2"
                    htmlFor="otp-input"
                  >
                    OTP
                  </label>
                  <input
                    id="otp-input"
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    autoFocus
                  />
                </div>
              )}
              {sendOTP.message && (
                <p className="text-green-600 text-sm mb-2">{sendOTP.message}</p>
              )}
              {sendOTP.error && (
                <p className="text-red-500 text-sm mb-2">{sendOTP.error}</p>
              )}
              {verifyOTP.status && (
                <p className="text-red-500 text-sm mb-2">{verifyOTP.message}</p>
              )}
              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-medium transition mt-2 disabled:opacity-50"
                disabled={phoneLoading}
              >
                {phoneLoading
                  ? "Processing..."
                  : sendOTP.status
                    ? "Verify OTP"
                    : "Send OTP"}
              </button>
              <button
                type="button"
                onClick={dismissPhoneModal}
                className="w-full mt-2 text-sm text-gray-400 hover:text-gray-600 py-2"
              >
                Maybe later
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderMain;
