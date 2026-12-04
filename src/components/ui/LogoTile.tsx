import Image from "next/image";
import { cn } from "@/lib/cn";

/** An organisation mark on a white (or black) tile, with an initials fallback. */
export default function LogoTile({ src, dark, alt, size = 56 }: { src: string; dark?: boolean; alt: string; size?: number }) {
  const initials = alt
    .replace(/\s*logo$/i, "")
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden rounded-2xl p-1.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]",
        dark ? "bg-black text-ash-50" : "bg-white text-ink",
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image src={src} alt={alt} width={96} height={96} className="size-full rounded-xl object-contain" />
      ) : (
        <span className="font-mono text-sm font-semibold tracking-tight">{initials}</span>
      )}
    </span>
  );
}
