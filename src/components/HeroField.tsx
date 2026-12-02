import { useEffect, useRef } from "react";
import { createField } from "./heroField";

export default function HeroField() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const hero = canvas?.parentElement;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !hero || !ctx) return;

        const field = createField(ctx);
        const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = true;
        let running = false;
        let raf = 0;

        const loop = (now: number) => {
            if (!running) return;
            field.draw(now);
            raf = requestAnimationFrame(loop);
        };
        const update = () => {
            const should = visible && !reduceQuery.matches && !document.hidden;
            if (should && !running) {
                running = true;
                raf = requestAnimationFrame(loop);
            } else if (!should && running) {
                running = false;
                cancelAnimationFrame(raf);
            }
        };
        const resize = () => {
            const r = hero.getBoundingClientRect();
            field.resize(r.width, r.height, Math.min(2, window.devicePixelRatio || 1));
            field.draw(performance.now());
        };
        const onMove = (e: PointerEvent) => {
            const r = hero.getBoundingClientRect();
            field.pointer(e.clientX - r.left, e.clientY - r.top);
        };
        const onLeave = () => field.release();
        const onIntersect = (entries: IntersectionObserverEntry[]) => {
            visible = entries[0].isIntersecting;
            update();
        };

        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        document.addEventListener("visibilitychange", update);
        reduceQuery.addEventListener("change", update);
        const ro = new ResizeObserver(resize);
        ro.observe(hero);
        const io = new IntersectionObserver(onIntersect);
        io.observe(hero);
        resize();
        update();

        return () => {
            running = false;
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            hero.removeEventListener("pointermove", onMove);
            hero.removeEventListener("pointerleave", onLeave);
            document.removeEventListener("visibilitychange", update);
            reduceQuery.removeEventListener("change", update);
        };
    }, []);

    return <canvas ref={ref} className="hero-field" aria-hidden="true" />;
}
