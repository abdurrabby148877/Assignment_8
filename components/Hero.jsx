"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  { id: 1, img: "/images/hero-banner.jpg" },
  { id: 2, img: "/images/hero-banner-1.jpg" },
  { id: 3, img: "/images/hero-banner-2.jpg" },
  { id: 4, img: "/images/hero-banner-3.jpg" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  return (
    <section className="relative h-[300px] md:h-[500px] mx-4 md:mx-10 mt-6 rounded-[30px] overflow-hidden group">
      <div 
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="min-w-full h-full relative">
            <Image
              src={slide.img}
              alt="SunCart Banner"
              fill
              priority
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <button 
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all z-30"
      >
        ❮
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all z-30"
      >
        ❯
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 transition-all rounded-full ${current === index ? "w-8 bg-[#FF7A00]" : "w-2 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}