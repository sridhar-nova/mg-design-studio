"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import { websiteContent } from "@/data/website-content";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const { site, header } = websiteContent;

  return (
    <header className="sticky top-0 z-50">

      {/* Top Announcement */}

      {header.announcement.enabled && (
        <div className="bg-[#282522] px-4 py-2.5 text-center">
          <p className="text-[9px] tracking-[0.22em] text-[#F7F4EF] sm:text-[10px]">
            {header.announcement.text}

            <span className="mx-2 text-[#C5A46D]">
              {header.announcement.separator}
            </span>

            <Link
              href={header.announcement.link}
              className="text-[#C5A46D] hover:underline"
            >
              {header.announcement.linkText}
            </Link>
          </p>
        </div>
      )}

      {/* Main Navbar */}

      <div className="border-b border-[#E8DED0] bg-[#F7F4EF]/95 backdrop-blur-xl">

        <div className="container-main">

          <div className="flex min-h-[100px] items-center justify-between gap-4">

            {/* Logo */}

            <Link
              href="/"
              aria-label={`${site.name} Home`}
              className="relative block w-[145px] shrink-0 md:w-[85px]"
            >
              <Image
                src={site.logo}
                alt={site.name}
                width={307}
                height={260}
                priority
                className="h-auto w-full object-contain"
              />
            </Link>

            {/* Desktop Navigation */}

            <nav className="hidden items-center gap-1 rounded-full border border-[#E8DED0] bg-[#E8DED0]/65 p-1.5 xl:flex">

              {header.navigation.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" &&
                    pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-3 text-[12px] font-medium transition-all duration-300 ${
                      active
                        ? "bg-[#F7F4EF] text-white shadow-sm"
                        : "text-[#282522] hover:bg-[#F7F4EF] hover:text-[#70513F]"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

            </nav>

            {/* Right Action Icons */}

            <div className="flex shrink-0 items-center gap-2">

              {/* Search */}

              <Link
                href={header.actions.search.href}
                aria-label={header.actions.search.label}
                className="flex size-10 items-center justify-center rounded-full bg-[#E8DED0] text-[#70513F] transition-all duration-300 hover:bg-[#70513F] hover:text-white"
              >
                <Search size={18} strokeWidth={1.7} />
              </Link>

              {/* Account */}

              <Link
                href={header.actions.account.href}
                aria-label={header.actions.account.label}
                className="hidden size-10 items-center justify-center rounded-full bg-[#E8DED0] text-[#70513F] transition-all duration-300 hover:bg-[#70513F] hover:text-white sm:flex"
              >
                <UserRound size={18} strokeWidth={1.7} />
              </Link>

              {/* Shopping Cart */}

              <Link
                href={header.actions.cart.href}
                aria-label={header.actions.cart.label}
                className="flex size-10 items-center justify-center rounded-full bg-[#E8DED0] text-[#70513F] transition-all duration-300 hover:bg-[#70513F] hover:text-white"
              >
                <ShoppingBag size={18} strokeWidth={1.7} />
              </Link>

              {/* Mobile Menu */}

              <button
                type="button"
                aria-label={
                  mobileMenuOpen
                    ? header.actions.menu.close
                    : header.actions.menu.open
                }
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="flex size-10 items-center justify-center rounded-full bg-[#70513F] text-white transition hover:bg-[#C5A46D] hover:text-[#282522] xl:hidden"
              >
                {mobileMenuOpen ? (
                  <X size={21} />
                ) : (
                  <Menu size={21} />
                )}
              </button>

            </div>

          </div>

          {/* Mobile Navigation */}

          {mobileMenuOpen && (
            <nav className="border-t border-[#E8DED0] py-5 xl:hidden">

              <div className="flex flex-col gap-1">

                {header.navigation.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" &&
                      pathname.startsWith(`${item.href}/`));

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-5 py-3.5 text-sm transition ${
                        active
                          ? "bg-[#70513F] text-white"
                          : "text-[#282522] hover:bg-[#E8DED0]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}

              </div>

              {/* Consultation Button */}

              <Link
                href={header.mobile.consultationLink}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 bg-[#70513F] px-5 py-4 text-sm text-white transition hover:bg-[#C5A46D] hover:text-[#282522]"
              >
                {header.mobile.consultationText}

                <ArrowUpRight size={17} />
              </Link>

            </nav>
          )}

        </div>

      </div>

    </header>
  );
}