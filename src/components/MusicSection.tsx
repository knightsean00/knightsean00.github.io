import { MusicPiece } from "../types";
import Section from "./Section";
import MusicRow from "./MusicRow";
import "./entries.scss";

interface Props {
    items: MusicPiece[];
    total: number;
    moreHref?: string;
}

export default function MusicSection({ items, total, moreHref }: Props) {
    return (
        <Section id="music" theme="light" pair="music" title="Music">
            <div className="wrap section-pad">
                <div className="head"><h2>Music</h2><span className="mono">{total} total</span></div>
                <ul className="mlist">
                    {items.map(m => <MusicRow key={m.name} piece={m} />)}
                </ul>
                {moreHref && total > items.length &&
                    <a className="tlink more mono" href={moreHref}>View all music</a>}
            </div>
        </Section>
    );
}
