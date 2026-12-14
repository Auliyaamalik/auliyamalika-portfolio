"use client";
import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { projects, type Project } from "@/data/content";

function Img({ p, src }: { p: Project; src?: string }) {
  return src ? <img src={src} alt={p.title} /> : <div className="gb" style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", padding: 16, textAlign: "center", fontWeight: 700 }}>{p.title}</div>;
}

export default function Projects() {
  const car = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState<Project>(projects[0]);
  const [idx, setIdx] = useState(0);

  const slide = (d: number) => car.current?.scrollBy({ left: d * car.current.clientWidth, behavior: "smooth" });

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowRight") slide(1); if (e.key === "ArrowLeft") slide(-1); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  const slides = sel.images.length ? sel.images : [""];

  return (
    <>
      <div className="rail">
        {projects.map((p, i) => (
          <div className="pw" key={p.title}>
            <button className="proj glass" style={{ "--i": i, "--r": [-1.2, 0.8, -0.5, 1.2][i % 4] + "deg" } as React.CSSProperties}
              onClick={() => { setSel(p); setIdx(0); setOpen(true); }}>
              <div className="art"><Img p={p} src={p.images[0]} /></div>
              <div className="body">
                <h3>{p.title}</h3><p>{p.subtitle}</p>
                <div className="kw">{p.keywords.slice(0, 3).map((k) => <span key={k}>{k}</span>)}</div>
              </div>
            </button>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="cw">
          <div className="car" ref={car} onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
            {slides.map((s, i) => <div className="sl" key={i}><Img p={sel} src={s} /></div>)}
          </div>
          {slides.length > 1 && (<>
            <button className="ar l" aria-label="Sebelumnya" onClick={() => slide(-1)}>‹</button>
            <button className="ar r" aria-label="Berikutnya" onClick={() => slide(1)}>›</button>
            <div className="dt">{slides.map((_, i) => <i key={i} className={i === idx ? "on" : ""} />)}</div>
          </>)}
        </div>
        <div className="in">
          <h3>{sel.title}</h3>
          <p style={{ marginBottom: 0 }}>{sel.subtitle}</p>
          <div className="kw">{sel.keywords.map((k) => <span key={k}>{k}</span>)}</div>
          <h4>Summary</h4><p>{sel.summary}</p>
          <h4>Contribution</h4><ul>{sel.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="actions"><a className="btn main" href={sel.link} target="_blank" rel="noopener">Deliverables</a></div>
        </div>
      </Modal>
    </>
  );
}