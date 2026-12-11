import { useEffect, useState, useSyncExternalStore } from "react";
import styles from "./Typed.module.css";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
}

// remount with a new key to retype a different text
export function Typed({ text, speed = 26 }: { text: string; speed?: number }) {
  const reduce = usePrefersReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setCount((c) => {
        if (c + 1 >= text.length) clearInterval(id);
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [reduce, text, speed]);

  return (
    <p className={styles.typed} aria-label={text}>
      <span aria-hidden="true">{reduce ? text : text.slice(0, count)}</span>
    </p>
  );
}
