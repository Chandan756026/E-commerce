import Link from "next/link";
import { ArrowRight } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Better Fit",
    text: "Engineered for real body shapes. Not a standard template.",
  },
  {
    number: "02",
    title: "Everyday Comfort",
    text: "Fabrics that move with you from morning to midnight.",
  },
  {
    number: "03",
    title: "Premium Fabrics",
    text: "Carefully sourced materials that look and feel expensive.",
  },
  {
    number: "04",
    title: "Urban Style",
    text: "Designed for the streets, the office, and everywhere in between.",
  },
];

const Featured: React.FC = () => (
  <>
    <section className="flex min-h-[720px] items-center justify-center bg-[#080808] px-4 py-24 text-center text-white sm:px-6 lg:min-h-[860px] lg:px-10">
      <div className="mx-auto max-w-4xl">
        <span className="mb-8 block text-[10px] font-black uppercase tracking-[0.48em] text-white/20">
          Our Philosophy
        </span>
        <h2 className="text-6xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl">
          Everyday
          <br />
          Clothes.
          <br />
          <span className="italic text-white/42">Urban</span>
          <br />
          Attitude.
        </h2>
        <p className="mx-auto mt-10 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
          We create everyday men's essentials that are easy to wear, easy to
          style and made for real life.
        </p>
        <Link
          href="/about-us"
          className="mt-10 inline-flex min-h-12 items-center gap-3 border border-white/25 px-7 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:border-white hover:bg-white hover:text-black"
        >
          Discover the brand <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>

    <section className="bg-white">
    <div className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 text-center text-[10px] font-black uppercase tracking-[0.45em] text-gray-300">
          Why We're Different
        </p>

        <div className="grid gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {reasons.map((reason, index) => (
            <div
              key={reason.number}
              className={`group px-0 md:px-8 lg:min-h-[170px] ${
                index > 0 ? "lg:border-l lg:border-gray-200" : ""
              }`}
            >
              <p className="text-4xl font-black leading-none text-gray-200">
                {reason.number}
              </p>
              <h3 className="mt-7 text-lg font-black uppercase leading-none text-black">
                {reason.title}
              </h3>
              <p className="mt-5 max-w-[15rem] text-sm leading-6 text-gray-400">
                {reason.text}
              </p>
              <ArrowRight className="mt-5 h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-black" />
            </div>
          ))}
        </div>
      </div>
    </div>

    <Link
      href="/products"
      className="group relative block min-h-[520px] overflow-hidden bg-black focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
    >
      <img
        src="/top-banner3.webp"
        alt="The Festive Drop"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70 transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <span className="mb-5 block text-[10px] font-black uppercase tracking-[0.45em] text-white/35">
              Limited Time
            </span>
            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl">
              The Festive Drop
            </h2>
            <p className="mt-6 text-2xl font-black uppercase leading-none text-white/85">
              Up to 30% off
            </p>
            <p className="mt-6 max-w-md text-base leading-7 text-white/65">
              Refresh your everyday wardrobe this festive season.
            </p>
            <span className="mt-9 inline-flex min-h-12 items-center gap-4 bg-white px-8 text-[11px] font-black uppercase tracking-[0.22em] text-black transition group-hover:bg-[#f2b705]">
              Shop the offer <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
    </section>
  </>
);

export default Featured;
