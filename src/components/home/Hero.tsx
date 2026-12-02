
"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CakeSlice,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Soup,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type Slide = {
  key: string;
  tone: "brand" | "cream";
  eyebrow: string;
  title: string;
  text: string;
  icon: LucideIcon;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    key: "intro",
    tone: "brand",
    eyebrow: "Домашняя кухня",
    title: "Домашняя еда с любовью",
    text: "Вкусные домашние блюда из качественных ингредиентов, приготовленные с заботой для вас и вашей семьи.",
    icon: ChefHat,
    primary: { label: "Посмотреть меню", href: "#menu" },
    secondary: { label: "Связаться с нами", href: "/contacts" },
  },
  {
    key: "pelmeni",
    tone: "cream",
    eyebrow: "Из нашей кухни",
    title: "Пельмени",
    text: "Со свининой и говядиной, индейкой, телятиной и курицей. А для малышей: детские пельмени.",
    icon: Soup,
    primary: { label: "Смотреть меню", href: "#menu" },
  },
  {
    key: "vareniki",
    tone: "cream",
    eyebrow: "Из нашей кухни",
    title: "Вареники и картофельники",
    text: "Вареники с картошкой, капустой и творогом (сладким или солёным) и картофельники с куриным мясом.",
    icon: Wheat,
    primary: { label: "Смотреть меню", href: "#menu" },
  },
  {
    key: "nalistniki",
    tone: "cream",
    eyebrow: "Из нашей кухни",
    title: "Налистники",
    text: "С творогом (сладким или солёным) и с куриным мясом: обычные и маленькие.",
    icon: UtensilsCrossed,
    primary: { label: "Смотреть меню", href: "#menu" },
  },
  {
    key: "bakery",
    tone: "cream",
    eyebrow: "Из нашей кухни",
    title: "Выпечка и торты",
    text: "Наполеон, медовик и рогалики с домашним джемом на ваш выбор: айва, груша или абрикос.",
    icon: CakeSlice,
    primary: { label: "Смотреть меню", href: "#menu" },
  },
];

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 50;
const DRAG_PX = 10;

function SlideLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  return href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function SlideVisual({ slide }: { slide: Slide }) {
  const brand = slide.tone === "brand";
  const Icon = slide.icon;

  return (
    <div className="relative h-40 w-40 sm:h-56 sm:w-56 lg:h-72 lg:w-72">
      <div
        className={cn(
          "absolute inset-0 rounded-full border-2 border-dashed",
          brand ? "border-white/35" : "border-brand/25",
        )}
      />
      <div
        className={cn(
          "absolute inset-4 rounded-full",
          brand ? "bg-white/15" : "bg-cream-deep",
        )}
      />
      <div
        className={cn(
          "absolute inset-10 flex items-center justify-center rounded-full shadow-warm sm:inset-14",
          brand ? "bg-white text-brand" : "bg-brand-gradient text-white",
        )}
      >
        <Icon className="h-10 w-10 sm:h-14 sm:w-14" strokeWidth={1.5} />
      </div>
    </div>
  );
}

export function Hero() {
  const count = SLIDES.length;

  const [index, setIndex] = useState(0);
  const [holding, setHolding] = useState(false);

  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  // Автопрокрутка. Таймер перезапускается при любой смене слайда
  useEffect(() => {
    if (holding) return;

    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % count),
      AUTOPLAY_MS,
    );

    return () => window.clearTimeout(id);
  }, [index, holding, count]);

  const finish = useCallback(
    (clientX: number | null) => {
      const start = startX.current;
      startX.current = null;
      setHolding(false);

      if (start !== null && clientX !== null) {
        const delta = clientX - start;

        if (Math.abs(delta) > SWIPE_PX) {
          setIndex(
            (i) => (i + (delta < 0 ? 1 : -1) + count) % count,
          );
        }
      }
    },
    [count],
  );

  // Отпускание ловим на всём окне
  useEffect(() => {
    if (!holding) return;

    const onUp = (e: PointerEvent) =>
      finish(e.type === "pointerup" ? e.clientX : null);

    const onLost = () => finish(null);

    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("blur", onLost);

    return () => {
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onLost);
    };
  }, [holding, finish]);

  const activeBrand = SLIDES[index].tone === "brand";

  const arrowClass = activeBrand
    ? "bg-white/15 text-white hover:bg-white/25"
    : "bg-white text-brand shadow-soft hover:bg-cream";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Mama's Kitchen: главное"
      className="py-6 sm:py-10"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      <Container>
        <div
          className="relative touch-pan-y select-none overflow-hidden rounded-[2rem] border border-line shadow-soft"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;

            startX.current = e.clientX;
            dragged.current = false;
            setHolding(true);
          }}
          onPointerMove={(e) => {
            if (
              startX.current !== null &&
              Math.abs(e.clientX - startX.current) > DRAG_PX
            ) {
              dragged.current = true;
            }
          }}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // После перетаскивания отпускание не считаем нажатием на кнопку
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
              dragged.current = false;
            }
          }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {SLIDES.map((slide, i) => {
              const brand = slide.tone === "brand";
              const Heading = i === 0 ? "h1" : "h2";

              return (
                <div
                  key={slide.key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} из ${count}`}
                  aria-hidden={i !== index}
                  inert={i !== index}
                  className={cn(
                    "grid w-full shrink-0 items-center gap-8 px-6 pb-24 pt-10 sm:px-12 lg:min-h-[32rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-16",
                    brand
                      ? "bg-brand-gradient text-white"
                      : "bg-cream-soft text-ink",
                  )}
                >
                  <div>
                    <p
                      className={cn(
                        "mb-4 text-xs font-bold uppercase tracking-[0.2em]",
                        brand ? "text-white/80" : "text-brand",
                      )}
                    >
                      {slide.eyebrow}
                    </p>

                    <Heading className="font-display text-4xl font-bold leading-[1.1] sm:text-6xl">
                      {slide.title}
                    </Heading>

                    <p
                      className={cn(
                        "mt-5 max-w-xl text-base leading-relaxed sm:text-lg",
                        brand ? "text-white/90" : "text-ink-muted",
                      )}
                    >
                      {slide.text}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <SlideLink
                        href={slide.primary.href}
                        className={cn(
                          "inline-flex h-13 items-center justify-center rounded-full px-8 font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.97]",
                          brand
                            ? "bg-white text-brand-dark shadow-soft"
                            : "bg-brand-gradient text-white shadow-warm",
                        )}
                      >
                        {slide.primary.label}
                      </SlideLink>

                      {slide.secondary && (
                        <SlideLink
                          href={slide.secondary.href}
                          className="inline-flex h-13 items-center justify-center rounded-full border border-white/50 px-8 font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          {slide.secondary.label}
                        </SlideLink>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-center lg:justify-end">
                    <SlideVisual slide={slide} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Точки */}
          <div className="absolute inset-x-0 bottom-7 flex items-center justify-center gap-2">
            {SLIDES.map((s, i) => (
              <button
                key={s.key}
                type="button"
                aria-label={`Слайд ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === index ? "w-8" : "w-2.5 opacity-50",
                  activeBrand ? "bg-white" : "bg-brand",
                )}
              />
            ))}
          </div>

          {/* Стрелки */}
          <button
            type="button"
            aria-label="Предыдущий слайд"
            onClick={() => go(index - 1)}
            className={cn(
              "absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:left-10",
              arrowClass,
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Следующий слайд"
            onClick={() => go(index + 1)}
            className={cn(
              "absolute bottom-3 right-4 flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:right-10",
              arrowClass,
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
