"use client";
import { BsFacebook, BsInstagram, BsTwitter, BsYoutube } from "react-icons/bs";

const promo = "End of Season Sale – Enjoy Up to 30% OFF on Casual Wear!";

const socials = [
  { icon: BsFacebook, href: "https://web.facebook.com/theurbancasual/", label: "Facebook" },
  { icon: BsInstagram, href: "https://www.instagram.com/theurbancasual_", label: "Instagram" },
  { icon: BsTwitter, href: "https://x.com/theurbancasual", label: "Twitter" },
  { icon: BsYoutube, href: "https://www.youtube.com/@theurbancasual", label: "YouTube" },
];

const HeaderTop = () => {
  return (
    <div className="w-full bg-black px-6 py-2 text-white">
      <div className="flex items-center justify-between">
        <div className="hidden gap-0.5 lg:flex">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-md p-1.5 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>

        <p
          className="flex-1 text-center text-[10px] font-black uppercase leading-4 tracking-[0.14em] text-gray-200 sm:text-[11px] sm:tracking-[0.28em]"
        >
          {promo}
        </p>

        <div className="hidden gap-3 lg:flex">
          <select
            className="bg-transparent text-[11px] text-gray-400 outline-none"
            name="currency"
            defaultValue="INR"
          >
            <option value="INR">INR</option>
          </select>
          <select
            className="bg-transparent text-[11px] text-gray-400 outline-none"
            name="language"
            defaultValue="English"
          >
            <option value="English">English</option>
            <option value="Bengali">Bengali</option>
            <option value="Hindi">Hindi</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
