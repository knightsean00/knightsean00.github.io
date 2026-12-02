import "../common/main.scss";
import "./header.scss";

const links = [
    { id: "about", label: "About", href: "/#about" },
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "music", label: "Music", href: "/#music" },
];

export default function Header() {
    return (
        <>
            <span id="top" className="top-anchor" />
            <header className="nav">
                <nav aria-label="Main">
                    <ul className="mono">
                        {links.map(l => (
                            <li key={l.id}>
                                <a href={l.href}>{l.label}</a>
                            </li>
                        ))}
                        <li>
                            <a href="/pdfs/sean-knight-resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    );
}
