"use client";
import Link from "next/link";
import Button from "../ui/Button";
export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-28 px-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-pulse">
        Build Your Digital Future 🚀
      </h1>

      <p className="text-lg md:text-xl mb-8">
        We create websites, apps, and UI designs that grow your business
      </p>

  <Link href="/contact">
<Button text="Let's Connect!"/>
</Link>
    </section>
  );
}