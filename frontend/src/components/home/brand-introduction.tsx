"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";


import { homeContent } from "@/data/home";

export default function BrandIntroduction() {
  const content = homeContent.introduction;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F4EF] px-5 py-20 sm:px-8 md:py-28 lg:px-16">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-24">

        {/* Image */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={content.image}
              alt={content.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-5 right-0 bg-[#282522] px-6 py-5 text-[#F7F4EF] sm:right-[-20px] sm:px-8">
            <p className="text-[10px] tracking-[0.22em] text-[#C5A46D]">
              {content.details.caption}
            </p>
            <p className="mt-2 font-serif text-xl">
              {content.imageLabel}
            </p>
          </div>

          <span className="absolute -left-3 -top-5 font-serif text-6xl text-[#C5A46D]/50 sm:-left-6 sm:text-8xl">
            {content.details.number}
          </span>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="max-w-xl lg:pl-4"
        >
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-10 bg-[#C5A46D]" />
            <p className="text-[10px] font-medium tracking-[0.25em] text-[#8B735C]">
              {content.eyebrow}
            </p>
          </div>

          <h2 className="font-serif text-4xl leading-[1.15] tracking-tight text-[#282522] sm:text-5xl lg:text-6xl">
            {content.title.lineOne}
            <br />
            <span className="italic text-[#A58A68]">
              {content.title.lineTwo}
            </span>
          </h2>

          <div className="my-8 h-px w-20 bg-[#C5A46D]" />

          <p className="text-base leading-8 text-[#70685F]">
            {content.description}
          </p>

          <p className="mt-5 text-sm leading-7 text-[#898077]">
            {content.secondaryDescription}
          </p>

          <Link
            href={content.button.href}
            className="group mt-9 inline-flex items-center gap-4 border-b border-[#C5A46D] pb-3 text-xs font-semibold tracking-[0.15em] text-[#282522] transition-colors hover:text-[#A58A68]"
          >
            {content.button.label}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
