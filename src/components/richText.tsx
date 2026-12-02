import type { ReactNode } from "react";

const LINK = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

export const richText = (text: string): ReactNode[] => {
    const out: ReactNode[] = [];
    let last = 0;
    for (const m of text.matchAll(LINK)) {
        if (m.index > last) out.push(text.slice(last, m.index));
        out.push(
            <a key={m.index} className="tlink" href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        );
        last = m.index + m[0].length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
};
