"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./bitmap-artwork.module.css";

const spring = { stiffness: 120, damping: 24 };
const artworkTravel = 15;
const interactionRadius = 110;
const particleTravel = 35;
const clampAxis = (value: number) => Math.max(-1, Math.min(1, value));

type ArtworkLayers = {
  image: ReactNode;
  scan: ReactNode;
  particles: ReactNode;
  annotations: ReactNode;
};

export function ArtworkParallax({ image, scan, particles, annotations }: ArtworkLayers) {
  const frame = useRef<HTMLDivElement>(null);
  const ripples = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);
  const annotationX = useTransform(x, (value) => value * -0.5);
  const annotationY = useTransform(y, (value) => value * -0.5);

  useEffect(() => {
    const element = frame.current;
    const rippleLayer = ripples.current;
    const field = element?.querySelector<SVGGElement>("[data-particle-field]");
    if (!element || !rippleLayer || !field) return;

    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const palmX = Number(field.dataset.palmX);
    const palmY = Number(field.dataset.palmY);
    const marks = Array.from(field.querySelectorAll<SVGGElement>("[data-particle]")).map((mark) => ({
      mark,
      x: Number(mark.dataset.x),
      y: Number(mark.dataset.y),
    }));
    const signals = new Map<HTMLElement, Animation>();
    let visible = false;
    let request = 0;
    let latestPointer: { x: number; y: number } | undefined;

    function reset() {
      cancelAnimationFrame(request);
      request = 0;
      latestPointer = undefined;
      pointerX.set(0);
      pointerY.set(0);
      field?.style.removeProperty("--palm-strength");
      for (const { mark } of marks) mark.style.removeProperty("transform");
    }

    function synchronizeVisibility() {
      const running = visible && !document.hidden && !reducedMotion.matches;
      element?.toggleAttribute("data-scan-active", running);
      if (!running || !desktop.matches) {
        reset();
        x.jump(0);
        y.jump(0);
        for (const animation of signals.values()) animation.cancel();
      }
    }

    function updateParticles() {
      request = 0;
      if (!latestPointer) return;
      const matrix = field?.getScreenCTM();
      if (!matrix) return;

      const scale = Math.hypot(matrix.a, matrix.b);
      if (!scale) return;
      const local = new DOMPoint(latestPointer.x, latestPointer.y).matrixTransform(matrix.inverse());
      const palmDistance = Math.hypot(local.x - palmX, local.y - palmY) * scale;
      const activation = Math.min(1, Math.max(0, 1 - palmDistance / interactionRadius) * 1.45);
      field?.style.setProperty("--palm-strength", String(activation));

      for (const { mark, x: markX, y: markY } of marks) {
        const dx = markX - local.x;
        const dy = markY - local.y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance * scale / interactionRadius);
        const repulsion = particleTravel * influence ** 2;
        const fieldX = markX - palmX;
        const fieldY = markY - palmY;
        const fieldDistance = Math.hypot(fieldX, fieldY);
        const fieldPush = 12 * activation * Math.max(0, 1 - fieldDistance * scale / interactionRadius);
        const shiftX = dx / (distance || 1) * repulsion + fieldX / (fieldDistance || 1) * fieldPush;
        const shiftY = (distance ? dy / distance : -1) * repulsion + fieldY / (fieldDistance || 1) * fieldPush;
        const limit = particleTravel / Math.max(particleTravel, Math.hypot(shiftX, shiftY)) / scale;
        mark.style.transform = `translate(${shiftX * limit}px, ${shiftY * limit}px)`;
      }
    }

    function queueParticles() {
      if (latestPointer && !request) request = requestAnimationFrame(updateParticles);
    }

    function move(event: PointerEvent) {
      if (!visible || document.hidden || !desktop.matches || reducedMotion.matches || event.pointerType !== "mouse") return;
      const bounds = element?.getBoundingClientRect();
      if (!bounds?.width || !bounds.height) return;

      pointerX.set(artworkTravel * clampAxis(2 * (event.clientX - bounds.left) / bounds.width - 1));
      pointerY.set(artworkTravel * clampAxis(2 * (event.clientY - bounds.top) / bounds.height - 1));
      latestPointer = { x: event.clientX, y: event.clientY };
      queueParticles();
    }

    function click(event: MouseEvent) {
      if (reducedMotion.matches || document.hidden || !visible || !rippleLayer) return;
      const bounds = rippleLayer.getBoundingClientRect();
      const oldest = signals.entries().next().value;
      if (signals.size >= 3 && oldest) {
        const [node, running] = oldest;
        running.cancel();
        node.remove();
        signals.delete(node);
      }

      const circle = document.createElement("span");
      circle.className = styles.signal;
      circle.style.left = `${event.clientX - bounds.left}px`;
      circle.style.top = `${event.clientY - bounds.top}px`;
      rippleLayer.append(circle);

      const animation = circle.animate(
        [{ transform: "scale(0)", opacity: 0.8 }, { transform: "scale(1)", opacity: 0 }],
        { duration: 800, easing: "ease-out" },
      );
      signals.set(circle, animation);
      const remove = () => {
        circle.remove();
        signals.delete(circle);
      };
      animation.onfinish = remove;
      animation.oncancel = remove;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      synchronizeVisibility();
    });
    observer.observe(element);
    const stopTrackingX = x.on("change", queueParticles);
    const stopTrackingY = y.on("change", queueParticles);

    element.setAttribute("data-artwork-ready", "");
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", reset);
    element.addEventListener("pointercancel", reset);
    element.addEventListener("click", click);
    document.addEventListener("visibilitychange", synchronizeVisibility);
    desktop.addEventListener("change", synchronizeVisibility);
    reducedMotion.addEventListener("change", synchronizeVisibility);

    return () => {
      observer.disconnect();
      stopTrackingX();
      stopTrackingY();
      reset();
      for (const [circle, animation] of signals) {
        animation.cancel();
        circle.remove();
      }
      signals.clear();
      element.removeAttribute("data-scan-active");
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.removeEventListener("pointercancel", reset);
      element.removeEventListener("click", click);
      document.removeEventListener("visibilitychange", synchronizeVisibility);
      desktop.removeEventListener("change", synchronizeVisibility);
      reducedMotion.removeEventListener("change", synchronizeVisibility);
    };
  }, [pointerX, pointerY, x, y]);

  return (
    <div ref={frame} className={styles.artwork} aria-hidden="true">
      <motion.div className={styles.layer} style={{ x, y }}>
        <div className={styles.imageMask}>
          <div className={styles.rasterReveal}>
            <div className={styles.imageCrop}>{image}</div>
          </div>
          <div className={styles.imageCrop}>{scan}</div>
        </div>
        <div className={styles.particleReveal}>
          <div className={styles.imageCrop}>{particles}</div>
        </div>
      </motion.div>
      <motion.div className={`${styles.layer} ${styles.overlayReveal}`} style={{ x: annotationX, y: annotationY }}>
        {annotations}
      </motion.div>
      <div ref={ripples} className={styles.layer} />
    </div>
  );
}
