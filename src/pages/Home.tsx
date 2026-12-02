import "../common/main.scss";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Section from "../components/Section";
import Hero from "../components/Hero";
import About from "../components/About";
import ProjectsSection from "../components/ProjectsSection";
import MusicSection from "../components/MusicSection";
import music from "../common/music";
import projects from "../common/projects";

const maxProjects = 4;

export default function Home() {
    return (
        <>
            <Header />
            <Hero />
            <main>
                <Section id="about" theme="light" pair="about" title="About">
                    <About />
                </Section>
                <ProjectsSection items={projects.slice(0, maxProjects)} total={projects.length} moreHref="/projects/" />
                <MusicSection items={music} total={music.length} />
            </main>
            <Footer />
        </>
    );
}
