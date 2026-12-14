"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages } from "@/data/menu";
import Lightbox, { type LightboxItem } from "./Lightbox";

export default function Gallery() {
  const [item, setItem] = useState<LightboxItem | null>(null);
  return (
    <>
      <div className="gallery-grid">
        {galleryImages.map((g) => (
          <button
            key={g.label}
            className={`gallery-item ${g.className}`}
            onClick={() => setItem({ src: g.image, alt: g.alt, title: g.label })}
          >
            <Image src={g.image} alt={g.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="gallery-image" />
            <span className="gallery-label">{g.label}</span>
          </button>
        ))}
      </div>
      {item && <Lightbox item={item} onClose={() => setItem(null)} />}
    </>
  );
}
