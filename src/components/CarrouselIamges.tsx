import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import es from "../i18n/locales/es.json";
import { cn } from "../utils/cn";
import { SvgIcon } from "./SvgIcon";

export interface CarouselLabels {
  empty: string;
  prevAria: string;
  nextAria: string;
  goToPrefix: string;
  defaultAlt: string;
}

const defaultCarouselLabels: CarouselLabels = {
  empty: es.carousel.empty,
  prevAria: es.carousel.prevAria,
  nextAria: es.carousel.nextAria,
  goToPrefix: es.carousel.goToPrefix,
  defaultAlt: es.carousel.defaultAlt,
};

const SWIPE_THRESHOLD = 80;

interface CarouselImagesProps {
  images: string[];
  alt?: string;
  labels?: CarouselLabels;
}

export const CarouselImages = ({
  images,
  alt,
  labels: labelsProp,
}: CarouselImagesProps) => {
  const labels = labelsProp ?? defaultCarouselLabels;
  const altText = alt ?? labels.defaultAlt;
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 0]);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const total = images.length;
  const offset = prefersReducedMotion ? 0 : 80;

  const paginate = useCallback(
    (step: number) => {
      setSlide(([index]) => [(index + step + total) % total, step]);
    },
    [total],
  );

  const goTo = (index: number) => {
    setSlide(([current]) => [index, index > current ? 1 : -1]);
  };

  useEffect(() => {
    if (total < 2) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") paginate(-1);
      if (event.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paginate, total]);

  useEffect(() => {
    thumbRefs.current[currentIndex]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [currentIndex, prefersReducedMotion]);

  if (total === 0) {
    return (
      <div className="p-8 text-center text-neutral-400">{labels.empty}</div>
    );
  }

  const navButtonClass =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-neutral-100 backdrop-blur transition-colors duration-200 hover:bg-black/80 md:flex";

  return (
    <div className="flex h-full min-h-0 w-full flex-col gap-4">
      <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-2xl bg-neutral-900/60">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${altText} ${currentIndex + 1}`}
            custom={direction}
            variants={{
              enter: (dir: number) => ({ x: dir * offset, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (dir: number) => ({ x: dir * -offset, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeOut" }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD) paginate(1);
              else if (info.offset.x > SWIPE_THRESHOLD) paginate(-1);
            }}
            draggable={false}
            className={cn(
              "absolute inset-0 h-full w-full select-none object-contain p-2 md:p-4",
              total > 1 && "cursor-grab active:cursor-grabbing",
            )}
          />
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              className={cn(navButtonClass, "left-4")}
              aria-label={labels.prevAria}
            >
              <SvgIcon name="chevron-left" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              className={cn(navButtonClass, "right-4")}
              aria-label={labels.nextAria}
            >
              <SvgIcon name="chevron-right" className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-neutral-200 backdrop-blur">
              {currentIndex + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="mx-auto flex w-fit max-w-full gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
          {images.map((image, index) => (
            <li key={image} className="shrink-0">
              <button
                ref={(node) => {
                  thumbRefs.current[index] = node;
                }}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`${labels.goToPrefix} ${index + 1}`}
                aria-current={index === currentIndex}
                className={cn(
                  "block h-14 w-24 overflow-hidden rounded-lg border-2 transition-all duration-200 md:h-16 md:w-28",
                  index === currentIndex
                    ? "border-sky-400 opacity-100"
                    : "border-transparent opacity-50 hover:opacity-90",
                )}
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
