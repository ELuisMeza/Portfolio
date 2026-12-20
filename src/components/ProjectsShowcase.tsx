import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CarouselImages, type CarouselLabels } from "./CarrouselIamges";
import { SvgIcon as Icon } from "./SvgIcon";
import { cn } from "../utils/cn";
import type { Type_Proyect } from "../data/proyects";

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

export interface ProjectShowcaseLabels {
  demo: string;
  repository: string;
  gallery: string;
  close: string;
  closeModalAria: string;
  technologiesAria: string;
  previewAria: string;
}

interface ProjectsShowcaseProps {
  projects: Type_Proyect[];
  labels: ProjectShowcaseLabels;
  carouselLabels: CarouselLabels;
}

function projectImage(image: string) {
  return `/imgs/proyects/${image}.png`;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  projects,
  labels,
  carouselLabels,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const activeProject = projects[activeIndex] ?? projects[0];

  const galleryProject =
    galleryIndex !== null ? projects[galleryIndex] : undefined;
  const galleryImages = useMemo(
    () =>
      galleryProject?.imagesDetail?.map(
        (name) => `/imgs/proyects/${name}.png`,
      ) ?? [],
    [galleryProject],
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const nodes = itemRefs.current.filter(
      (node): node is HTMLElement => node !== null,
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(
          (visible.target as HTMLElement).dataset.projectIndex,
        );
        if (!Number.isNaN(index)) setActiveIndex(index);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.2, 0.45, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [projects.length]);

  useEffect(() => {
    const isOpen = galleryIndex !== null;
    window.dispatchEvent(new CustomEvent("modal:toggle", { detail: isOpen }));
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryIndex]);

  const openGallery = (index: number) => {
    const project = projects[index];
    if (!project?.imagesDetail?.length) return;
    setGalleryIndex(index);
  };

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <ol className="flex flex-col gap-6">
          {projects.map((project, index) => {
            const hasGallery = !!project.imagesDetail?.length;
            const isActive = index === activeIndex;

            return (
              <li key={project.title}>
                <article
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  data-project-index={index}
                  data-reveal
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocusCapture={() => setActiveIndex(index)}
                  className={cn(
                    "rounded-3xl border bg-neutral-950/80 p-5 backdrop-blur-xl transition-colors duration-300 md:p-6",
                    isActive
                      ? "border-sky-400/40"
                      : "border-white/10 hover:border-white/25",
                  )}
                >
                  <div className="mb-4 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 lg:hidden">
                    <img
                      src={projectImage(project.image)}
                      alt={project.title}
                      loading="lazy"
                      className="aspect-video h-auto w-full object-cover object-top"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-neutral-50">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="mt-1 text-sm text-sky-300/80">
                          {project.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-xs text-neutral-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                    <FormattedDescription text={project.description} />
                  </p>
                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-400">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.technologies.length > 0 && (
                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label={labels.technologiesAria}
                    >
                      {project.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-neutral-300"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-white"
                      href={project.demoURL}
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
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:bg-white/10"
                      href={project.repoURL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon
                        name="github"
                        className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-12"
                      />
                      {labels.repository}
                    </a>
                    {hasGallery && (
                      <button
                        type="button"
                        onClick={() => openGallery(index)}
                        className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:bg-white/10"
                      >
                        {labels.gallery}
                      </button>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <button
              type="button"
              onClick={() => openGallery(activeIndex)}
              disabled={!activeProject?.imagesDetail?.length}
              aria-label={
                activeProject?.imagesDetail?.length
                  ? labels.gallery
                  : labels.previewAria
              }
              className={cn(
                "group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/90 p-3 shadow-2xl shadow-black/40",
                activeProject?.imagesDetail?.length
                  ? "cursor-pointer"
                  : "cursor-default",
              )}
            >
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-neutral-900">
                {projects.map((project, index) => (
                  <img
                    key={project.title}
                    src={projectImage(project.image)}
                    alt={index === activeIndex ? project.title : ""}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ease-out",
                      index === activeIndex ? "opacity-100" : "opacity-0",
                      !prefersReducedMotion &&
                        index === activeIndex &&
                        "group-hover:scale-[1.02]",
                    )}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <p className="text-sm font-medium text-neutral-200">
                  {activeProject?.title}
                </p>
                {activeProject?.imagesDetail?.length ? (
                  <span className="text-xs text-neutral-500">{labels.gallery}</span>
                ) : null}
              </div>
            </button>
          </div>
        </div>
      </div>

      {isMounted &&
        createPortal(
          <AnimatePresence>
            {galleryIndex !== null && galleryImages.length > 0 && (
              <motion.div
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={galleryProject?.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex h-[100svh] flex-col bg-black/90 backdrop-blur-md"
              >
                <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
                  <p className="truncate text-lg font-semibold text-neutral-100 md:text-xl">
                    {galleryProject?.title}
                  </p>
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setGalleryIndex(null)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-neutral-200 transition-colors duration-200 hover:bg-white/10"
                    aria-label={labels.closeModalAria}
                  >
                    {labels.close}
                    <Icon name="x" className="h-4 w-4" />
                  </button>
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 16 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 px-2 pb-4 md:px-8 md:pb-6"
                >
                  <CarouselImages
                    key={galleryProject?.title}
                    images={galleryImages}
                    alt={galleryProject?.title}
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
