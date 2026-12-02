import "../common/main.scss";
import "./footer.scss";

const links = [
    { label: "GitHub", href: "https://github.com/knightsean00/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/knightsean00/" },
    { label: "MuseScore", href: "https://musescore.com/user/35722062" },
    { label: "Resume", href: "/pdfs/sean-knight-resume.pdf" },
    { label: "Email", href: "mailto:knightsean00@gmail.com", external: false },
];

export default function Footer() {
    return (
        <footer className="box dark">
            <div className="wrap">
                <div className="flinks mono">
                    {links.map(({ label, href, external = true }) => (
                        <a
                            key={label}
                            href={href}
                            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                        >
                            {label} <span aria-hidden="true">↗</span>
                        </a>
                    ))}
                </div>
                <div className="fbase mono">
                    <a href="https://github.com/knightsean00/knightsean00.github.io" target="_blank" rel="noopener noreferrer">Source</a>
                    <a href="#top">Back to top ↑</a>
                </div>
            </div>
        </footer>
    );
}
