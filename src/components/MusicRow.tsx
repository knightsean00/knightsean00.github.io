import { MusicPiece } from "../types";
import { paragraphs } from "./paragraphs";
import { richText } from "./richText";
import "../common/main.scss";
import "./entries.scss";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function MusicRow({ piece }: { piece: MusicPiece }) {
    const { name, composer, album, year, url, photo, description, links } = piece;
    return (
        <li className="mrow">
            {photo
                ? <img src={photo} alt={`${name} cover art`} width={96} height={96} loading="lazy" />
                : <div className="mph" aria-hidden="true" />}
            <div>
                <div className="staff">
                    <h3><a href={url} {...ext}><span className="ttl">{name}</span></a></h3>
                    <div className="byline">
                        <span>{[composer, album, year].filter(Boolean).join(" · ")}</span>
                        <nav>
                            {links.musescore && <a className="tlink" href={links.musescore} {...ext}>MuseScore</a>}
                            {links.download && <a className="tlink" href={links.download} {...ext}>Download (PDF)</a>}
                        </nav>
                    </div>
                </div>
                {paragraphs(description).map((p, i) => <p key={i}>{richText(p)}</p>)}
            </div>
        </li>
    );
}
