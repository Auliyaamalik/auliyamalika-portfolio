"use client";
import { useEffect, useState } from "react";

export default function PhoneScreen({ images = [], title }: { images?: string[]; title: string }) {
  const [i, setI] = useState(0);
  const count = images.length;

  useEffect(() => {
    if (count < 2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % count), 3200);
    return () => clearInterval(t);
  }, [count]);

  if (!count) return <div className="gb">{title}</div>;
  return (
    <>
      {images.map((src, n) => <img key={src} src={src} alt={title} className={n === i ? "on" : ""} />)}
      {count > 1 && (
        <div className="sdots">{images.map((_, n) => <i key={n} className={n === i ? "on" : ""} />)}</div>
      )}
    </>
  );
}