"use client";

import Image from "next/image";
import { useState } from "react";
import { menuBoards } from "@/data/menu";
import Lightbox, { type LightboxItem } from "./Lightbox";

export default function Boards() {
  const [item, setItem] = useState<LightboxItem | null>(null);
  return (
    <>
      <div className="boards-grid">
        {menuBoards.map((b) => (
          <button
            key={b.title}
            className="board-card"
            onClick={() => setItem({ src: b.image, alt: b.alt, title: b.title })}
          >
            <Image src={b.image} alt={b.alt} width={1236} height={695} className="board-image" />
            <span className="board-caption">
              <strong>{b.title}</strong>
              <small>Tap to enlarge</small>
            </span>
          </button>
        ))}
      </div>
      {item && <Lightbox item={item} onClose={() => setItem(null)} />}
    </>
  );
}
