import { useEffect, useRef } from "react";
import gsap from "gsap";

interface HeroAvatarProps {
  label: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function HeroAvatar({ label }: HeroAvatarProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const head = root.querySelector<SVGGElement>("[data-avatar-head]");
    const face = root.querySelector<SVGGElement>("[data-avatar-face]");
    const pupils = root.querySelectorAll<SVGGElement>("[data-avatar-pupil]");
    const lids = root.querySelectorAll<SVGEllipseElement>("[data-avatar-lid]");
    const brows = root.querySelector<SVGGElement>("[data-avatar-brows]");
    const mouth = root.querySelector<SVGPathElement>("[data-avatar-mouth]");
    if (!head || !face || pupils.length === 0 || lids.length === 0) return;

    const headX = gsap.quickTo(head, "x", { duration: 0.55, ease: "power3.out" });
    const headY = gsap.quickTo(head, "y", { duration: 0.55, ease: "power3.out" });
    const headRot = gsap.quickTo(head, "rotation", {
      duration: 0.6,
      ease: "power3.out",
    });
    const faceX = gsap.quickTo(face, "x", { duration: 0.4, ease: "power3.out" });
    const faceY = gsap.quickTo(face, "y", { duration: 0.4, ease: "power3.out" });
    const pupilX = gsap.quickTo(pupils, "x", {
      duration: 0.28,
      ease: "power3.out",
    });
    const pupilY = gsap.quickTo(pupils, "y", {
      duration: 0.28,
      ease: "power3.out",
    });
    const browY = brows
      ? gsap.quickTo(brows, "y", { duration: 0.35, ease: "power3.out" })
      : null;

    gsap.set(head, { transformOrigin: "50% 70%" });
    gsap.set(lids, { attr: { ry: 0 } });

    let lookTarget: { x: number; y: number } | null = null;
    let hoveringCta = false;
    let idleTimer = 0;
    let blinkTimer = 0;
    let blinking = false;

    const lookAt = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.38;
      const nx = clamp((clientX - cx) / Math.max(rect.width * 1.6, 180), -1, 1);
      const ny = clamp((clientY - cy) / Math.max(rect.height * 1.4, 180), -1, 1);

      headX(nx * 7);
      headY(ny * 5);
      headRot(nx * 7);
      faceX(nx * 4);
      faceY(ny * 3);
      pupilX(nx * 5.5);
      pupilY(ny * 4);
      browY?.(ny * 1.4);
    };

    const lookCenter = () => {
      headX(0);
      headY(0);
      headRot(0);
      faceX(0);
      faceY(0);
      pupilX(0);
      pupilY(0);
      browY?.(0);
    };

    const blink = () => {
      if (blinking) return;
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
          if (Math.random() > 0.72) {
            window.setTimeout(blink, 180);
          }
          scheduleBlink();
        },
        2200 + Math.random() * 3800,
      );
    };

    const onPointerMove = (event: PointerEvent) => {
      lookTarget = { x: event.clientX, y: event.clientY };
      if (!hoveringCta) lookAt(event.clientX, event.clientY);

      if (event.pointerType !== "mouse") {
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          lookTarget = null;
          if (!hoveringCta) lookCenter();
        }, 1400);
      }
    };

    const onPointerLeave = () => {
      lookTarget = null;
      if (!hoveringCta) lookCenter();
    };

    const setMood = (active: boolean) => {
      hoveringCta = active;
      if (mouth) {
        mouth.setAttribute(
          "d",
          active ? "M104 144c8 10 24 10 32 0" : "M108 146c6 5 18 5 24 0",
        );
      }
      gsap.to(root, {
        scale: active ? 1.04 : 1,
        duration: 0.35,
        ease: "power3.out",
      });
      if (active) {
        pupilY(-1.5);
        browY?.(-2);
      } else if (lookTarget) {
        lookAt(lookTarget.x, lookTarget.y);
      } else {
        lookCenter();
      }
    };

    const reactTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-hero-react]"),
    );
    const onReactEnter = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      setMood(true);
      lookAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };
    const onReactLeave = () => setMood(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    reactTargets.forEach((target) => {
      target.addEventListener("pointerenter", onReactEnter);
      target.addEventListener("pointerleave", onReactLeave);
    });
    scheduleBlink();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      reactTargets.forEach((target) => {
        target.removeEventListener("pointerenter", onReactEnter);
        target.removeEventListener("pointerleave", onReactLeave);
      });
      window.clearTimeout(blinkTimer);
      window.clearTimeout(idleTimer);
      gsap.killTweensOf([head, face, pupils, lids, brows, root]);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto h-40 w-40 md:h-48 md:w-48"
      role="img"
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-full bg-gradient-to-r from-sky-400/50 via-indigo-400/40 to-fuchsia-400/40 blur-xl"
      />
      <svg
        viewBox="0 0 240 240"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="avatar-hoodie" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="avatar-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c7a0" />
            <stop offset="100%" stopColor="#d9a57a" />
          </linearGradient>
          <clipPath id="avatar-eye-left">
            <ellipse cx="96" cy="112" rx="13" ry="11" />
          </clipPath>
          <clipPath id="avatar-eye-right">
            <ellipse cx="144" cy="112" rx="13" ry="11" />
          </clipPath>
        </defs>

        <ellipse cx="120" cy="214" rx="62" ry="10" fill="rgba(15,23,42,0.45)" />

        <path
          d="M58 214c6-38 28-58 62-58s56 20 62 58H58Z"
          fill="url(#avatar-hoodie)"
        />
        <path
          d="M92 168c8 10 18 16 28 16s20-6 28-16"
          fill="none"
          stroke="#334155"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="108" y="150" width="24" height="22" rx="10" fill="#e0b089" />

        <g data-avatar-head>
          <ellipse cx="62" cy="118" rx="10" ry="14" fill="#d9a57a" />
          <ellipse cx="178" cy="118" rx="10" ry="14" fill="#d9a57a" />
          <ellipse cx="120" cy="112" rx="58" ry="62" fill="url(#avatar-skin)" />
          <path
            d="M64 108c2-46 28-70 56-70 30 0 54 24 56 70-10-22-24-34-56-34-30 0-46 12-56 34Z"
            fill="#1c1917"
          />
          <path
            d="M70 96c8-18 22-28 50-28 26 0 42 10 50 28-12-8-28-12-50-12s-38 4-50 12Z"
            fill="#292524"
          />

          <g data-avatar-face>
            <g data-avatar-brows>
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

            <ellipse cx="96" cy="112" rx="13" ry="11" fill="#f8fafc" />
            <ellipse cx="144" cy="112" rx="13" ry="11" fill="#f8fafc" />

            <g clipPath="url(#avatar-eye-left)">
              <g data-avatar-pupil>
                <circle cx="96" cy="113" r="6.2" fill="#1e293b" />
                <circle cx="98.2" cy="110.6" r="1.8" fill="#f8fafc" />
              </g>
            </g>
            <g clipPath="url(#avatar-eye-right)">
              <g data-avatar-pupil>
                <circle cx="144" cy="113" r="6.2" fill="#1e293b" />
                <circle cx="146.2" cy="110.6" r="1.8" fill="#f8fafc" />
              </g>
            </g>

            <ellipse
              data-avatar-lid
              cx="96"
              cy="112"
              rx="13.4"
              ry="0"
              fill="#e8b892"
            />
            <ellipse
              data-avatar-lid
              cx="144"
              cy="112"
              rx="13.4"
              ry="0"
              fill="#e8b892"
            />

            <path
              d="M120 118c-2 8-2 12 0 16"
              fill="none"
              stroke="#c48a62"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              data-avatar-mouth
              d="M108 146c6 5 18 5 24 0"
              fill="none"
              stroke="#9a5b45"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
