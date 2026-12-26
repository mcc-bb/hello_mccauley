import { useEffect, useRef, useState } from "react";

// Crayon colors sampled from the queen's dress and the butterflies.
// Each new stroke picks up the next one.
const crayons = ["#e0487f", "#ee7a1a", "#4a62ad", "#eaae12", "#6c9a1e", "#d04133"];
const paper = "#fffefc";
const crayonWidth = 9;

// x is measured from the middle of the page, so drawings stay with the queen when the window resizes.
type Point = { x: number; y: number; width: number };
type Stroke = { color: string; shift: [number, number]; points: Point[] };

// A small crayon in the color the next stroke will use, pointing at its bottom-left corner.
function crayonCursor(color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><g transform="translate(3 29) rotate(45)" stroke="#fffefc" stroke-width="1.2" stroke-linejoin="round"><path fill="${color}" d="M-1.5 0h3l2.7-8h-8.4z"/><path fill="${color}" d="M-5-8H5v-20H-5z"/><path fill="#fffefc" fill-opacity=".45" stroke="none" d="M-4.4-12h8.8v2h-8.8zM-4.4-26h8.8v2h-8.8z"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 3 29, crosshair`;
}

// A repeating tile of waxy specks. Crayon only catches the raised parts of the paper, so the rest stays empty.
function makeGrain(color: string, coverage: number, scale: number) {
  const size = 192;
  const tile = document.createElement("canvas");
  tile.width = tile.height = size * scale;
  const context = tile.getContext("2d")!;
  const image = context.createImageData(tile.width, tile.height);
  const [red, green, blue] = [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));
  const noise = [1, 2.3].map((cell) => {
    const cells = Math.round(size / cell);
    const values = Float32Array.from({ length: cells * cells }, Math.random);
    return (x: number, y: number) => {
      const [u, v] = [(x / tile.width) * cells, (y / tile.height) * cells];
      const [left, top] = [Math.floor(u), Math.floor(v)];
      const [right, bottom] = [(left + 1) % cells, (top + 1) % cells];
      const [a, b] = [u - left, v - top];
      const upper = values[top * cells + left] * (1 - a) + values[top * cells + right] * a;
      const lower = values[bottom * cells + left] * (1 - a) + values[bottom * cells + right] * a;
      return upper * (1 - b) + lower * b;
    };
  });
  for (let y = 0; y < tile.height; y++) {
    for (let x = 0; x < tile.width; x++) {
      const height = noise[0](x, y) * 0.55 + noise[1](x, y) * 0.45;
      const wax = Math.min(1, Math.max(0, (height - (1 - coverage)) * 5));
      image.data.set([red, green, blue, wax * 225], (y * tile.width + x) * 4);
    }
  }
  context.putImageData(image, 0, 0);
  return tile;
}

export default function HomeScribble() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const clearRef = useRef(() => {});
  const [hasDrawing, setHasDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const page = canvas.parentElement!;
    const context = canvas.getContext("2d")!;
    const grains = new Map<string, [CanvasPattern, CanvasPattern]>();
    let strokes: Stroke[] = [];
    let current: Stroke | undefined;
    let pointer: number | undefined;
    let nextCrayon = 0;
    let scale = 1;

    // The crayon's soft edge leaves fewer specks than its middle.
    const grainFor = (color: string) => {
      let grain = grains.get(color);
      if (!grain) {
        const pattern = (coverage: number) => context.createPattern(makeGrain(color, coverage, scale), "repeat")!;
        grain = [pattern(0.45), pattern(0.6)];
        grains.set(color, grain);
      }
      return grain;
    };

    // Draws the piece of a stroke that ends at points[index], curving through the points before it.
    const drawPiece = ({ color, shift, points }: Stroke, index: number, last = false) => {
      const middle = canvas.width / scale / 2;
      const point = points[index];
      const previous = points[index - 1] ?? point;
      const earlier = points[index - 2] ?? previous;
      grainFor(color).forEach((grain, layer) => {
        grain.setTransform(new DOMMatrix([1 / scale, 0, 0, 1 / scale, ...shift]));
        context.strokeStyle = grain;
        context.lineWidth = point.width * (layer ? 0.7 : 1);
        context.beginPath();
        context.moveTo(middle + (earlier.x + previous.x) / 2, (earlier.y + previous.y) / 2);
        context.quadraticCurveTo(middle + previous.x, previous.y, middle + (previous.x + point.x) / 2, (previous.y + point.y) / 2);
        if (last) context.lineTo(middle + point.x, point.y);
        context.stroke();
      });
    };

    const redraw = () => {
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.lineCap = context.lineJoin = "round";
      strokes.forEach((stroke) => stroke.points.forEach((_, index) => drawPiece(stroke, index, stroke !== current && index === stroke.points.length - 1)));
    };

    const resize = () => {
      const nextScale = Math.min(2, Math.ceil(window.devicePixelRatio || 1));
      if (nextScale !== scale) grains.clear();
      scale = nextScale;
      canvas.width = canvas.clientWidth * scale;
      canvas.height = canvas.clientHeight * scale;
      redraw();
      // When the queen fits on the screen, a finger draws in any direction.
      // When she doesn't, up and down still scrolls the page and sideways draws.
      const queen = page.querySelector('img[alt]:not([alt=""])');
      const fits = queen && queen.getBoundingClientRect().bottom + window.scrollY <= window.innerHeight;
      page.style.touchAction = fits ? "pinch-zoom" : "pan-y pinch-zoom";
    };

    const addPoint = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const { points } = current!;
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top;
      const previous = points[points.length - 1];
      const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : 0;
      if (previous && distance < 2) return;
      // Fast lines come out a little thinner, and the width wobbles like a hand pressing down.
      const target = crayonWidth * (1.1 - Math.min(distance, 60) / 200) + (Math.random() - 0.5) * 1.6;
      points.push({ x, y, width: previous ? previous.width * 0.7 + target * 0.3 : crayonWidth });
      if (previous) drawPiece(current!, points.length - 1);
    };

    const start = (event: PointerEvent) => {
      if (current || event.button !== 0 || !event.isPrimary || (event.target as Element).closest("a, button")) return;
      pointer = event.pointerId;
      page.setPointerCapture(pointer);
      page.style.setProperty("user-select", "none");
      page.style.setProperty("-webkit-user-select", "none");
      current = { color: crayons[nextCrayon], shift: [Math.random() * 192, Math.random() * 192], points: [] };
      strokes.push(current);
      addPoint(event);
    };

    const move = (event: PointerEvent) => {
      if (!current || event.pointerId !== pointer) return;
      const steps = event.getCoalescedEvents?.() ?? [];
      (steps.length ? steps : [event]).forEach(addPoint);
    };

    const stop = (event: PointerEvent) => {
      if (!current || event.pointerId !== pointer) return;
      const stroke = current;
      current = undefined;
      page.style.removeProperty("user-select");
      page.style.removeProperty("-webkit-user-select");
      if (event.type === "pointercancel") {
        // The finger turned out to be scrolling or zooming, so take that mark back.
        strokes.pop();
        redraw();
        return;
      }
      // A click or tap without moving leaves a dot.
      if (stroke.points.length === 1) stroke.points.push({ ...stroke.points[0], x: stroke.points[0].x + 0.5 });
      drawPiece(stroke, stroke.points.length - 1, true);
      nextCrayon = (nextCrayon + 1) % crayons.length;
      page.style.cursor = crayonCursor(crayons[nextCrayon]);
      setHasDrawing(true);
    };

    clearRef.current = () => {
      strokes = [];
      redraw();
      setHasDrawing(false);
    };

    page.style.cursor = crayonCursor(crayons[nextCrayon]);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    page.addEventListener("pointerdown", start);
    page.addEventListener("pointermove", move);
    page.addEventListener("pointerup", stop);
    page.addEventListener("pointercancel", stop);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      page.removeEventListener("pointerdown", start);
      page.removeEventListener("pointermove", move);
      page.removeEventListener("pointerup", stop);
      page.removeEventListener("pointercancel", stop);
      page.style.cursor = page.style.touchAction = "";
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute left-0 top-0 w-full" style={{ height: "max(100%, 100dvh)", background: paper }} />
      {hasDrawing && (
        <button
          type="button"
          onClick={() => clearRef.current()}
          className="fixed bottom-[20px] right-[28px] z-10 cursor-pointer font-['DM_Mono:Regular',sans-serif] text-[15px] leading-[normal] text-[#ff6659] transition-colors duration-300 ease-out before:absolute before:-inset-3 hover:text-[#b0281c] focus-visible:text-[#b0281c]"
        >
          clear
        </button>
      )}
    </>
  );
}
