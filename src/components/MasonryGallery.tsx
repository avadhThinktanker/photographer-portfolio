"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";

// Placeholder data - replace with real images later
const initialImages = [
  { id: 1, src: "https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Alpine Morning", category: "Landscape", width: 800, height: 533 },
  { id: 2, src: "https://images.pexels.com/photos/169647/pexels-photo-169647.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Urban Solitude", category: "Street", width: 800, height: 1200 },
  { id: 3, src: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Elena", category: "Portrait", width: 800, height: 1000 },
  { id: 4, src: "https://images.pexels.com/photos/2098428/pexels-photo-2098428.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Deep Blue", category: "Abstract", width: 800, height: 600 },
  { id: 5, src: "https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Yosemite", category: "Landscape", width: 800, height: 533 },
  { id: 6, src: "https://images.pexels.com/photos/2526517/pexels-photo-2526517.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Neon City", category: "Urban", width: 800, height: 533 },
  { id: 7, src: "https://images.pexels.com/photos/1212487/pexels-photo-1212487.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Wild Flower", category: "Nature", width: 800, height: 1067 },
  { id: 8, src: "https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Forest Mist", category: "Landscape", width: 800, height: 533 },
  { id: 9, src: "https://images.pexels.com/photos/196652/pexels-photo-196652.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Serenity", category: "Portrait", width: 800, height: 1200 },
];

export default function MasonryGallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImageIndex(index);
  const closeLightbox = () => setSelectedImageIndex(null);
  const nextImage = () => setSelectedImageIndex((prev) => (prev !== null && prev < initialImages.length - 1 ? prev + 1 : prev));
  const prevImage = () => setSelectedImageIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));

  const selectedImage = selectedImageIndex !== null ? initialImages[selectedImageIndex] : null;

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {initialImages.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-lg shadow-sm"
            onClick={() => openLightbox(index)}
          >
            <Image
              src={image.src}
              alt={image.title}
              width={image.width}
              height={image.height}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white text-lg font-medium tracking-wide">{image.title}</h3>
                <p className="text-white/80 text-sm uppercase tracking-wider mt-1">{image.category}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Lightbox
        image={selectedImage}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
        hasNext={selectedImageIndex !== null && selectedImageIndex < initialImages.length - 1}
        hasPrev={selectedImageIndex !== null && selectedImageIndex > 0}
      />
    </>
  );
}
