import { useEffect, useRef } from "react";
import gsap from "gsap";

type Mood = "neutral" | "happy" | "surprised" | "sleepy";

const MOODS: Record<
  Mood,
  { mouth: string; mouthFill: string; brow: number }
> = {
  neutral: { mouth: "M108 146c6 5 18 5 24 0", mouthFill: "none", brow: 0 },
  happy: {
    mouth: "M104 142c6 14 26 14 32 0c-10 3-22 3-32 0Z",
    mouthFill: "#7f1d1d",
    brow: -2.5,
  },
  surprised: {
    mouth: "M114 147a6 7 0 1 0 12 0a6 7 0 1 0-12 0Z",
    mouthFill: "#7f1d1d",
    brow: -5,
  },
  sleepy: { mouth: "M113 148c4 2 10 2 14 0", mouthFill: "none", brow: 2 },
};

const EDGE_MARGIN = 16;
const IDLE_DELAY = 9000;
const FAST_SCROLL_SPEED = 2.5;
const INTERACTIVE = "a, button";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface Props {
  docked?: boolean;
}

export default function Mascot({ docked = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const idPrefix = docked ? "mascot-docked" : "mascot";
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    const head = root.querySelector<SVGGElement>("[data-mascot-head]");
    const face = root.querySelector<SVGGElement>("[data-mascot-face]");
    const brows = root.querySelector<SVGGElement>("[data-mascot-brows]");
    const mouth = root.querySelector<SVGPathElement>("[data-mascot-mouth]");
    const hand = root.querySelector<SVGGElement>("[data-mascot-hand]");
    const zzz = root.querySelector<SVGGElement>("[data-mascot-zzz]");
    const pupils = root.querySelectorAll<SVGGElement>("[data-mascot-pupil]");
    const lids = root.querySelectorAll<SVGEllipseElement>("[data-mascot-lid]");
    const eyes = root.querySelector<SVGGElement>("[data-mascot-eyes]");
    const closedEyes = root.querySelector<SVGGElement>("[data-mascot-closed-eyes]");
    if (!head || !face || !brows || !mouth || !hand || !zzz || !eyes || !closedEyes) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const slot = document.querySelector<HTMLElement>("[data-mascot-slot]");

    const getTarget = () => {
      const size = root.offsetWidth;
      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const rect = slot?.getBoundingClientRect();
      if (rect && rect.width > 0) {
        const center = rect.top + rect.height / 2;
        if (center > viewportHeight * 0.2 && center < viewportHeight * 0.8) {
          return {
            docked: true,
            x: rect.left + rect.width / 2 - size / 2,
            y: center - size / 2,
            scale: rect.width / size,
          };
        }
      }
      return {
        docked: false,
        x: viewportWidth - size - EDGE_MARGIN,
        y: viewportHeight - size - EDGE_MARGIN,
        scale: 1,
      };
    };

    const initial = getTarget();
    const position = { x: initial.x, y: initial.y, scale: initial.scale };
    let inSlot = initial.docked;
    if (!docked) gsap.set(root, position);
    gsap.set([hand, zzz, closedEyes], { autoAlpha: 0 });

    if (reducedMotion) {
      const place = () => {
        const target = getTarget();
        gsap.set(root, { x: target.x, y: target.y, scale: target.scale });
      };
      gsap.set(root, { autoAlpha: 1 });
      if (docked) return;
      gsap.ticker.add(place);
      return () => gsap.ticker.remove(place);
    }

    gsap.to(root, { autoAlpha: 1, duration: 0.4, delay: 0.8 });
    gsap.from(body, {
      scale: 0.4,
      y: 24,
      duration: 0.7,
      delay: 0.8,
      ease: "back.out(2)",
    });

    const headX = gsap.quickTo(head, "x", { duration: 0.55, ease: "power3.out" });
    const headY = gsap.quickTo(head, "y", { duration: 0.55, ease: "power3.out" });
    const headRot = gsap.quickTo(head, "rotation", {
      duration: 0.6,
      ease: "power3.out",
    });
    const faceX = gsap.quickTo(face, "x", { duration: 0.4, ease: "power3.out" });
    const faceY = gsap.quickTo(face, "y", { duration: 0.4, ease: "power3.out" });
    const pupilX = gsap.quickTo(pupils, "x", { duration: 0.28, ease: "power3.out" });
    const pupilY = gsap.quickTo(pupils, "y", { duration: 0.28, ease: "power3.out" });
    const browY = gsap.quickTo(brows, "y", { duration: 0.35, ease: "power3.out" });

    gsap.set(head, { transformOrigin: "50% 70%" });
    gsap.set(hand, { svgOrigin: "176 190" });
    gsap.set(lids, { attr: { ry: 0 } });
    if (!docked) {
      gsap.fromTo(
        zzz,
        { y: 4 },
        { y: -6, duration: 1.4, yoyo: true, repeat: -1, ease: "sine.inOut" },
      );
    }

    let hovering = false;
    let sleeping = false;
    let flashMood: Mood | null = null;
    let currentMood: Mood = "neutral";
    let browBase = 0;
    let lookY = 0;
    let blinking = false;
    let blinkTimer = 0;
    let flashTimer = 0;
    let idleTimer = 0;
    let touchLookTimer = 0;
    let hopTimeline: gsap.core.Timeline | null = null;
    let waveTimeline: gsap.core.Timeline | null = null;

    const lookAt = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const nx = clamp(
        (clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.5),
        -1,
        1,
      );
      const ny = clamp(
        (clientY - (rect.top + rect.height * 0.4)) / (window.innerHeight * 0.5),
        -1,
        1,
      );
      lookY = ny;
      headX(nx * 7);
      headY(ny * 5);
      headRot(nx * 7);
      faceX(nx * 4);
      faceY(ny * 3);
      pupilX(nx * 5.5);
      pupilY(ny * 4);
      browY(browBase + ny * 1.4);
    };

    const lookCenter = () => {
      lookY = 0;
      headX(0);
      headY(0);
      headRot(0);
      faceX(0);
      faceY(0);
      pupilX(0);
      pupilY(0);
      browY(browBase);
    };

    const applyMood = () => {
      const mood: Mood =
        flashMood ?? (sleeping ? "sleepy" : hovering ? "happy" : "neutral");
      if (mood === currentMood) return;
      currentMood = mood;

      const config = MOODS[mood];
      mouth.setAttribute("d", config.mouth);
      mouth.setAttribute("fill", config.mouthFill);
      browBase = config.brow;
      browY(browBase + lookY * 1.4);
      gsap.to(eyes, { autoAlpha: mood === "sleepy" ? 0 : 1, duration: 0.25 });
      gsap.to(closedEyes, { autoAlpha: mood === "sleepy" ? 1 : 0, duration: 0.25 });
      gsap.to(zzz, { autoAlpha: mood === "sleepy" ? 1 : 0, duration: 0.3 });
      gsap.to(body, {
        scale: mood === "happy" ? 1.05 : 1,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    const flash = (mood: Mood, duration: number) => {
      flashMood = mood;
      applyMood();
      window.clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => {
        flashMood = null;
        applyMood();
      }, duration);
    };

    const hop = (times = 1) => {
      if (hopTimeline?.isActive()) return;
      hopTimeline = gsap
        .timeline({ repeat: times - 1 })
        .to(body, { y: -14, duration: 0.18, ease: "power2.out" })
        .to(body, { y: 0, duration: 0.42, ease: "bounce.out" });
    };

    const wave = () => {
      if (waveTimeline?.isActive()) return;
      waveTimeline = gsap
        .timeline()
        .fromTo(
          hand,
          { autoAlpha: 0, rotation: 50 },
          { autoAlpha: 1, rotation: 0, duration: 0.25, ease: "back.out(2)" },
        )
        .to(hand, {
          rotation: -18,
          duration: 0.14,
          yoyo: true,
          repeat: 5,
          ease: "sine.inOut",
        })
        .to(hand, { autoAlpha: 0, rotation: 50, duration: 0.25, ease: "power2.in" });
    };

    const blink = () => {
      if (blinking || sleeping) return;
      blinking = true;
      gsap
        .timeline({
          onComplete: () => {
            blinking = false;
          },
        })
        .to(lids, { attr: { ry: 11.4 }, duration: 0.07, ease: "power2.in" })
        .to(lids, { attr: { ry: 0 }, duration: 0.11, ease: "power2.out" });
    };

    const scheduleBlink = () => {
      window.clearTimeout(blinkTimer);
      blinkTimer = window.setTimeout(
        () => {
          blink();
          if (Math.random() > 0.72) window.setTimeout(blink, 180);
          scheduleBlink();
        },
        2200 + Math.random() * 3800,
      );
    };

    const fallAsleep = () => {
      sleeping = true;
      applyMood();
      lookCenter();
      headRot(10);
      headY(4);
    };

    const wake = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(fallAsleep, IDLE_DELAY);
      if (!sleeping) return;
      sleeping = false;
      flash("surprised", 600);
      hop();
    };

    const greet = () => {
      flash("happy", 1600);
      wave();
    };

    const place = (_time: number, deltaTime: number) => {
      const target = getTarget();
      if (target.docked !== inSlot) {
        inSlot = target.docked;
        if (inSlot) greet();
      }
      const ease = 1 - Math.pow(0.86, deltaTime / 16.67);
      position.x += (target.x - position.x) * ease;
      position.y += (target.y - position.y) * ease;
      position.scale += (target.scale - position.scale) * ease;
      gsap.set(root, position);
    };

    const onPointerMove = (event: PointerEvent) => {
      wake();
      lookAt(event.clientX, event.clientY);
      if (event.pointerType !== "mouse") {
        window.clearTimeout(touchLookTimer);
        touchLookTimer = window.setTimeout(lookCenter, 1400);
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const isInteractive = !!(event.target as Element | null)?.closest(INTERACTIVE);
      if (isInteractive === hovering) return;
      hovering = isInteractive;
      applyMood();
    };

    const onPointerLeave = () => {
      hovering = false;
      applyMood();
      if (!sleeping) lookCenter();
    };

    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    const onScroll = () => {
      const now = performance.now();
      const speed =
        Math.abs(window.scrollY - lastScrollY) / Math.max(now - lastScrollTime, 1);
      lastScrollY = window.scrollY;
      lastScrollTime = now;
      wake();
      if (speed > FAST_SCROLL_SPEED) flash("surprised", 700);
    };

    const onClick = (event: MouseEvent) => {
      wake();
      const target = event.target as Element | null;
      if (target?.closest("[data-copy]")) {
        flash("happy", 1800);
        hop(2);
        wave();
      } else if (target?.closest(INTERACTIVE)) {
        hop();
      }
    };

    const onMascotClick = () => {
      flash("happy", 1200);
      hop();
      wave();
    };

    if (docked) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) greet();
        },
        { threshold: 0.6 },
      );
      observer.observe(root);
      root.addEventListener("click", onMascotClick);
      scheduleBlink();

      return () => {
        observer.disconnect();
        root.removeEventListener("click", onMascotClick);
        [blinkTimer, flashTimer].forEach((timer) => window.clearTimeout(timer));
        gsap.killTweensOf([
          root, body, head, face, pupils, lids, eyes, closedEyes, brows, hand, zzz,
        ]);
      };
    }

    gsap.ticker.add(place);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", wake);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("click", onClick);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    root.addEventListener("click", onMascotClick);
    scheduleBlink();
    wake();

    return () => {
      gsap.ticker.remove(place);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", wake);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      root.removeEventListener("click", onMascotClick);
      [blinkTimer, flashTimer, idleTimer, touchLookTimer].forEach((timer) =>
        window.clearTimeout(timer),
      );
      gsap.killTweensOf([
        root, body, head, face, pupils, lids, eyes, closedEyes, brows, hand, zzz,
      ]);
    };
  }, [docked]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{ visibility: "hidden" }}
      className={
        docked
          ? "absolute inset-0 cursor-pointer md:hidden"
          : "fixed left-0 top-0 z-[55] hidden h-24 w-24 cursor-pointer will-change-transform md:block"
      }
    >
      <div ref={bodyRef} className="relative h-full w-full">
        <div className="absolute inset-1 rounded-full bg-gradient-to-r from-sky-400/40 via-indigo-400/30 to-fuchsia-400/30 blur-xl" />
        <svg viewBox="0 0 240 240" className="relative h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${idPrefix}-hoodie`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-skin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f0c7a0" />
              <stop offset="100%" stopColor="#d9a57a" />
            </linearGradient>
            <clipPath id={`${idPrefix}-eye-left`}>
              <ellipse cx="96" cy="112" rx="13" ry="11" />
            </clipPath>
            <clipPath id={`${idPrefix}-eye-right`}>
              <ellipse cx="144" cy="112" rx="13" ry="11" />
            </clipPath>
          </defs>

          <ellipse cx="120" cy="214" rx="62" ry="10" fill="rgba(15,23,42,0.45)" />

          <path
            d="M58 214c6-38 28-58 62-58s56 20 62 58H58Z"
            fill={`url(#${idPrefix}-hoodie)`}
          />
          <path
            d="M92 168c8 10 18 16 28 16s20-6 28-16"
            fill="none"
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <rect x="108" y="150" width="24" height="22" rx="10" fill="#e0b089" />

          <g data-mascot-hand opacity={0}>
            <path
              d="M176 190L200 146"
              fill="none"
              stroke="#1e293b"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <circle cx="203" cy="132" r="12" fill={`url(#${idPrefix}-skin)`} />
            <ellipse cx="191" cy="136" rx="4" ry="6" fill="#e0b089" />
          </g>

          <g data-mascot-head>
            <ellipse cx="62" cy="118" rx="10" ry="14" fill="#d9a57a" />
            <ellipse cx="178" cy="118" rx="10" ry="14" fill="#d9a57a" />
            <ellipse cx="120" cy="112" rx="58" ry="62" fill={`url(#${idPrefix}-skin)`} />
            <path
              d="M64 108c2-46 28-70 56-70 30 0 54 24 56 70-10-22-24-34-56-34-30 0-46 12-56 34Z"
              fill="#1c1917"
            />
            <path
              d="M70 96c8-18 22-28 50-28 26 0 42 10 50 28-12-8-28-12-50-12s-38 4-50 12Z"
              fill="#292524"
            />

            <g data-mascot-face>
              <g data-mascot-brows>
                <path
                  d="M82 96c8-6 20-6 28 0"
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M130 96c8-6 20-6 28 0"
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>

              <g data-mascot-eyes>
                <ellipse cx="96" cy="112" rx="13" ry="11" fill="#f8fafc" />
                <ellipse cx="144" cy="112" rx="13" ry="11" fill="#f8fafc" />

                <g clipPath={`url(#${idPrefix}-eye-left)`}>
                  <g data-mascot-pupil>
                    <circle cx="96" cy="113" r="6.2" fill="#1e293b" />
                    <circle cx="98.2" cy="110.6" r="1.8" fill="#f8fafc" />
                  </g>
                </g>
                <g clipPath={`url(#${idPrefix}-eye-right)`}>
                  <g data-mascot-pupil>
                    <circle cx="144" cy="113" r="6.2" fill="#1e293b" />
                    <circle cx="146.2" cy="110.6" r="1.8" fill="#f8fafc" />
                  </g>
                </g>

                <ellipse
                  data-mascot-lid
                  cx="96"
                  cy="112"
                  rx="13.4"
                  ry="0"
                  fill="#e8b892"
                />
                <ellipse
                  data-mascot-lid
                  cx="144"
                  cy="112"
                  rx="13.4"
                  ry="0"
                  fill="#e8b892"
                />
              </g>

              <g
                data-mascot-closed-eyes
                opacity={0}
                fill="none"
                stroke="#1c1917"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M85 112c6 6 16 6 22 0" />
                <path d="M133 112c6 6 16 6 22 0" />
              </g>

              <path
                d="M120 118c-2 8-2 12 0 16"
                fill="none"
                stroke="#c48a62"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                data-mascot-mouth
                d="M108 146c6 5 18 5 24 0"
                fill="none"
                stroke="#9a5b45"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>

          <g
            data-mascot-zzz
            opacity={0}
            fill="#93c5fd"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
          >
            <text x="176" y="62" fontSize="16">
              z
            </text>
            <text x="192" y="44" fontSize="22">
              Z
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
