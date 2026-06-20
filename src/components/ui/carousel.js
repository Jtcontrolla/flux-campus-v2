"use client";

import { createContext, forwardRef, useContext } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";

const CarouselContext = createContext(null);

function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

const Carousel = forwardRef(function Carousel(
  { opts, plugins, className, children, ...props },
  ref
) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: opts?.axis ?? "x"
    },
    plugins
  );

  return (
    <CarouselContext.Provider value={{ carouselRef, api, opts }}>
      <div ref={ref} className={cn("relative", className)} {...props}>
        {children}
      </div>
    </CarouselContext.Provider>
  );
});

const CarouselContent = forwardRef(function CarouselContent({ className, ...props }, ref) {
  const { carouselRef } = useCarousel();

  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div ref={ref} className={cn("flex", className)} {...props} />
    </div>
  );
});

const CarouselItem = forwardRef(function CarouselItem({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...props}
    />
  );
});

export { Carousel, CarouselContent, CarouselItem, useCarousel };
