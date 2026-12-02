import { useCallback, useRef } from "react";
import "../common/main.scss";
import useScrollFrame from "./useScrollFrame";

interface Props {
    id: string;
    theme: "dark" | "light";
    pair?: "about" | "projects" | "music";
    title?: string;
    className?: string;
    children: React.ReactNode;
}

// 0 until the section top reaches viewport centre, 1 once its midpoint does, then stays 1
export function sectionProgress(top: number, height: number, viewport: number): number {
    const p = (viewport / 2 - top) / Math.max(1, height / 2);
    return Math.max(0, Math.min(1, p));
}

export default function Section({ id, theme, pair, title, className, children }: Props) {
    const ref = useRef<HTMLElement>(null);

    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--p", sectionProgress(rect.top, rect.height, window.innerHeight).toFixed(4));
    }, []);

    useScrollFrame(update);

    return (
        <section
            ref={ref}
            id={id}
            className={["box", theme, className].filter(Boolean).join(" ")}
            data-pair={pair}
            aria-label={title}
        >
            {title && (
                <div className="vt" aria-hidden="true">
                    <a href={`#${id}`} tabIndex={-1}>{title}</a>
                </div>
            )}
            {children}
        </section>
    );
}
