"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { homeContent } from "@/data/home";

export default function CategorySection() {
  const content = homeContent.categories;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#F7F4EF] px-5 py-20 sm:px-8 md:py-28 lg:px-16">
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-10 bg-[#C5A46D]" />
              <p className="text-[10px] font-medium tracking-[0.25em] text-[#8B735C]">
                {content.eyebrow}
              </p>
            </div>

            <h2 className="font-serif text-4xl leading-tight text-[#282522] sm:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#81786F] sm:text-base">
              {content.description}
            </p>
          </div>

          <Link
            href={content.viewAll.href}
            className="group inline-flex w-fit items-center gap-3 border-b border-[#C5A46D] pb-3 text-xs font-semibold tracking-[0.14em] text-[#282522] transition-colors hover:text-[#A58A68]"
          >
            {content.viewAll.label}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8">
          {content.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index % 3 * 0.1,
              }}
            >
              <Link href={item.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DED0]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#282522]/45 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute left-4 top-4 text-[10px] tracking-[0.2em] text-white sm:left-6 sm:top-6">
                    {item.number}
                  </span>

                  <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/70 text-white transition-all duration-300 group-hover:border-[#C5A46D] group-hover:bg-[#C5A46D] sm:bottom-6 sm:right-6">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2 pt-4 sm:pt-5">
                  <div>
                    <h3 className="font-serif text-lg text-[#282522] sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[10px] leading-5 text-[#8A8177] sm:text-xs">
                      {item.subtitle}
                    </p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="mt-1 shrink-0 text-[#A58A68] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
