"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import "@/components/ui/carousel.css";

// Adapted from ObsidianUI's Carousel (MIT). The slides are ordinary page markup
// passed in as children: a `[data-track]` holding `[data-slide]` elements.
//
// It moves on by itself: the current dot fills up, and when its CSS animation
// ends the next slide comes in. The animation, and so the carousel, waits while
// someone points at it, holds it, or uses the keyboard on it. People who prefer
// reduced motion get no animation, so nothing moves by itself.

export interface CarouselProps {
  label: string;
  /** One name per slide, read out for its dot. */
  names: string[];
  children?: ReactNode;
}

export function Carousel({ label, names, children }: CarouselProps) {
  const root = useRef<HTMLDivElement>(null);
  const [ref, api] = useEmblaCarousel({ loop: true, container: "[data-track]", slides: "[data-slide]" });
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!api || !root.current) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    const hold = () => setHeld(true);
    const release = () => setHeld(false);
    update();
    api.on("select", update).on("reInit", update).on("pointerDown", hold).on("pointerUp", release);
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    seen.observe(root.current);
    return () => {
      api.off("select", update).off("reInit", update).off("pointerDown", hold).off("pointerUp", release);
      seen.disconnect();
    };
  }, [api]);

  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const previous = () => api?.scrollPrev(still());
  const next = () => api?.scrollNext(still());

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    if (event.key === "ArrowLeft") previous();
    else next();
  };

  return (
    <div
      ref={root}
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-paused={held || !visible || undefined}
      onKeyDown={onKeyDown}
    >
      <div className="carousel__window" ref={ref}>
        {children}
      </div>
      {names.length > 1 && (
        <div className="carousel__controls">
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              className="carousel__dot"
              aria-label={`Show ${name}`}
              aria-current={i === current || undefined}
              onClick={() => api?.scrollTo(i, still())}
            >
              <span>{i === current && <span className="carousel__fill" onAnimationEnd={next} />}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Carousel;
