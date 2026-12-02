import { useEffect } from "react";

// One passive scroll/resize listener shared by every subscriber, batched per animation frame
const subscribers = new Set<() => void>();
let queued = false;

function run() {
    queued = false;
    subscribers.forEach(fn => fn());
}

function schedule() {
    if (!queued) {
        queued = true;
        requestAnimationFrame(run);
    }
}

function subscribe(fn: () => void): () => void {
    if (subscribers.size === 0) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
    }
    subscribers.add(fn);
    return () => {
        subscribers.delete(fn);
        if (subscribers.size === 0) {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        }
    };
}

// Calls fn once on mount, then on every scroll/resize frame
export default function useScrollFrame(fn: () => void) {
    useEffect(() => {
        fn();
        return subscribe(fn);
    }, [fn]);
}
