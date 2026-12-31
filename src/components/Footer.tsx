"use client";

import Link from "next/link";
import { BsFacebook, BsInstagram, BsTwitter, BsYoutube } from "react-icons/bs";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/redux/store";
import { getHeaderCategories } from "@/redux/actions/categoryAction";
import {
  getCategoryDisplayName,
  getCategoryHref,
} from "@/utils/categoryHelpers";
import type { NavigationCategory } from "@/utils/categoryHelpers";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/theurbancasual_",
    icon: BsInstagram,
  },
  {
    label: "Facebook",
    href: "https://web.facebook.com/theurbancasual/",
    icon: BsFacebook,
  },
  {
    label: "Twitter",
    href: "https://x.com/theurbancasual",
    icon: BsTwitter,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@theurbancasual",
    icon: BsYoutube,
  },
];

const helpLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Size Guide", href: "/products" },
  { label: "FAQs", href: "/faq" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Story", href: "/about-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-of-use" },
];

export default function Footer() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    categories: headerCategories,
    loading: headerCategoriesLoading,
    loaded: headerCategoriesLoaded,
  } = useSelector((state: RootState) => state.category.headerCategories) as {
    categories: NavigationCategory[];
    loading: boolean;
    loaded: boolean;
  };

  useEffect(() => {
    if (!headerCategoriesLoaded && !headerCategoriesLoading) {
      dispatch(getHeaderCategories());
    }
  }, [dispatch, headerCategoriesLoaded, headerCategoriesLoading]);

  const shopLinks = [
    { label: "New Arrivals", href: "/products" },
    ...headerCategories.map((category) => ({
      label: getCategoryDisplayName(category),
      href: getCategoryHref(category),
    })),
    { label: "Sale", href: "/products" },
  ];

  return (
    <footer className="bg-[#10151b] px-4 py-12 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-black uppercase leading-none tracking-tight">
              Urban Casual
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
              Modern men&apos;s essentials. Easy to wear, easy to style, made
              for real life.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-lg text-white/65 transition hover:border-white hover:bg-white hover:text-[#10151b]"
                >
                  <Icon aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-white">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-white">
              Help
            </h3>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-white">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs font-black uppercase tracking-[0.18em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Urban Casual. All rights reserved.</p>
          <p>Visa MC UPI Paytm COD</p>
        </div>
      </div>
    </footer>
  );
}
