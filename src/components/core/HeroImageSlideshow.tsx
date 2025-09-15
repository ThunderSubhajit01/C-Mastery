
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface HeroImageSlideshowProps {
  images: string[];
}

export function HeroImageSlideshow({ images }: HeroImageSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full aspect-[3/2] rounded-lg shadow-md overflow-hidden">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={`C Programming Slideshow Image ${index + 1}`}
          fill
          priority={index === 0} // Prioritize loading the first image
          className={cn(
            'object-cover transition-opacity duration-1000 ease-in-out',
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          )}
          data-ai-hint="programming technology"
        />
      ))}
    </div>
  );
}
