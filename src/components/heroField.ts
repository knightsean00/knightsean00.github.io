import { contours as d3Contours } from "d3-contour";

const CELL = 8;
const PALETTE = ["#FF8484", "#FF9F1C", "#2ecc71", "#3498db", "#9b59b6"];
const THRESHOLDS = Array.from({ length: 12 }, (_, k) => (k + 1) * 0.09);

interface Blob {
    cx: number; cy: number; ax: number; ay: number;
    fx: number; fy: number; px: number; py: number; s: number; w: number;
}

export interface Field {
    resize(width: number, height: number, dpr: number): void;
    draw(now: number): void;
    pointer(x: number, y: number): void;
    release(): void;
}

// Seeded so the hills start in the same places every load
function lcg(seed: number): () => number {
    let s = seed >>> 0;
    return () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
    };
}

function makeBlobs(): Blob[] {
    const rnd = lcg(7);
    return Array.from({ length: 11 }, () => ({
        cx: 0.1 + rnd() * 0.8, cy: 0.15 + rnd() * 0.7,
        ax: 0.22 + rnd() * 0.25, ay: 0.22 + rnd() * 0.25,
        fx: 0.03 + rnd() * 0.0375, fy: 0.0251 + rnd() * 0.0375,
        px: rnd() * 6.28, py: rnd() * 6.28,
        s: 0.059 + rnd() * 0.071, w: 0.8 + rnd() * 0.6,
    }));
}

export function createField(ctx: CanvasRenderingContext2D): Field {
    const blobs = makeBlobs();
    const contour = d3Contours().thresholds(THRESHOLDS);
    const mouse = { x: -1, y: -1, tx: -1, ty: -1, w: 0, tw: 0 };
    let W = 1, H = 1, gw = 0, gh = 0, dpr = 1;
    let values = new Float64Array(0);

    function resize(width: number, height: number, ratio: number) {
        W = Math.max(1, width);
        H = Math.max(1, height);
        dpr = ratio;
        ctx.canvas.width = Math.round(W * dpr);
        ctx.canvas.height = Math.round(H * dpr);
        gw = Math.ceil(W / CELL) + 1;
        gh = Math.ceil(H / CELL) + 1;
        values = new Float64Array(gw * gh);
        contour.size([gw, gh]);
    }

    function pointer(x: number, y: number) {
        mouse.tx = x / CELL;
        mouse.ty = y / CELL;
        mouse.tw = 0.9;
        if (mouse.x < 0) {
            mouse.x = mouse.tx;
            mouse.y = mouse.ty;
        }
    }

    function release() {
        mouse.tw = 0;
    }

    function draw(now: number) {
        if (!gw) return;
        const t = now / 1000;
        const m = Math.min(gw, gh);
        const pts = blobs.map((b) => [
            (b.cx + b.ax * Math.sin(6.283 * b.fx * t + b.px)) * gw,
            (b.cy + b.ay * Math.cos(6.283 * b.fy * t + b.py)) * gh,
            b.s * m,
            b.w,
        ]);
        mouse.x += (mouse.tx - mouse.x) * 0.06;
        mouse.y += (mouse.ty - mouse.y) * 0.06;
        mouse.w += (mouse.tw - mouse.w) * 0.05;
        if (mouse.w > 0.01) pts.push([mouse.x, mouse.y, 0.1 * m, mouse.w]);

        // Gaussians are negligible past 3 sigma, so only visit each blob's bounding box
        values.fill(0);
        for (const [px, py, s, w] of pts) {
            const r = 3 * s;
            const i0 = Math.max(0, Math.floor(px - r)), i1 = Math.min(gw - 1, Math.ceil(px + r));
            const j0 = Math.max(0, Math.floor(py - r)), j1 = Math.min(gh - 1, Math.ceil(py + r));
            for (let j = j0; j <= j1; j++) {
                for (let i = i0; i <= i1; i++) {
                    const dx = i - px, dy = j - py;
                    values[j * gw + i] += w * Math.exp(-(dx * dx + dy * dy) / (2 * s * s));
                }
            }
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const g = ctx.createLinearGradient(0, H, W, 0);
        PALETTE.forEach((c, i) => g.addColorStop(i / (PALETTE.length - 1), c));
        ctx.fillStyle = g;
        ctx.strokeStyle = g;
        ctx.lineJoin = "round";
        ctx.lineWidth = 1;

        contour(values as unknown as number[]).forEach((c, i) => {
            ctx.beginPath();
            for (const polygon of c.coordinates) {
                for (const ring of polygon) {
                    ring.forEach(([x, y], n) => {
                        if (n === 0) ctx.moveTo(x * CELL, y * CELL);
                        else ctx.lineTo(x * CELL, y * CELL);
                    });
                    ctx.closePath();
                }
            }
            ctx.globalAlpha = 0.055;
            ctx.fill("evenodd");
            ctx.globalAlpha = 0.18 + i * 0.03;
            ctx.stroke();
        });
        ctx.globalAlpha = 1;
    }

    return { resize, draw, pointer, release };
}
