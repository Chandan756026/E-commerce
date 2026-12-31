"use client";

import Link from "next/link";
const navLinkClass =
  "relative text-[11px] font-black uppercase tracking-[0.18em] text-black transition hover:text-[#c79500]";

interface NavLink {
  label: string;
  href: string;
  accent?: boolean;
}

const Navbar = ({ links }: { links: NavLink[] }) => {
  return (
    <div className="hidden items-center justify-center bg-transparent lg:flex">
      <div className="container">
        <div className="mx-auto flex w-fit gap-10 py-4">
          {links.map((link) => (
            <Link
              key={link.label}
              className={`${navLinkClass} ${link.accent ? "text-red-600" : ""}`}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
