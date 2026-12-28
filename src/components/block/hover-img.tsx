"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import "@/components/block/hover-img.css";

// Adapted from ObsidianUI's Hover Img (MIT): a picture that follows the mouse
// and slides from project to project. Here it attaches to a list that is
// already on the page, and floats beside it so the text stays readable.

export interface HoverImgProps {
  /** Selector for the list. Its `[data-hover-img]` children match `images`. */
  list: string;
  images: string[];
}

const GAP = 16;

export function HoverImg({ list, images }: HoverImgProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const follow = { stiffness: 260, damping: 30, mass: 0.6 };
  const springX = useSpring(x, follow);
  const springY = useSpring(y, follow);

  useEffect(() => {
    const preview = ref.current;
    const container = document.querySelector<HTMLElement>(list);
    if (!preview || !container) return;
    const items = Array.from(container.querySelectorAll<HTMLElement>("[data-hover-img]"));
    let shown = false;

    const place = (clientX: number, clientY: number) => {
      const box = container.getBoundingClientRect();
      const { offsetWidth: width, offsetHeight: height } = preview;
      const drift = ((clientX - box.left) / box.width - 1) * 40;
      const left = box.left - width - GAP + drift;
      const top = Math.max(24, Math.min(innerHeight - height - 24, clientY - height / 2));
      x.set(left);
      y.set(top);
      // Start where it is needed, rather than flying in from the last place.
      if (!shown) {
        springX.jump(left);
        springY.jump(top);
      }
    };

    const show = (item: HTMLElement) => {
      setIndex(items.indexOf(item));
      setOpen(true);
      shown = true;
    };

    const hide = () => {
      setOpen(false);
      shown = false;
    };

    const find = (event: Event) => (event.target as Element).closest<HTMLElement>("[data-hover-img]");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const item = find(event);
      place(event.clientX, event.clientY);
      if (item) show(item);
    };

    // The same picture for people moving through the list with the keyboard.
    const onFocus = (event: FocusEvent) => {
      const item = find(event);
      if (!item?.matches(":focus-visible")) return;
      const box = item.getBoundingClientRect();
      place(box.left, box.top + box.height / 2);
      show(item);
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", hide);
    container.addEventListener("focusin", onFocus);
    container.addEventListener("focusout", hide);
    addEventListener("pageshow", hide); // Coming Back to a page kept in memory.
    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", hide);
      container.removeEventListener("focusin", onFocus);
      container.removeEventListener("focusout", hide);
      removeEventListener("pageshow", hide);
    };
  }, [list, x, y, springX, springY]);

  return (
    <motion.div
      ref={ref}
      className="hover-img"
      aria-hidden="true"
      data-open={open || undefined}
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={{ duration: open ? 0.4 : 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hover-img__window">
        <motion.div
          className="hover-img__strip"
          initial={false}
          animate={{ y: `${-100 * index}%` }}
          transition={{ duration: open ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          {images.map((src, i) => (
            <img key={i} src={src || undefined} alt="" decoding="async" />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

export default HoverImg;
