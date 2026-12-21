import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

function initSmoothScroll() {
  const lenis = new Lenis({ anchors: true, allowNestedScroll: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function initModalScrollLock(lenis: Lenis | null) {
  window.addEventListener("modal:toggle", (event) => {
    const isOpen = (event as CustomEvent<boolean>).detail;
    if (lenis) {
      if (isOpen) lenis.stop();
      else lenis.start();
      return;
    }
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
  });
}

function initHero() {
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .fromTo(
      "[data-hero-char]",
      { opacity: 0, yPercent: 110, rotateX: -80 },
      {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        duration: 0.9,
        stagger: 0.05,
        clearProps: "transform",
      },
    )
    .fromTo(
      "[data-hero-item]",
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        clearProps: "transform",
      },
      "-=0.6",
    );

  gsap.to("[data-hero-content]", {
    yPercent: -15,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
}

function initScrollProgress() {
  gsap.to("[data-scroll-progress]", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
  });
}

function initStackCards() {
  const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");

  gsap.matchMedia().add("(min-width: 1024px)", () => {
    cards.slice(0, -1).forEach((card, index) => {
      const next = cards[index + 1];
      gsap.to(card, {
        scale: 0.92,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: next,
          start: "top bottom",
          end: () => `top ${parseFloat(getComputedStyle(next).top)}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
  });
}

function revealElements(elements: HTMLElement[], stagger = 0) {
  if (elements.length === 0) return;

  gsap.fromTo(
    elements,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      stagger,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: elements[0],
        start: "top 88%",
        once: true,
      },
    },
  );
}

function initReveal() {
  document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const items = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
    revealElements(items, 0.08);
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    if (element.closest("[data-reveal-group]")) return;
    revealElements([element]);
  });
}

function initDrawIcons() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.querySelectorAll<SVGSVGElement>("svg[data-draw]").forEach((svg) => {
    const paths = Array.from(svg.querySelectorAll("path"));
    const lengths = paths.map((path) => path.getTotalLength());
    const draw = () =>
      gsap.fromTo(
        paths,
        { strokeDasharray: (i) => lengths[i], strokeDashoffset: (i) => lengths[i] },
        {
          strokeDashoffset: 0,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.12,
          overwrite: true,
        },
      );

    ScrollTrigger.create({ trigger: svg, start: "top 92%", once: true, onEnter: draw });
    if (canHover) svg.closest(".group")?.addEventListener("mouseenter", draw);
  });
}

function initMagnetic() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((element) => {
    const xTo = gsap.quickTo(element, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(element, "y", { duration: 0.4, ease: "power3.out" });

    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      xTo((event.clientX - rect.left - rect.width / 2) * 0.35);
      yTo((event.clientY - rect.top - rect.height / 2) * 0.35);
    });
    element.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

function initNavIndicator(animate: boolean) {
  const indicator = document.querySelector<HTMLElement>("[data-nav-indicator]");
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
  );
  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);
  if (!indicator || sections.length === 0) return;

  let current: HTMLAnchorElement | null = null;

  const update = () => {
    const middle = window.innerHeight / 2;
    const activeIndex = sections.reduce(
      (active, section, index) =>
        section.getBoundingClientRect().top <= middle ? index : active,
      -1,
    );
    const active = activeIndex >= 0 ? links[activeIndex] : null;
    if (active === current) return;

    current?.removeAttribute("aria-current");
    current = active;

    if (!active) {
      gsap.to(indicator, { opacity: 0, duration: animate ? 0.3 : 0 });
      return;
    }
    active.setAttribute("aria-current", "location");
    gsap.to(indicator, {
      x: active.offsetLeft,
      y: active.offsetTop,
      width: active.offsetWidth,
      height: active.offsetHeight,
      opacity: 1,
      duration: animate ? 0.4 : 0,
      ease: "power3.out",
    });
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", () => {
    current = null;
    update();
  });
}

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    initModalScrollLock(null);
    initNavIndicator(false);
    return;
  }

  const lenis = initSmoothScroll();
  initModalScrollLock(lenis);

  initHero();
  initScrollProgress();
  initStackCards();
  initReveal();
  initDrawIcons();
  initMagnetic();
  initNavIndicator(true);
}
