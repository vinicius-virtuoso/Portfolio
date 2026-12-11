import Image from "next/image";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import {
  afterPop, clampAll, closeWin, emptyDesk, focusWin, moveWin, openWin, parseAbrir, projectUrl, topProject,
  type Desk, type FixedId, type Viewport, type WinId,
} from "@/lib/windows";
import { emailFromMailto, type Personal, type Project, type ProjectSummary } from "@/lib/content";
import { Menubar } from "@/components/Menubar/Menubar";
import { DesktopIcons } from "@/components/DesktopIcons/DesktopIcons";
import { Window } from "@/components/Window/Window";
import { Readme, CV_URL } from "@/components/Readme/Readme";
import { NoImage, ProjectReadme } from "@/components/ProjectReadme/ProjectReadme";
import btn from "@/components/Button/Button.module.css";
import styles from "./Desktop.module.css";

type Action =
  | { type: "open"; id: WinId; x: number; y: number; w: number }
  | { type: "focus" | "close"; id: WinId }
  | { type: "move"; id: WinId; x: number; y: number; vp: Viewport }
  | { type: "clamp"; vp: Viewport };

function reducer(d: Desk, a: Action): Desk {
  switch (a.type) {
    case "open": return openWin(d, a.id, a.x, a.y, a.w);
    case "focus": return focusWin(d, a.id);
    case "close": return closeWin(d, a.id);
    case "move": return moveWin(d, a.id, a.x, a.y, a.vp);
    case "clamp": return clampAll(d, a.vp);
  }
}

const README_W = 820;
const slugFromPath = (path: string) => path.match(/^\/projects\/([^/]+)\/?$/)?.[1] ?? null;

function layout(id: WinId, vp: Viewport, n = 0): { x: number; y: number; w: number } {
  const readmeX = Math.max(24, (vp.w - README_W) / 2 - 60);
  if (id === "readme") return { x: readmeX, y: 54, w: Math.min(README_W, vp.w - 140) };
  if (id.startsWith("p:")) {
    const w = Math.min(520, vp.w - 80);
    return { x: Math.max(40, vp.w - w - 130 - n * 26), y: 60 + n * 26, w };
  }
  switch (id) {
    case "projetos": return { x: 120, y: 110, w: 440 };
    case "sobre": return { x: 80, y: 160, w: 420 };
    case "contato": return { x: vp.w - 560, y: 300, w: 360 };
    case "cv": return { x: vp.w - 470, y: 180, w: 280 };
    case "eu": return { x: vp.w - 330, y: 120, w: 200 };
  }
  // decorative screenshots: one top-right, one bottom-left
  return n === 0 ? { x: vp.w - 470, y: 70, w: 330 } : { x: 40, y: vp.h - 300, w: 300 };
}

interface Props { personal: Personal; featured: ProjectSummary[]; details: Project[] }

export function Desktop({ personal, featured, details }: Props) {
  const [desk, dispatch] = useReducer(reducer, emptyDesk);
  const [vp, setVp] = useState<Viewport | null>(null);
  const deskRef = useRef(desk);
  const vpRef = useRef<Viewport>({ w: 1280, h: 800 });
  useEffect(() => { deskRef.current = desk; }, [desk]);

  const open = useCallback((id: WinId) => {
    const n = deskRef.current.wins.filter((w) => w.id.startsWith("p:")).length;
    const pos = layout(id, vpRef.current, n);
    dispatch({ type: "open", id, ...pos });
  }, []);

  const openProject = useCallback((slug: string) => {
    const id: WinId = `p:${slug}`;
    const already = deskRef.current.wins.some((w) => w.id === id);
    open(id);
    if (already) history.replaceState({ win: id }, "", projectUrl(slug));
    else history.pushState({ win: id }, "", projectUrl(slug));
  }, [open]);

  const closingRef = useRef<WinId | null>(null);
  const close = useCallback((id: WinId) => {
    // every project close consumes one history entry, so Back never revives it
    if (id.startsWith("p:") && String(history.state?.win ?? "").startsWith("p:")) {
      closingRef.current = id;
      history.back();
      return;
    }
    dispatch({ type: "close", id });
    if (id.startsWith("p:")) {
      const next = topProject(closeWin(deskRef.current, id));
      history.replaceState(next ? { win: `p:${next}` } : history.state, "", next ? projectUrl(next) : "/");
    }
  }, []);

  const focus = useCallback((id: WinId) => {
    const d = deskRef.current;
    if (d.wins.find((w) => w.id === id)?.z === d.topZ) return;
    dispatch({ type: "focus", id });
    // the URL follows the project window in front
    if (id.startsWith("p:")) history.replaceState({ win: id }, "", projectUrl(id.slice(2)));
  }, []);

  // viewport + boot sequence
  useEffect(() => {
    const measure = () => {
      const v = { w: window.innerWidth, h: window.innerHeight };
      vpRef.current = v;
      setVp(v);
      dispatch({ type: "clamp", vp: v });
    };
    measure();
    window.addEventListener("resize", measure);

    const abrir = parseAbrir(new URLSearchParams(location.search).get("abrir"));
    const shots = [featured[0], featured[2]].filter(Boolean);
    const timers = [
      ...shots.map((p, i) => setTimeout(() => {
        dispatch({ type: "open", id: `s:${p.slug}`, ...layout(`s:${p.slug}`, vpRef.current, i) });
      }, i * 120)),
      setTimeout(() => {
        open("readme");
        if (abrir && abrir !== "readme") open(abrir);
      }, shots.length * 120 + 20),
    ];
    return () => { window.removeEventListener("resize", measure); timers.forEach(clearTimeout); };
  }, [featured, open]);

  // browser Back/Forward: follow the URL
  useEffect(() => {
    const onPop = () => {
      const r = afterPop(deskRef.current, slugFromPath(location.pathname), closingRef.current);
      closingRef.current = null;
      r.close.forEach((id) => dispatch({ type: "close", id }));
      if (r.open) open(r.open);
      if (r.url) {
        const next = slugFromPath(r.url);
        history.replaceState(next ? { win: `p:${next}` } : history.state?.win ? null : history.state, "", r.url); // keep Next's own state on "/"
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [open]);

  const email = emailFromMailto(personal.socials.email);
  const bySlug = new Map(details.map((p) => [p.slug, p]));

  function render(id: WinId): { title: string; body: React.ReactNode; className?: string } | null {
    if (id === "readme") return { title: "README.md", body: <Readme personal={personal} projects={featured} onOpen={(f) => open(f)} onOpenProject={openProject} /> };
    if (id.startsWith("p:")) {
      const p = bySlug.get(id.slice(2));
      return p ? { title: `projetos/${p.slug}/README.md`, body: <ProjectReadme project={p} /> } : null;
    }
    if (id.startsWith("s:")) {
      const p = bySlug.get(id.slice(2));
      if (!p) return null;
      return {
        title: `${p.slug}.png`,
        body: p.projectImage ? <Image className={styles.shot} src={p.projectImage.url} alt="" width={660} height={412} /> : <NoImage />,
      };
    }
    switch (id as FixedId) {
      case "projetos":
        return {
          title: "projetos/",
          body: (
            <div className={styles.grid}>
              {details.map((p) => (
                <button key={p.slug} className={styles.thumb} onClick={() => openProject(p.slug)}>
                  {p.projectImage ? <Image src={p.projectImage.url} alt="" width={400} height={250} /> : <NoImage />}
                  <span>📁 {p.slug}</span>
                </button>
              ))}
            </div>
          ),
        };
      case "sobre":
        return { title: "sobre.md", body: <div className={styles.pad}><p className={styles.hello}>Oi! 👋</p><p className={styles.text}>{personal.description}</p></div> };
      case "contato":
        return {
          title: "contato.txt",
          body: (
            <div className={`${styles.pad} ${styles.text}`}>
              <p>Bora conversar!</p>
              <p className={styles.links}>
                {email && <>✉ <a className="ul" href={`mailto:${email}`}>{email}</a><br /></>}
                ↗ <a className="ul" href={personal.socials.linkedIn} target="_blank" rel="noopener">LinkedIn</a><br />
                ↗ <a className="ul" href={personal.socials.github} target="_blank" rel="noopener">GitHub</a>
              </p>
            </div>
          ),
        };
      case "cv":
        return {
          title: "curriculo.pdf",
          body: <div className={`${styles.pad} ${styles.center}`}><p className={styles.text}>curriculo-vinicius-virtuoso.pdf</p><a className={`${btn.btn} ${btn.primary}`} href={CV_URL} download>baixar PDF</a></div>,
        };
      case "eu":
        return { title: "eu.jpg", body: <Image className={styles.photo} src={personal.personalImage.url} alt={`Foto de ${personal.title}`} width={400} height={533} /> };
    }
    return null;
  }

  return (
    <div className={styles.desk}>
      <Menubar onOpen={(id) => open(id)} />
      <DesktopIcons onOpen={(id) => open(id)} />
      <p className={styles.note} aria-hidden="true">lembrete: me contratar 🙂</p>
      {vp && desk.wins.map((win) => {
        const r = render(win.id);
        if (!r) return null;
        const closable = win.id !== "readme";
        return (
          <Window
            key={win.id}
            win={win}
            title={r.title}
            closable={closable}
            height={win.id === "readme" ? Math.min(600, vp.h - 90) : undefined}
            autoFocus={win.id !== "readme" && !win.id.startsWith("s:")}
            onFocus={() => focus(win.id)}
            onClose={() => close(win.id)}
            onMove={(x, y) => dispatch({ type: "move", id: win.id, x, y, vp: vpRef.current })}
          >
            {r.body}
          </Window>
        );
      })}
    </div>
  );
}
