import type { FixedId } from "@/lib/windows";
import { DocIcon, FolderIcon, ImageIcon, MailIcon } from "@/components/icons";
import styles from "./DesktopIcons.module.css";

const ICONS: { id: FixedId; label: string; Icon: () => React.JSX.Element; tone: string }[] = [
  { id: "projetos", label: "projetos", Icon: FolderIcon, tone: "#e8b84a" },
  { id: "cv", label: "curriculo.pdf", Icon: DocIcon, tone: "#e2725b" },
  { id: "contato", label: "contato", Icon: MailIcon, tone: "#7fd8a8" },
  { id: "eu", label: "eu.jpg", Icon: ImageIcon, tone: "#8fb8de" },
];

export function DesktopIcons({ onOpen }: { onOpen: (id: FixedId) => void }) {
  return (
    <nav className={styles.icons} aria-label="Área de trabalho">
      {ICONS.map(({ id, label, Icon, tone }) => (
        <button key={id} className={styles.icon} onClick={() => onOpen(id)}>
          <span className={styles.ic} style={{ color: tone }}><Icon /></span>
          {label}
        </button>
      ))}
    </nav>
  );
}
