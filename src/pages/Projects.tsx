import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectsSection from "../components/ProjectsSection";
import projects from "../common/projects";
import "../common/main.scss";

export default function Projects() {
    return (
        <>
            <Header />
            <main className="page-top">
                <ProjectsSection items={projects} total={projects.length} />
            </main>
            <Footer />
        </>
    );
}
