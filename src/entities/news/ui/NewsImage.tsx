"use client";

import Image from "next/image";
import { useState } from "react";

export function NewsImage({ src, fallbackSrc, alt }: { src?: string; fallbackSrc: string; alt: string }) {
  const [status, setStatus] = useState<"source" | "fallback" | "unavailable">(src ? "source" : "fallback");
  if (status === "unavailable") return <p className="empty-state">Изображение недоступно.</p>;

  const imageSrc = status === "source" && src ? src : fallbackSrc;
  return <Image
    src={imageSrc}
    alt={status === "source" ? alt : "Индустриальный парк «Великий камень»"}
    fill
    sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
    loading="lazy"
    onError={() => {
      console.error("[news] Unable to load image:", imageSrc);
      setStatus(status === "source" && imageSrc !== fallbackSrc ? "fallback" : "unavailable");
    }}
  />;
}
