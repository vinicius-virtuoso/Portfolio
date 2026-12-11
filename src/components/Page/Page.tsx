import Link from "next/link";
import type { ReactNode } from "react";
import { Menubar } from "@/components/Menubar/Menubar";
import styles from "./Page.module.css";

interface Props { title: string; back?: { href: string; label: string }; children: ReactNode }

export function Page({ title, back, children }: Props) {
  return (
    <div className={styles.desk}>
      <Menubar />
      <main className={styles.wrap}>
        {back && <Link className={styles.back} href={back.href}>{back.label}</Link>}
        <div className={styles.window}>
          <div className={styles.tb} aria-hidden="true"><i /><i /><i />{title}</div>
          {children}
        </div>
      </main>
    </div>
  );
}

export const pageStyles = styles;
