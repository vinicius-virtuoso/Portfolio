import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type PointerEvent, type KeyboardEvent } from "react";
import type { Win } from "@/lib/windows";
import styles from "./Window.module.css";

interface Props {
  win: Win;
  title: string;
  closable: boolean;
  height?: number;
  autoFocus?: boolean;
  className?: string;
  onFocus: () => void;
  onClose: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
}

const CLOSE_MS = 150;

export function Window({ win, title, closable, height, autoFocus, className = "", onFocus, onClose, onMove, children }: Props) {
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"opening" | "open" | "closing">("opening");
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setState("open")));
    if (autoFocus) ref.current?.focus({ preventScroll: true });
    return () => cancelAnimationFrame(id);
  }, [autoFocus]);

  // give focus back to where it came from when a focused window goes away
  useLayoutEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const node = ref.current;
    return () => {
      if (!node?.contains(document.activeElement)) return;
      const back = opener?.isConnected && !node.contains(opener) ? opener : [...document.querySelectorAll<HTMLElement>("[role=dialog]")]
        .filter((d) => d !== node)
        .sort((x, y) => Number(y.style.zIndex) - Number(x.style.zIndex))[0];
      back?.focus({ preventScroll: true });
    };
  }, []);

  const close = () => {
    if (!closable || state === "closing") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    setState("closing");
    setTimeout(onClose, CLOSE_MS);
  };

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button") || e.button !== 0) return;
    onFocus();
    const bar = e.currentTarget;
    bar.setPointerCapture(e.pointerId);
    const dx = e.clientX - win.x;
    const dy = e.clientY - win.y;
    setDragging(true);
    const move = (ev: globalThis.PointerEvent) => onMove(ev.clientX - dx, ev.clientY - dy);
    const end = () => {
      setDragging(false);
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("pointerup", end);
      bar.removeEventListener("pointercancel", end);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && closable) {
      e.stopPropagation();
      close();
    }
  };

  return (
    <section
      ref={ref}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={`${styles.win} ${styles[state]} ${dragging ? styles.drag : ""} ${className}`}
      style={{ left: win.x, top: win.y, width: win.w, height, zIndex: win.z }}
      onPointerDown={onFocus}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
    >
      <div className={styles.tb} onPointerDown={startDrag}>
        <span className={styles.dots}>
          {closable ? (
            <button className={styles.close} aria-label={`Fechar ${title}`} onClick={close}><span aria-hidden="true">×</span></button>
          ) : (
            <i className={styles.dotRed} aria-hidden="true" />
          )}
          <i className={styles.dotYellow} aria-hidden="true" />
          <i className={styles.dotGreen} aria-hidden="true" />
        </span>
        <h2 className={styles.title} id={titleId}>{title}</h2>
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
