import { Project } from "../types";
import Section from "./Section";
import ProjectEntry from "./ProjectEntry";
import "./entries.scss";

interface Props {
    items: Project[];
    total: number;
    moreHref?: string;
}

export default function ProjectsSection({ items, total, moreHref }: Props) {
    return (
        <Section id="projects" theme="dark" pair="projects" title="Projects">
            <div className="wrap section-pad">
                <div className="head"><h2>Projects</h2><span className="mono">{total} total</span></div>
                <div className="entries">
                    {items.map(p => <ProjectEntry key={p.name} project={p} />)}
                </div>
                {moreHref && total > items.length &&
                    <a className="tlink more mono" href={moreHref}>View all projects</a>}
            </div>
        </Section>
    );
}
