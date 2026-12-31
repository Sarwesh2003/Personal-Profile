"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import professionalPhoto from "@assets/jpmc_pic.jpeg";
import photo1 from "@assets/DSC_1213_1752313440174.jpg";
import photo3 from "@assets/20221125_132738_1752313440174.jpg";
import photo4 from "@assets/206B8B53-42EB-4295-92B9-42F9F46B8A69.jpeg";
import photo5 from "@assets/247C3EF9-8EF4-460E-84F9-71FB1EAAF5B9_1_105_c.jpeg";
import photo6 from "@assets/46D13A46-68A8-4421-92A6-EE5C09BA78E9_1_105_c.jpeg";
import photo8 from "@assets/IMG_0499.jpeg";

const slides = [
  {
    src: professionalPhoto,
    alt: "Professional portrait",
    caption: "Developer by passion & profession",
  },
  {
    src: photo1,
    alt: "Project work",
    caption: "Building impactful products",
  },
  {
    src: photo3,
    alt: "Hackathon moment",
    caption: "UNESCO Hackathon Winner",
  },
  {
    src: photo4,
    alt: "Additional work",
    caption: "More projects",
    objectPosition: "center",
    objectFit: "contain",
  },
  {
    src: photo5,
    alt: "Additional work",
    caption: "More projects",
  },
  {
    src: photo6,
    alt: "Additional work",
    caption: "More projects",
    objectPosition: "center",
  },
  {
    src: photo8,
    alt: "Portrait moment",
    caption: "Portrait shoot",
    objectPosition: "top",
  },
];

export default function PhotoSlideshow() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    intervalRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goTo = (i: number) => setIndex(i);

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-navy/10 bg-card aspect-[4/5]"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Slides */}
      <div className="relative h-full w-full overflow-hidden">
        {slides.map((slide, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: i === index ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`w-full h-full object-${slide.objectFit ?? "cover"} object-${slide.objectPosition ?? "top"}`}
            />
          </motion.div>
        ))}
      </div>

      {/* Navigation arrows */}
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full transition-colors">
        <ChevronLeft className="h-5 w-5 text-white" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 rounded-full transition-colors">
        <ChevronRight className="h-5 w-5 text-white" />
      </button>

      {/* Play/pause toggle */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute top-4 right-4 p-2 bg-black/30 hover:bg-black/50 rounded-full transition-colors z-20"
        aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        {isPlaying ? <Pause className="h-4 w-4 text-white" /> : <Play className="h-4 w-4 text-white" />}
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === index ? "bg-gold w-6" : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
