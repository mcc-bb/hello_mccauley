import { useEffect, useRef, useState } from "react";

// Crayon colors sampled from the queen's dress and the butterflies.
// The line moves on to the next one after every `colorLength` pixels.
const crayons = ["#e0487f", "#ee7a1a", "#4a62ad", "#eaae12", "#6c9a1e", "#d04133"];
const paper = "#fffefc";
const crayonWidth = 9;
const colorLength = 1500;

// x is measured from the middle of the page, so drawings stay with the queen when the window resizes.
type Point = { x: number; y: number; width: number };
type Stroke = { color: string; shift: [number, number]; points: Point[] };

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
    let drawn = 0;
    let colorDrawn = 0;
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

    const startStroke = (points: Point[] = []) => {
      current = { color: crayons[nextCrayon], shift: [Math.random() * 192, Math.random() * 192], points };
      strokes.push(current);
      nextCrayon = (nextCrayon + 1) % crayons.length;
      colorDrawn = 0;
    };

    const endStroke = () => {
      if (!current) return;
      const { points } = current;
      // A tap without moving leaves a dot.
      if (points.length === 1) points.push({ ...points[0], x: points[0].x + 0.5 });
      drawPiece(current, points.length - 1, true);
      current = undefined;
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
      const point = { x, y, width: previous ? previous.width * 0.7 + target * 0.3 : crayonWidth };
      points.push(point);
      if (!previous) return;
      drawPiece(current!, points.length - 1);
      drawn += distance;
      colorDrawn += distance;
      if (drawn > 150) setHasDrawing(true);
      if (colorDrawn > colorLength) {
        endStroke();
        startStroke([point]);
      }
    };

    // A finger draws while it touches the page. A mouse draws whenever it moves, with no click.
    const press = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || !event.isPrimary || (event.target as Element).closest("a, button")) return;
      endStroke();
      startStroke();
      addPoint(event);
    };

    const move = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      if (event.pointerType === "mouse") {
        if ((event.target as Element).closest("button")) return endStroke();
        if (!current) startStroke();
      }
      if (!current) return;
      const steps = event.getCoalescedEvents?.() ?? [];
      (steps.length ? steps : [event]).forEach(addPoint);
    };

    const lift = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || !event.isPrimary) return;
      endStroke();
      setHasDrawing(strokes.length > 0);
    };

    // The finger turned out to be scrolling or zooming, so take that mark back.
    const cancel = (event: PointerEvent) => {
      if (!current || !event.isPrimary) return;
      strokes = strokes.filter((stroke) => stroke !== current);
      current = undefined;
      redraw();
    };

    clearRef.current = () => {
      strokes = [];
      current = undefined;
      drawn = 0;
      redraw();
      setHasDrawing(false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    page.addEventListener("pointerdown", press);
    page.addEventListener("pointermove", move);
    page.addEventListener("pointerup", lift);
    page.addEventListener("pointercancel", cancel);
    page.addEventListener("pointerleave", endStroke);
    page.style.setProperty("user-select", "none");
    page.style.setProperty("-webkit-user-select", "none");

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      page.removeEventListener("pointerdown", press);
      page.removeEventListener("pointermove", move);
      page.removeEventListener("pointerup", lift);
      page.removeEventListener("pointercancel", cancel);
      page.removeEventListener("pointerleave", endStroke);
      page.style.removeProperty("user-select");
      page.style.removeProperty("-webkit-user-select");
      page.style.touchAction = "";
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
