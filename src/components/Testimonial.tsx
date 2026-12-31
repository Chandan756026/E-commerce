/* eslint-disable react/no-unescaped-entities */
"use client";

import Link from "next/link";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { ArrowRight, Quote } from "lucide-react";
import { useMemo, useState } from "react";

const testimonials = [
  {
    name: "Rahul S.",
    rating: 5,
    label: "Verified Customer",
    product: "Urban Blue Jeans",
    review:
      "Great fit, comfortable fabric and the jeans look even better in person. Will definitely order again.",
  },
  {
    name: "Arjun M.",
    rating: 5,
    label: "Verified Customer",
    product: "Oversized Black Tee",
    review:
      "The oversized tee is perfect for everyday wear. Fabric quality is excellent for the price.",
  },
  {
    name: "Dev K.",
    rating: 5,
    label: "Verified Customer",
    product: "Relaxed Cargo Pants",
    review:
      "Ordered the cargo pants. They fit perfectly and the build quality is solid. Highly recommend.",
  },
  {
    name: "Rohan P.",
    rating: 5,
    label: "Verified Customer",
    product: "Everyday White Shirt",
    review:
      "The shirt feels crisp without being stiff. Easy to dress up or wear casually through the day.",
  },
  {
    name: "Amit D.",
    rating: 4,
    label: "Verified Customer",
    product: "Slim Black Denim",
    review:
      "Clean look, good stretch and the fit stays sharp after a full day. The delivery was quick too.",
  },
  {
    name: "Sayan B.",
    rating: 5,
    label: "Verified Customer",
    product: "Olive Graphic Tee",
    review:
      "Loved the relaxed fit and color. It pairs well with jeans and cargos, exactly what I wanted.",
  },
];

const styleImages = [
  "/cover1.jpg",
  "/cover2.jpg",
  "/cover3.jpg",
  "/banner1.jpg",
  "/shirt-style.webp",
  "/top-banner2.jpg",
];

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5 text-[#f2b705]">
    {Array.from({ length: 5 }).map((_, i) =>
      i < rating ? (
        <AiFillStar key={i} className="h-4 w-4" />
      ) : (
        <AiOutlineStar key={i} className="h-4 w-4" />
      ),
    )}
  </div>
);

const TestimonialCard = ({ t }: { t: (typeof testimonials)[number] }) => (
  <article className="flex min-h-[280px] flex-col justify-between border border-gray-200 bg-white p-6">
    <div>
      <div className="mb-5 flex items-start justify-between">
        <Stars rating={t.rating} />
        <Quote className="h-6 w-6 text-gray-200" />
      </div>
      <p className="text-lg font-medium leading-8 text-gray-800">
        &quot;{t.review}&quot;
      </p>
    </div>
    <div className="mt-8">
      <p className="text-sm font-black uppercase tracking-[0.18em] text-black">
        {t.name}
      </p>
      <p className="mt-1 text-xs font-medium text-gray-400">
        {t.label} · {t.product}
      </p>
    </div>
  </article>
);

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleTestimonials = useMemo(
    () =>
      Array.from({ length: 3 }, (_, index) => {
        const testimonialIndex = (activeIndex + index) % testimonials.length;
        return testimonials[testimonialIndex];
      }),
    [activeIndex],
  );
  const goToPrevious = () =>
    setActiveIndex(
      (current) => (current - 1 + testimonials.length) % testimonials.length,
    );
  const goToNext = () =>
    setActiveIndex((current) => (current + 1) % testimonials.length);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mb-3 block text-[11px] font-black uppercase tracking-[0.35em] text-gray-300">
              Verified Reviews
            </span>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl">
              What they&apos;re saying
            </h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={goToPrevious}
              className="flex h-11 w-11 items-center justify-center border border-gray-300 text-xl font-black text-black transition hover:border-black hover:bg-black hover:text-white"
              aria-label="Previous reviews"
              type="button"
            >
              ←
            </button>
            <button
              onClick={goToNext}
              className="flex h-11 w-11 items-center justify-center border border-black bg-black text-xl font-black text-white transition hover:bg-[#f2b705] hover:text-black"
              aria-label="Next reviews"
              type="button"
            >
              →
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {visibleTestimonials.map((t) => (
            <TestimonialCard key={`${activeIndex}-${t.name}`} t={t} />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 sm:hidden">
          <button
            onClick={goToPrevious}
            className="flex h-11 w-11 items-center justify-center border border-gray-300 text-xl font-black text-black"
            aria-label="Previous reviews"
            type="button"
          >
            ←
          </button>
          <button
            onClick={goToNext}
            className="flex h-11 w-11 items-center justify-center border border-black bg-black text-xl font-black text-white"
            aria-label="Next reviews"
            type="button"
          >
            →
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show review ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex
                  ? "w-8 bg-black"
                  : "w-3 bg-gray-300 hover:bg-gray-500"
              }`}
              type="button"
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 text-center sm:px-6 lg:px-10 lg:pb-20 lg:pt-16">
        <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl">
          Wear it your way
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-400">
          See how the Urban Casual community styles their everyday fits.
        </p>

        <div className="mx-auto mt-9 grid max-w-6xl grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {styleImages.map((src, i) => (
            <div
              key={src}
              className="group relative aspect-square overflow-hidden bg-gray-200"
            >
              <img
                src={src}
                alt={`Urban Casual community style ${i + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/30">
                <ArrowRight className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>

        <Link
          href="https://www.instagram.com/theurbancasual_"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex w-fit items-center gap-2 border-b border-black pb-1 text-[11px] font-black uppercase tracking-[0.2em] text-black transition hover:text-[#c79500]"
        >
          Follow @urbancasual <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mx-auto max-w-6xl border-t border-gray-200" />

      <div className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-5 block text-[10px] font-black uppercase tracking-[0.48em] text-gray-300">
              Size Recommendation
            </span>
            <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl">
              Find your fit
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-gray-400">
              Not sure what size to choose? We'll help you find the right one in
              under a minute.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex min-h-12 items-center gap-3 bg-black px-7 text-[11px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-[#f2b705] hover:text-black"
            >
              Find my size <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:justify-self-end">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <span
                key={size}
                className="flex h-14 min-w-[150px] items-center justify-center border border-gray-200 px-10 text-sm font-black uppercase tracking-[0.12em] text-black sm:h-16 sm:min-w-[170px]"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
