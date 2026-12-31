"use client";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useSwipeable } from "react-swipeable";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/redux/store";
import { getHeaderCategories } from "@/redux/actions/categoryAction";
import {
  getCategoryDisplayName,
  getCategoryHref,
} from "@/utils/categoryHelpers";
import type { NavigationCategory } from "@/utils/categoryHelpers";

const slides = [
  {
    src: "/top-banner2.jpg",
    label: "Urban Denim",
    title: "The perfect\nfit.",
    subtitle: "Relaxed, straight and regular fits for real life.",
    categoryIndex: 0,
  },
  {
    src: "/top-banner1.webp",
    label: "Wardrobe Staples",
    title: "Essential\ntees.",
    subtitle: "Simple, comfortable, and always in rotation.",
    categoryIndex: 1,
  },
  {
    src: "/top-banner3.webp",
    label: "Limited Drop",
    title: "Festive\nrefresh.",
    subtitle: "Launch offer styles for the season.",
    cta: { label: "Shop the Offer", href: "/products" },
  },
  {
    src: "/top-banner4.webp",
    label: "Denim Collection",
    title: "Every wash,\nevery fit.",
    subtitle: "Classic indigo, faded blue and washed black.",
    categoryIndex: 0,
  },
];

const INTERVAL = 6000;

const Hero = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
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

  const goTo = useCallback((idx: number) => {
    setCurrent(((idx % slides.length) + slides.length) % slides.length);
    setProgress(0);
  }, []);

  const prev = useCallback(() => goTo(current - 1), [current, goTo]);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  useEffect(() => {
    if (paused) return;
    setProgress(0);
    const startTime = Date.now();
    const tick = setInterval(() => {
      const pct = Math.min(((Date.now() - startTime) / INTERVAL) * 100, 100);
      setProgress(pct);
    }, 50);
    const advance = setTimeout(next, INTERVAL);
    return () => {
      clearInterval(tick);
      clearTimeout(advance);
    };
  }, [current, paused, next]);

  const handlers = useSwipeable({
    onSwipedLeft: next,
    onSwipedRight: prev,
    swipeDuration: 250,
    preventScrollOnSwipe: true,
    trackMouse: false,
  });

  const getSlideCta = (
    slide: (typeof slides)[number],
  ): { label: string; href: string } => {
    if ("categoryIndex" in slide && typeof slide.categoryIndex === "number") {
      const category = headerCategories[slide.categoryIndex];

      if (category) {
        return {
          label: `Shop ${getCategoryDisplayName(category)}`,
          href: getCategoryHref(category),
        };
      }
    }

    if ("cta" in slide && slide.cta) return slide.cta;

    return { label: "Shop Products", href: "/products" };
  };

  return (
    <section
      className="relative h-[clamp(560px,calc(100svh-120px),857px)] w-full overflow-hidden bg-[#111111]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      {...handlers}
    >
      {slides.map((slide, i) => {
        const cta = getSlideCta(slide);

        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={i !== current}
          >
            <img
              src={slide.src}
              alt={slide.title.replace("\n", " ")}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/5" />

            <div className="absolute inset-0 flex items-center pt-20">
              <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                <div
                  className={`max-w-3xl transition-all duration-700 delay-200 ${
                    i === current
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  <span className="mb-6 inline-block text-[11px] font-bold uppercase tracking-[0.45em] text-white/55">
                    {slide.label}
                  </span>
                  <h1 className="max-w-4xl whitespace-pre-line text-5xl font-black uppercase leading-[0.92] text-white sm:text-7xl lg:text-[7.5rem]">
                    {slide.title.toUpperCase()}
                  </h1>
                  <p className="mt-7 max-w-xl text-base font-medium text-white/75 sm:text-lg">
                    {slide.subtitle}
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <Link
                      href={cta.href}
                      className="inline-flex min-h-12 items-center border border-white bg-white px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-black transition hover:bg-[#f2b705] hover:border-[#f2b705] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                    >
                      {cta.label}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                    <Link
                      href="/products"
                      className="inline-flex min-h-12 items-center border border-white/45 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
                    >
                      Explore New Arrivals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-8 right-6 text-xs font-bold tabular-nums tracking-[0.2em] text-white/50">
        {String(current + 1).padStart(2, "0")} /{" "}
        {String(slides.length).padStart(2, "0")}
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-white ${
                i === current
                  ? "h-1.5 w-8 bg-white"
                  : "h-1.5 w-3 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/15">
        <div
          className="h-full bg-[#f2b705]"
          style={{ width: `${progress}%`, transition: "width 50ms linear" }}
        />
      </div>
    </section>
  );
};

export default Hero;
