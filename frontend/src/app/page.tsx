
<<<<<<< HEAD
import { Button } from "@heroui/react";

export default function Home() {
  return (
    <main className="min-h-screen bg-ivory">
      <header className="container-main flex items-center justify-between border-b border-[#E5DED5] py-6">
        <h1 className="font-serif text-2xl font-semibold text-walnut">
          MB DESIGN STUDIO
        </h1>

        <nav className="hidden gap-8 text-sm md:flex">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Interior Design</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <Button variant="tertiary">
          Explore
        </Button>
      </header>

      <section className="container-main flex min-h-[75vh] flex-col items-center justify-center text-center">
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-gold">
          Elegance in Every Detail
        </p>

        <h2 className="max-w-4xl font-serif text-5xl leading-tight text-walnut md:text-7xl">
          Design Your Space.
          <br />
          Define Your Lifestyle.
        </h2>

        <p className="mt-6 max-w-xl text-base leading-8 text-muted">
          Discover timeless furniture and beautifully designed interiors
          created to make every space special.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button className="bg-walnut px-8 py-6 text-white">
            Explore Collection
          </Button>

          <Button variant="tertiary" className="px-8 py-6">
            Our Services
          </Button>
        </div>

        <p className="mt-16 text-xs tracking-widest text-taupe">
          PREMIUM FURNITURE • INTERIOR DESIGN • LIFESTYLE
        </p>
      </section>
=======
import HeroSection from "@/components/home/hero-section";
import BrandIntroduction from "@/components/home/brand-introduction";
import CategorySection from "@/components/home/category-section";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <BrandIntroduction />
      <CategorySection />
>>>>>>> 76825e9 (Frontend Home Page Section 3)
    </main>
  );
}
