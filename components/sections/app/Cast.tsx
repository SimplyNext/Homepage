"use client";

/* Figur einer App, ggf. mit kleiner Begleitung. */
import Image from "next/image";
import { useLocale } from "next-intl";
import type { Scene } from "@/lib/app-scenes";

export default function Cast({ scene, height, className = "" }: { scene: Scene; height: string; className?: string }) {
  const c = scene.companion;
  const locale = useLocale() === "en" ? "en" : "de";
  return (
    <div className={`flex max-w-full items-end justify-center ${className}`} style={{ height }}>
      <Image
        src={scene.figure}
        alt={scene.alt[locale]}
        width={scene.size[0]}
        height={scene.size[1]}
        priority
        unoptimized
        className="h-full w-auto min-w-0 object-contain object-bottom"
      />
      {c && (
        <Image
          src={c.figure}
          alt={c.alt[locale]}
          width={c.size[0]}
          height={c.size[1]}
          priority
          unoptimized
          className="relative -ml-[4%] w-auto min-w-0 object-contain object-bottom"
          style={{ height: `${c.scale * 100}%` }}
        />
      )}
    </div>
  );
}
