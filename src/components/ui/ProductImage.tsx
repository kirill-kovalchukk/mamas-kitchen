import Image from "next/image";
import { UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden bg-cream-deep",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} (фото скоро появится)`}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-cream-soft via-cream to-cream-deep text-brand/40"
        >
          <UtensilsCrossed className="h-9 w-9" strokeWidth={1.5} />
          <span className="text-xs font-medium tracking-wide text-ink-muted/70">
            Фото скоро появится
          </span>
        </div>
      )}
    </div>
  );
}