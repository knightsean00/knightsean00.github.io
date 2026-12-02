import { Project } from "../types";
import { paragraphs } from "./paragraphs";
import { richText } from "./richText";
import "../common/main.scss";
import "./entries.scss";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function ProjectEntry({ project }: { project: Project }) {
    const { name, year, ongoing, place, tech, url, repo, photo, description } = project;
    return (
        <article className="entry">
            <div className="meta">
                <span>Year<b>{ongoing ? `${year}, ongoing` : year}</b></span>
                {place && <span>Where<b>{place}</b></span>}
                <span>Built with<b>{tech}</b></span>
                <a className="tlink" href={url} {...ext}>Visit ↗</a>
                {repo && <a className="tlink" href={repo} {...ext}>Source ↗</a>}
            </div>
            <div>
                <h3>
                    <a href={url} {...ext}><span className="ttl">{name}</span></a>
                </h3>
                <a className="frame" href={url} aria-label={name} tabIndex={-1} {...ext}>
                    <div>
                        {photo
                            ? <img src={photo} alt={`${name} screenshot`} width={1280} height={720} loading="lazy" />
                            : <div className="ph mono" aria-hidden="true"><span>{name}</span></div>}
                    </div>
                </a>
                {paragraphs(description).map((p, i) => <p key={i}>{richText(p)}</p>)}
            </div>
        </article>
    );
}
