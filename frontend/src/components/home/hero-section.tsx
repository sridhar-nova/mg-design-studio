
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from "lucide-react";

import { homeContent } from "@/data/home";

export default function HeroSection() {
  const { hero } = homeContent;

  const slides = hero.carousel.slides;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const currentSlide = slides[activeSlide];

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  // Automatic carousel
  useEffect(() => {
    if (
      !hero.carousel.autoplay ||
      isPaused ||
      reduceMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, hero.carousel.interval);

    return () => window.clearInterval(timer);
  }, [
    activeSlide,
    isPaused,
    reduceMotion,
    hero.carousel.autoplay,
    hero.carousel.interval,
    slides.length,
  ]);

  const slideVariants = {
    initial: {
      opacity: 0,
      y: 24,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: {
      opacity: 0,
      y: -16,
      transition: {
        duration: reduceMotion ? 0 : 0.25,
      },
    },
  };

  return (
    <section
      aria-label="MB Design Studio introduction"
      className="relative overflow-hidden bg-[#F7F4EF]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Decorative Background */}

      <div className="pointer-events-none absolute -left-40 top-24 size-[420px] rounded-full border border-[#B5A28E]/15" />

      <div className="pointer-events-none absolute -left-28 top-36 size-[320px] rounded-full border border-[#B5A28E]/20" />

      {/* Main Hero */}

      <div className="container-main relative">

        <div className="grid min-h-[680px] items-center gap-10 py-12 lg:min-h-[740px] lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:py-14 xl:gap-16">

          {/* LEFT CONTENT */}

          <div className="relative z-10 order-2 flex flex-col items-start lg:order-1">

            {/* Eyebrow */}

            <AnimatePresence mode="wait">
              <motion.div
                key={`eyebrow-${activeSlide}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mb-7 flex items-center gap-3"
              >
                <span className="h-px w-9 bg-[#C5A46D]" />

                <span className="text-[9px] font-semibold tracking-[0.24em] text-[#70513F] sm:text-[10px]">
                  {currentSlide.eyebrow}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Main Heading */}

            <div className="min-h-[190px] sm:min-h-[240px] lg:min-h-[300px]">

              <AnimatePresence mode="wait">

                <motion.h1
                  key={`heading-${activeSlide}`}
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="font-serif text-[clamp(3.3rem,6.5vw,6.6rem)] font-normal leading-[0.96] tracking-[-0.065em] text-[#282522]"
                >
                  {currentSlide.title}
                  <br />

                  {currentSlide.titleSecond}
                  <br />

                  <span className="relative inline-block italic text-[#70513F]">
                    {currentSlide.highlight}

                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.45,
                        ease: "easeOut",
                      }}
                      className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-[#C5A46D]"
                    />
                  </span>
                </motion.h1>

              </AnimatePresence>

            </div>

            {/* Description */}

            <AnimatePresence mode="wait">
              <motion.p
                key={`description-${activeSlide}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="mt-5 max-w-[430px] text-sm leading-[1.9] text-[#70513F]/85 sm:text-[15px]"
              >
                {currentSlide.description}
              </motion.p>
            </AnimatePresence>

            {/* CTA Buttons */}

            <div className="mt-9 flex flex-wrap items-center gap-3">

              <Link
                href={hero.buttons.primary.href}
                className="group inline-flex min-h-[54px] items-center justify-center gap-5 bg-[#70513F] px-6 text-[10px] font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#282522]"
              >
                {hero.buttons.primary.label}

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={hero.buttons.secondary.href}
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 border border-[#B5A28E]/60 px-6 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#70513F] transition-all duration-300 hover:border-[#70513F] hover:bg-[#E8DED0]"
              >
                {hero.buttons.secondary.label}

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>

            {/* Bottom Information */}

            <div className="mt-12 flex w-full max-w-[460px] items-center justify-between border-t border-[#B5A28E]/35 pt-6">

              <div className="flex items-center gap-3">

                <div className="flex size-10 items-center justify-center rounded-full border border-[#B5A28E]/50 text-[#70513F]">
                  <Plus size={16} strokeWidth={1.3} />
                </div>

                <div>
                  <p className="text-[9px] font-semibold tracking-[0.16em] text-[#70513F]">
                    MB DESIGN STUDIO
                  </p>

                  <p className="mt-1 text-[10px] text-[#70513F]/65">
                    {hero.details.location}
                  </p>
                </div>

              </div>

              <div className="text-right">

                <p className="text-[9px] tracking-[0.17em] text-[#B5A28E]">
                  {String(activeSlide + 1).padStart(2, "0")}{" "}
                  {hero.details.slideCounterSeparator}{" "}
                  {String(slides.length).padStart(2, "0")}
                </p>

                <p className="mt-1 text-[9px] tracking-[0.12em] text-[#70513F]">
                  {currentSlide.category}
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT IMAGE AREA */}

          <div className="relative order-1 mx-auto w-full max-w-[620px] lg:order-2 lg:mx-0 lg:ml-auto">

            {/* Background Decorative Circle */}

            <div className="absolute -right-8 top-12 hidden size-40 rounded-full border border-[#C5A46D]/35 lg:block" />

            <div className="relative">

              {/* Main Image */}

              <div className="relative h-[420px] overflow-hidden rounded-t-[48%] rounded-b-[8px] bg-[#E8DED0] sm:h-[550px] lg:h-[650px]">

                <AnimatePresence mode="wait">

                  <motion.div
                    key={currentSlide.id}
                    initial={{
                      opacity: 0,
                      scale: reduceMotion ? 1 : 1.08,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      scale: reduceMotion ? 1 : 0.98,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >

                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.imageAlt}
                      fill
                      priority={activeSlide === 0}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover"
                    />

                    {/* Image Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#282522]/35 via-transparent to-[#282522]/5" />

                  </motion.div>

                </AnimatePresence>

                {/* Image Top Label */}

                <div className="absolute left-5 top-7 z-10 flex items-center gap-2 border border-white/40 bg-[#F7F4EF]/85 px-4 py-2.5 backdrop-blur-md sm:left-8 sm:top-9">

                  <span className="size-1.5 rounded-full bg-[#C5A46D]" />

                  <span className="text-[8px] font-semibold tracking-[0.19em] text-[#70513F]">
                    {hero.details.imageTag}
                  </span>

                </div>

                {/* Image Bottom Caption */}

                <AnimatePresence mode="wait">

                  <motion.div
                    key={`caption-${activeSlide}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="absolute bottom-7 left-6 right-6 z-10 sm:bottom-9 sm:left-9 sm:right-9"
                  >

                    <p className="text-[9px] tracking-[0.22em] text-white/75">
                      {hero.details.imageCaption}
                    </p>

                    <h2 className="mt-2 font-serif text-2xl italic text-white sm:text-3xl">
                      {currentSlide.imageLabel}
                    </h2>

                  </motion.div>

                </AnimatePresence>

              </div>

              {/* Floating Side Detail */}

              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : { y: [0, -9, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-5 top-[35%] z-20 hidden size-[92px] items-center justify-center rounded-full border border-[#C5A46D]/60 bg-[#F7F4EF] shadow-xl lg:flex"
              >

                <div className="text-center">

                  <Plus
                    size={17}
                    className="mx-auto text-[#C5A46D]"
                    strokeWidth={1}
                  />

                  <p className="mt-1 text-[8px] font-semibold tracking-[0.12em] text-[#70513F]">
                    MADE
                  </p>

                  <p className="text-[8px] tracking-[0.12em] text-[#70513F]">
                    WITH CARE
                  </p>

                </div>

              </motion.div>

              {/* Carousel Controls */}

              <div className="absolute -bottom-7 right-5 z-20 flex items-center gap-2 sm:right-9">

                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label={hero.carousel.labels.previous}
                  className="flex size-12 items-center justify-center border border-[#B5A28E]/50 bg-[#F7F4EF] text-[#70513F] transition-all duration-300 hover:bg-[#70513F] hover:text-white"
                >
                  <ArrowLeft size={18} strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={hero.carousel.labels.next}
                  className="flex size-12 items-center justify-center bg-[#70513F] text-white transition-all duration-300 hover:bg-[#282522]"
                >
                  <ArrowRight size={18} strokeWidth={1.5} />
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM HERO BAR */}

        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#B5A28E]/35 py-7">

          {/* Slide Indicators */}

          <div className="flex items-center gap-3">

            {slides.map((slide, index) => (

              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`${hero.carousel.labels.goToSlide} ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className="group flex items-center gap-2"
              >

                <span
                  className={`h-[2px] transition-all duration-500 ${
                    activeSlide === index
                      ? "w-12 bg-[#70513F]"
                      : "w-5 bg-[#B5A28E]/50 group-hover:bg-[#70513F]"
                  }`}
                />

                <span
                  className={`text-[9px] transition-colors ${
                    activeSlide === index
                      ? "text-[#70513F]"
                      : "text-[#B5A28E]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

              </button>

            ))}

          </div>

          {/* Scroll Indicator */}

          <div className="flex items-center gap-3 text-[#70513F]/70">

            <span className="text-[9px] font-medium tracking-[0.2em]">
              {hero.details.scrollText}
            </span>

            <motion.div
              animate={reduceMotion ? {} : { y: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown size={15} strokeWidth={1.4} />
            </motion.div>

          </div>

        </div>

      </div>

    </section>
  );
}
