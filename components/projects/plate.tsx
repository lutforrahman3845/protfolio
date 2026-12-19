import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/* A colour plate: the one place the site's ink-on-paper palette gives way to
   a project's own colour. Mockups are shot on white, so `mix-blend-multiply`
   lets the tint show through the white while the device keeps its shading.
   Covers are cut out on transparency instead, so pass `blend={false}` for them
   and the device keeps its true colour on every plate. */
export function Plate({
  tint,
  image,
  alt,
  sizes,
  preload,
  blend = true,
  className,
  imageClassName,
  children,
}: {
  tint: string;
  image: StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
  blend?: boolean;
  className?: string;
  imageClassName?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-xs border-3 border-foreground bg-(--plate)", className)}
      style={{ "--plate": tint } as React.CSSProperties}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-contain", blend && "mix-blend-multiply", imageClassName)}
      />
      {children}
    </div>
  );
}
