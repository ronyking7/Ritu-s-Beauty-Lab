"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

const SLIDE_INTERVAL_MS = 4000;

export default function Gallery() {
  // Define image sources from public folder
  const images = useMemo(
    () => [
      "/gallery/photo1.jpeg",
      "/gallery/photo2.jpeg",
      "/gallery/photo3.jpeg",
      
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <div className="relative">
      <div className="aspect-square rounded-luxury overflow-hidden shadow-luxury-lg bg-blush">
        <div className="relative w-full h-full">
          {images.map((src, i) => (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
