
import { useEffect, useState, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

import library from "@/assets/campus-library.png.asset.json";
import lab from "@/assets/engineering-lab.png.asset.json";
import focus from "@/assets/focused-study.png.asset.json";

const slides = [
  {
    image: library.url,
    alt: "University students working together in a campus library",
    label: "A clearer path to understanding",
    heading: "Find your gaps.\nFollow your path.",
    description:
      "Bring your courses, knowledge and goals together. Discover what matters next—and learn with direction.",
  },
  {
    image: lab.url,
    alt: "Engineering students exploring an electronic circuit together",
    label: "Every discipline. One connected journey.",
    heading: "Strong foundations.\nBigger possibilities.",
    description:
      "From engineering to economics, connect the concepts behind your courses and build understanding that lasts.",
  },
  {
    image: focus.url,
    alt: "A university student studying independently with a laptop and notebook",
    label: "Your goals. Your pace. Your progress.",
    heading: "Less guesswork.\nMore progress.",
    description:
      "Turn assessment insights into purposeful practice and a learning roadmap that grows with you.",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  const touch = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => setReduced(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || hovered || reduced) return;

    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6500
    );

    return () => window.clearInterval(timer);
  }, [paused, hovered, reduced]);

  const slide = slides[index] ?? slides[0];

  if (!slide) return null;

  const advance = (n: number) =>
    setIndex((i) => (i + n + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="University learning stories"
      className="home-hero relative isolate overflow-hidden bg-hero-surface text-hero-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={(e) => {
        touch.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0]?.clientX;

        if (
          touch.current !== null &&
          end !== undefined &&
          Math.abs(end - touch.current) > 50
        ) {
          advance(end < touch.current ? 1 : -1);
        }

        touch.current = null;
      }}
    >
      {/* DESKTOP BACKGROUND SLIDESHOW */}
      {slides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt={s.alt}
          aria-hidden={i !== index}
          className={`absolute inset-0 hidden h-full w-full object-cover object-[65%_center] transition-opacity duration-700 sm:block ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          fetchPriority={i === 0 ? "high" : "auto"}
        />
      ))}

      {/* MOBILE IMAGE */}
      <div className="relative h-[280px] w-full overflow-hidden bg-hero-surface sm:hidden">
        <img
          src={slide.image}
          alt={slide.alt}
          className="h-full w-full object-cover object-[72%_center]"
          fetchPriority="high"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#09051d] via-transparent to-[#09051d]/10 pointer-events-none" />
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex h-auto w-full max-w-7xl flex-col justify-center bg-hero-surface px-5 py-8 sm:h-full sm:bg-transparent sm:px-8 sm:py-0 sm:pb-20">

        <div className="max-w-xl">

          <p className="mb-4 text-[11px] font-semibold uppercase tracking-wide sm:mb-5 sm:text-xs">
            PathPilot / Adaptive learning intelligence
          </p>

          <p className="mb-3 text-sm text-hero-muted sm:mb-4">
            {slide.label}
          </p>

          <h1 className="whitespace-pre-line text-3xl font-semibold leading-[1.15] sm:text-5xl sm:leading-[1.12] lg:text-6xl">
            {slide.heading}
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-hero-muted sm:mt-6 sm:text-lg">
            {slide.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">

            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-secondary"
            >
              <Link to="/app/settings">
                Start your journey
                <ArrowRight />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
            >
              <Link to="/how-it-works">
                Explore PathPilot
                <ArrowRight />
              </Link>
            </Button>

          </div>
        </div>
      </div>

      {/* SLIDESHOW CONTROLS */}
      <div className="relative z-10 sm:absolute sm:inset-x-0 sm:bottom-0">

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:gap-4 sm:px-8 sm:py-6">

          {/* SLIDE INDICATORS */}
          <div className="flex items-center gap-1 sm:gap-3">

            <span className="mr-1 whitespace-nowrap font-mono text-[11px] text-hero-muted sm:text-xs">
              0{index + 1} / 03
            </span>

            {slides.map((s, i) => (
              <Button
                key={s.image}
                size="icon"
                variant="ghost"
                aria-label={`Go to photo ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="h-8 w-8 text-hero-foreground hover:bg-hero-foreground/10"
              >
                <span
                  className={`h-0.5 w-5 bg-hero-foreground sm:w-6 ${
                    i === index ? "opacity-100" : "opacity-35"
                  }`}
                />
              </Button>
            ))}

          </div>

          {/* SLIDE NAVIGATION */}
          <div className="flex shrink-0 gap-0">

            <Button
              variant="ghost"
              size="icon"
              className="size-9 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              aria-label="Previous photo"
              onClick={() => advance(-1)}
            >
              <ArrowLeft />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-9 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              aria-label={
                paused || reduced ? "Play slideshow" : "Pause slideshow"
              }
              onClick={() => {
                setPaused(!(paused || reduced));
                setReduced(false);
              }}
            >
              {paused || reduced ? <Play /> : <Pause />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="size-9 text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground"
              aria-label="Next photo"
              onClick={() => advance(1)}
            >
              <ArrowRight />
            </Button>

          </div>
        </div>
      </div>
    </section>
  );
}

/* Mobile Hero Responsive */
@media (max-width: 640px) {
  .home-hero {
    height: auto;
    min-height: 0;
    max-height: none;
  }

  .home-hero::after {
    display: none;
  }
}

