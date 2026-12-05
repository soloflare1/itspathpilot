
import { useEffect, useState, useRef } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowLeft,
  Pause,
  Play,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import library from "@/assets/campus-library.png.asset.json";
import lab from "@/assets/engineering-lab.png.asset.json";
import focus from "@/assets/focused-study.png.asset.json";

/* =========================================
   SLIDES DATA
========================================= */

const slides = [
  {
    image: library.url,
    alt: "University students working together in a campus library",
    label: "A clearer path to understanding",
    heading: "Find your gaps.\nFollow your path.",
    description:
      "Bring your courses, knowledge and goals together. Discover what matters next—and learn with direction.",
    mobilePosition: "72% center",
  },
  {
    image: lab.url,
    alt: "Engineering students exploring an electronic circuit together",
    label: "Every discipline. One connected journey.",
    heading: "Strong foundations.\nBigger possibilities.",
    description:
      "From engineering to economics, connect the concepts behind your courses and build understanding that lasts.",
    mobilePosition: "72% center",
  },
  {
    image: focus.url,
    alt: "A university student studying independently with a laptop and notebook",
    label: "Your goals. Your pace. Your progress.",
    heading: "Less guesswork.\nMore progress.",
    description:
      "Turn assessment insights into purposeful practice and a learning roadmap that grows with you.",
    mobilePosition: "65% center",
  },
];

/* =========================================
   HERO SLIDESHOW COMPONENT
========================================= */

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);

  const touch = useRef<number | null>(null);

  /* =========================================
     REDUCED MOTION DETECTION
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const sync = () => {
      setReduced(media.matches);
    };

    sync();

    media.addEventListener("change", sync);

    return () => {
      media.removeEventListener("change", sync);
    };
  }, []);

  /* =========================================
     AUTOMATIC SLIDESHOW
  ========================================= */

  useEffect(() => {
    if (paused || hovered || reduced) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 6500);

    return () => {
      window.clearInterval(timer);
    };
  }, [paused, hovered, reduced]);

  /* =========================================
     CURRENT SLIDE
  ========================================= */

  const slide = slides[index] ?? slides[0];

  if (!slide) return null;

  /* =========================================
     SLIDE NAVIGATION
  ========================================= */

  const advance = (direction: number) => {
    setIndex(
      (current) =>
        (current + direction + slides.length) % slides.length
    );
  };

  /* =========================================
     COMPONENT
  ========================================= */

  return (
    <section
      aria-roledescription="carousel"
      aria-label="University learning stories"
      className="home-hero relative isolate overflow-hidden bg-hero-surface text-hero-foreground"

      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}

      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}

      /* Mobile swipe support */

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
          advance(
            end < touch.current ? 1 : -1
          );
        }

        touch.current = null;
      }}
    >

      {/* =====================================
          DESKTOP SLIDESHOW IMAGES
      ===================================== */}

      {slides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt={s.alt}
          aria-hidden={i !== index}

          className={`
            absolute inset-0 hidden
            h-full w-full
            object-cover object-[65%_center]
            transition-opacity duration-700
            md:block
            ${i === index ? "opacity-100" : "opacity-0"}
          `}

          fetchPriority={i === 0 ? "high" : "auto"}
        />
      ))}

      {/* =====================================
          MOBILE IMAGE
      ===================================== */}

      <div className="hero-mobile-image relative h-[250px] w-full overflow-hidden bg-[#09051d] md:hidden">

        <img
          key={slide.image}
          src={slide.image}
          alt={slide.alt}

          style={{
            objectPosition: slide.mobilePosition,
          }}

          className="
            hero-mobile-photo
            h-full w-full
            scale-[1.06]
            object-cover
            brightness-110
            saturate-[1.08]
            transition-transform duration-700
          "

          fetchPriority="high"
        />

        {/* Image gradient */}

        <div
          className="
            hero-mobile-gradient
            pointer-events-none
            absolute inset-0
            bg-gradient-to-t
            from-[#09051d]
            via-[#09051d]/15
            to-[#09051d]/10
          "
        />

        {/* Image label */}

        <div className="hero-mobile-label absolute bottom-5 left-5 z-10">

          <span
            className="
              rounded-full
              border border-white/20
              bg-[#09051d]/50
              px-3 py-1.5
              text-[10px]
              font-semibold
              tracking-wider
              text-white
              backdrop-blur-md
            "
          >
            PATHPILOT · LEARN WITH DIRECTION
          </span>

        </div>

      </div>

      {/* =====================================
          HERO CONTENT
      ===================================== */}

      <div
        className="
          hero-content
          relative z-10
          mx-auto flex h-auto
          w-full max-w-7xl
          flex-col justify-center
          bg-hero-surface
          px-5 pb-8 pt-2
          md:h-full
          md:bg-transparent
          md:px-8
          md:py-0
          md:pb-20
        "
      >

        <div className="max-w-xl">

          {/* Brand label */}

          <p
            className="
              mb-4
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.12em]
              md:mb-5
              md:text-xs
              md:tracking-normal
            "
          >
            PathPilot / Adaptive learning intelligence
          </p>

          {/* Slide subtitle */}

          <p className="mb-3 text-sm text-hero-muted md:mb-4">
            {slide.label}
          </p>

          {/* Main heading */}

          <h1
            className="
              whitespace-pre-line
              text-[32px]
              font-semibold
              leading-[1.13]
              tracking-tight
              md:text-5xl
              md:leading-[1.12]
              md:tracking-normal
              lg:text-6xl
            "
          >
            {slide.heading}
          </h1>

          {/* Description */}

          <p
            className="
              mt-5
              max-w-md
              text-[14px]
              leading-7
              text-hero-muted
              md:mt-6
              md:text-lg
            "
          >
            {slide.description}
          </p>

          {/* =================================
              ACTION BUTTONS
          ================================= */}

          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">

            {/* Primary button */}

            <Button
              asChild
              size="lg"
              className="
                bg-background
                text-foreground
                shadow-lg
                shadow-purple-950/20
                hover:bg-secondary
              "
            >
              <Link to="/app/settings">
                Start your journey
                <ArrowRight />
              </Link>
            </Button>

            {/* Secondary button */}

            <Button
              asChild
              size="lg"
              variant="ghost"
              className="
                text-hero-foreground
                hover:bg-hero-foreground/10
                hover:text-hero-foreground
              "
            >
              <Link to="/how-it-works">
                Explore PathPilot
                <ArrowRight />
              </Link>
            </Button>

          </div>

        </div>

      </div>

      {/* =====================================
          SLIDESHOW CONTROLS
      ===================================== */}

      <div
        className="
          hero-controls
          relative z-10
          md:absolute
          md:inset-x-0
          md:bottom-0
        "
      >

        <div
          className="
            mx-auto
            flex max-w-7xl
            items-center
            justify-between
            gap-3
            px-5
            pb-5
            pt-1
            md:gap-4
            md:px-8
            md:py-6
          "
        >

          {/* =================================
              SLIDE INDICATORS
          ================================= */}

          <div className="flex items-center gap-1 md:gap-3">

            <span
              className="
                mr-1
                whitespace-nowrap
                font-mono
                text-[11px]
                text-hero-muted
                md:text-xs
              "
            >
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

                className="
                  h-8 w-8
                  text-hero-foreground
                  hover:bg-hero-foreground/10
                "
              >
                <span
                  className={`
                    h-0.5 w-5
                    bg-hero-foreground
                    md:w-6
                    ${i === index ? "opacity-100" : "opacity-35"}
                  `}
                />
              </Button>
            ))}

          </div>

          {/* =================================
              PREVIOUS / PAUSE / NEXT
          ================================= */}

          <div className="flex shrink-0 gap-0">

            {/* Previous */}

            <Button
              variant="ghost"
              size="icon"
              className="
                size-9
                text-hero-foreground
                hover:bg-hero-foreground/10
                hover:text-hero-foreground
              "
              aria-label="Previous photo"
              onClick={() => advance(-1)}
            >
              <ArrowLeft />
            </Button>

            {/* Pause / Play */}

            <Button
              variant="ghost"
              size="icon"
              className="
                size-9
                text-hero-foreground
                hover:bg-hero-foreground/10
                hover:text-hero-foreground
              "

              aria-label={
                paused || reduced
                  ? "Play slideshow"
                  : "Pause slideshow"
              }

              onClick={() => {
                setPaused(!(paused || reduced));
                setReduced(false);
              }}
            >
              {paused || reduced ? <Play /> : <Pause />}
            </Button>

            {/* Next */}

            <Button
              variant="ghost"
              size="icon"
              className="
                size-9
                text-hero-foreground
                hover:bg-hero-foreground/10
                hover:text-hero-foreground
              "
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
