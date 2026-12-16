"use client";

/* Figur einer App, ggf. mit kleiner Begleitung. Wo möglich liegt ein
   freigestelltes Video deckungsgleich über dem Standbild. */
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useFigureVideo } from "@/hooks/useFigureVideo";
import type { Scene } from "@/lib/app-scenes";

type Props = {
  scene: Scene;
  height: string;
  className?: string;
  /** false = Figur liegt verdeckt (z. B. andere Farbfläche der Bühne) */
  play?: boolean;
  /** Große Fassung für bildschirmhohe Figuren (mobil immer die kleine) */
  large?: boolean;
};

export default function Cast({ scene, height, className = "", play = true, large = false }: Props) {
  const c = scene.companion;
  const locale = useLocale() === "en" ? "en" : "de";
  const format = useFigureVideo();
  const clip = format ? scene.motion : undefined;

  const box = useRef<HTMLDivElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [src, setSrc] = useState<string>();
  const [ready, setReady] = useState(false);
  const run = !!clip && visible && play;

  useEffect(() => {
    if (!clip) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, [clip]);

  // Erst laden, wenn die Figur wirklich zu sehen ist.
  useEffect(() => {
    if (!run || src) return;
    const suffix = large && (format === "webp" || window.innerWidth >= 768) ? "" : "-klein";
    setSrc(`/videos/figuren/${clip!.file}${suffix}.${format}`);
  }, [run, src, large, clip, format]);

  useEffect(() => {
    if (format === "webp" && !run) setReady(false);
  }, [format, run]);

  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    if (!run) return v.pause();
    v.muted = true;
    v.play().catch(() => {});
  }, [run, src]);

  // Video auf die Fläche des Standbilds legen (object-contain, unten ausgerichtet).
  useEffect(() => {
    if (!clip) return;
    const place = () => {
      const img = still.current;
      const v = overlay.current;
      if (!img || !v) return;
      const [w, h] = scene.size;
      const scale = Math.min(img.offsetWidth / w, img.offsetHeight / h);
      const [x, y, cw, ch] = clip.box;
      v.style.left = `${img.offsetLeft + (img.offsetWidth - w * scale) / 2 + x * w * scale}px`;
      v.style.top = `${img.offsetTop + img.offsetHeight - h * scale + y * h * scale}px`;
      v.style.width = `${cw * w * scale}px`;
      v.style.height = `${ch * h * scale}px`;
    };
    const ro = new ResizeObserver(place);
    ro.observe(still.current!);
    ro.observe(box.current!);
    return () => {
      ro.disconnect();
      setReady(false);
    };
  }, [clip, scene.size]);

  const hidden = clip && ready ? "opacity-0" : "";

  return (
    <div ref={box} className={`relative flex max-w-full items-end justify-center ${className}`} style={{ height }}>
      <Image
        ref={still}
        src={scene.figure}
        alt={scene.alt[locale]}
        width={scene.size[0]}
        height={scene.size[1]}
        priority
        unoptimized
        className={`h-full w-auto min-w-0 object-contain object-bottom ${hidden}`}
      />
      {c && (
        <Image
          src={c.figure}
          alt={c.alt[locale]}
          width={c.size[0]}
          height={c.size[1]}
          priority
          unoptimized
          className={`relative -ml-[4%] w-auto min-w-0 object-contain object-bottom ${hidden}`}
          style={{ height: `${c.scale * 100}%` }}
        />
      )}
      {clip && (
        <div ref={overlay} className={`pointer-events-none absolute ${ready ? "" : "opacity-0"}`} aria-hidden>
        {format === "webp" ? (
          run && src && (
            <Image unoptimized fill src={src} alt="" loading="eager"
              onLoad={() => setReady(true)} onError={() => setReady(false)} />
          )
        ) : (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          tabIndex={-1}
          onPlaying={(e) => {
            // Standbild erst ausblenden, wenn wirklich ein Videobild gezeichnet ist.
            const v = e.currentTarget;
            if ("requestVideoFrameCallback" in v) v.requestVideoFrameCallback(() => setReady(true));
            else setReady(true);
          }}
          onError={() => setReady(false)}
          className="h-full w-full object-fill"
        />
        )}
        </div>
      )}
    </div>
  );
}
