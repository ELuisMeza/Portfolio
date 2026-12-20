import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { CarouselImages, type CarouselLabels } from "./CarrouselIamges";
import { icons, type IconName } from "../data/icons";
import { cn } from "../utils/cn";

function parseBoldSegments(line: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) {
      nodes.push(line.slice(last, m.index));
    }
    nodes.push(
      <strong key={k++} className="font-semibold text-neutral-100">
        {m[1]}
      </strong>,
    );
    last = re.lastIndex;
  }
  if (last < line.length) {
    nodes.push(line.slice(last));
  }
  return nodes.length > 0 ? nodes : [line];
}

function FormattedDescription({ text }: { text: string }) {
  const lines = text.split("n/");
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {parseBoldSegments(line)}
        </React.Fragment>
      ))}
    </>
  );
}

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {icons[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export interface ProjectCardLabels {
  demo: string;
  repository: string;
  close: string;
  closeModalAria: string;
  technologiesAria: string;
}

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  demoURL: string;
  repoURL: string;
  image: string;
  imagesDetail?: string[];
  labels: ProjectCardLabels;
  carouselLabels: CarouselLabels;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  demoURL,
  repoURL,
  image,
  imagesDetail,
  labels,
  carouselLabels,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const hasGallery = !!imagesDetail && imagesDetail.length > 0;

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-6, 6]), spring);
  const glare = useTransform(
    [pointerX, pointerY],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.12), transparent 60%)`,
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("modal:toggle", { detail: isModalOpen }),
    );
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a") || !hasGallery) {
      return;
    }
    setIsModalOpen(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const imagePaths =
    imagesDetail?.map((name) => `/imgs/proyects/${name}.png`) || [];

  return (
    <>
      <li
        data-reveal
        className="shrink-0 [perspective:1200px] lg:w-[min(75vw,56rem)]"
      >
        <motion.div
          onClick={handleCardClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX, rotateY }}
          className={cn(
            "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 backdrop-blur-xl transition-colors duration-300 hover:border-white/25 lg:h-[min(62vh,34rem)] lg:flex-row",
            hasGallery && "cursor-pointer",
          )}
        >
          <motion.div
            aria-hidden="true"
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="relative aspect-video overflow-hidden bg-neutral-900 lg:aspect-auto lg:w-1/2">
            <img
              src={`/imgs/proyects/${image}.png`}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 p-6 lg:p-8">
            <h3 className="text-2xl font-bold text-neutral-50">{title}</h3>
            <p className="min-h-0 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-neutral-400 [scrollbar-color:theme(colors.neutral.700)_transparent] [scrollbar-width:thin]">
              <FormattedDescription text={description} />
            </p>
            {technologies.length > 0 && (
              <ul
                className="flex flex-wrap gap-2"
                aria-label={labels.technologiesAria}
              >
                {technologies.map((technology, index) => (
                  <li
                    key={index}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            )}
            <div className="relative z-20 flex gap-3">
              <a
                className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-white"
                href={demoURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {labels.demo}
                <Icon
                  name="arrow-up-right"
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                />
              </a>
              <a
                className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:bg-white/10"
                href={repoURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon
                  name="github"
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-12"
                />
                {labels.repository}
              </a>
            </div>
          </div>
        </motion.div>
      </li>

      {isMounted &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && hasGallery && (
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm"
                onClick={() => setIsModalOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="relative w-full max-w-4xl px-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="absolute -top-10 right-2 rounded-full bg-neutral-900 px-3 py-1 text-sm text-neutral-200 hover:bg-neutral-800 transition-colors duration-200"
                    aria-label={labels.closeModalAria}
                  >
                    {labels.close}
                  </button>
                  <CarouselImages
                    images={imagePaths}
                    alt={title}
                    labels={carouselLabels}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};
