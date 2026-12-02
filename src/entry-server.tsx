// SSR rule: pages and components must not touch window, document or localStorage
// during render or in constructors. Use componentDidMount / useEffect instead.
import { renderToString } from "react-dom/server";
import { StrictMode } from "react";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Music from "./pages/Music";
import NotFound from "./pages/NotFound";

export type PageName = "home" | "projects" | "music" | "404";

const pages = { home: Home, projects: Projects, music: Music, "404": NotFound };

export function render(page: PageName): string {
    const Page = pages[page];
    return renderToString(
        <StrictMode>
            <Page />
        </StrictMode>
    );
}
