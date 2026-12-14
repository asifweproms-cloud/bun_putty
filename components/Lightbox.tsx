"use client";

import Image from "next/image";
import { useEffect } from "react";

export interface LightboxItem {
  src: string;
  alt: string;
  title: string;
}

export default function Lightbox({ item, onClose }: { item: LightboxItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <Image src={item.src} alt={item.alt} width={1600} height={1000} className="lightbox-image" />
        <figcaption>{item.title}</figcaption>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">✕ Close</button>
      </figure>
    </div>
  );
}
