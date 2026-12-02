import { StrictMode, type ComponentType } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

export default function mount(Page: ComponentType) {
    const root = document.getElementById("root") as HTMLElement;
    const app = (
        <StrictMode>
            <Page />
        </StrictMode>
    );
    // Dev server serves an empty root; built pages are prerendered
    if (root.hasChildNodes()) {
        hydrateRoot(root, app);
    } else {
        createRoot(root).render(app);
    }
}
