import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ComponentProps, KeyboardEvent, PointerEvent, ReactNode } from "react";
import { PortfolioVideo, SiteImage } from "./src/sites/SiteControls";

type ViewProps = {
  title: string;
  pictures?: { src: string; alt: string }[];
  children?: ReactNode;
  index?: number;
  onStep?: (step: number) => void;
  onClose: () => void;
};

// Shows a work over the whole window. Work with several pictures passes onStep,
// so a click or swipe moves to another picture. With one picture, a click closes the view.
// A video goes in as children, so its own controls get the clicks.
export function LargerView({ title, pictures = [], children, index = 0, onStep, onClose }: ViewProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  // While the view is open, the page behind it can't scroll.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    e.stopPropagation();
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowRight" && onStep) onStep(1);
    else if (e.key === "ArrowLeft" && onStep) onStep(-1);
    else if (e.key === "Tab") {
      // Keeps the Tab key inside the view.
      const buttons = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button, video") ?? []);
      const at = buttons.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? buttons.length - 1 : at - 1) : (at + 1) % buttons.length;
      buttons[next]?.focus();
    } else return;
    e.preventDefault();
  };
  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX;
    swiped.current = false;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true;
      onStep?.(dx < 0 ? 1 : -1);
    }
  };
  const onPictureClick = () => {
    if (swiped.current) swiped.current = false;
    else if (onStep) onStep(1);
    else onClose();
  };

  const arrow =
    "flex h-[44px] w-[34px] cursor-pointer items-center justify-center text-[16px] text-[#b0281c] hover:opacity-60";

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "#fffefc", outline: "none" }}
      className="flex flex-col font-['DM_Mono:Light',sans-serif] text-[12px] text-black"
    >
      <div className="flex shrink-0 justify-end px-[12px]">
        <button type="button" onClick={onClose} className="cursor-pointer p-[14px] leading-[normal] text-[#b0281c] hover:opacity-60">
          close
        </button>
      </div>
      {children ? (
        <div className="relative mx-[12px] min-h-0 flex-1">{children}</div>
      ) : (
        <button
          type="button"
          aria-label={onStep ? "Show next picture" : "Close larger view"}
          onClick={onPictureClick}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (startX.current = null)}
          className={`relative mx-[12px] min-h-0 flex-1 touch-pan-y touch-pinch-zoom select-none ${onStep ? "cursor-pointer" : "cursor-zoom-out"}`}
        >
          {pictures.map((picture, i) => (
            <img
              key={i}
              src={picture.src}
              alt={picture.alt}
              aria-hidden={i !== index}
              draggable={false}
              className={`absolute inset-0 size-full object-contain transition-opacity duration-300 motion-reduce:transition-none ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </button>
      )}
      <div className="flex h-[44px] shrink-0 items-center justify-center mb-[env(safe-area-inset-bottom)]">
        {onStep && (
          <>
            <button type="button" aria-label="Previous picture" onClick={() => onStep(-1)} className={arrow}>
              ←
            </button>
            <span aria-live="polite">
              {index + 1}/{pictures.length}
            </span>
            <button type="button" aria-label="Next picture" onClick={() => onStep(1)} className={arrow}>
              →
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

// A picture on the page that opens the larger view when clicked.
export function WorkImage({ alt, className, src }: { alt: string; className: string; src: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <SiteImage alt={alt} className={className} src={src} />
      <button
        type="button"
        aria-label={`Open larger view: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="pointer-events-auto absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-2"
      />
      {open && <LargerView title={alt} pictures={[{ src, alt }]} onClose={() => setOpen(false)} />}
    </>
  );
}

// A silent looping video on the page that opens the larger view, with controls and sound, when clicked.
export function WorkVideo({ className, ...video }: ComponentProps<typeof PortfolioVideo>) {
  const frame = useRef<HTMLDivElement>(null);
  const [openAt, setOpenAt] = useState<number | null>(null);
  const open = openAt !== null;
  return (
    <div ref={frame} className={`relative ${className}`}>
      <PortfolioVideo {...video} className="size-full" controls={false} paused={open} />
      <button
        type="button"
        aria-label={`Open larger view: ${video.title}`}
        aria-haspopup="dialog"
        onClick={() => setOpenAt(frame.current?.querySelector("video")?.currentTime ?? 0)}
        className="absolute inset-0 cursor-zoom-in focus-visible:-outline-offset-2"
      />
      {open && (
        <LargerView title={video.title} onClose={() => setOpenAt(null)}>
          <video
            src={video.src}
            aria-label={video.title}
            onLoadedMetadata={(e) => (e.currentTarget.currentTime = openAt)}
            autoPlay
            loop
            muted
            playsInline
            controls
            className="absolute inset-0 m-auto max-h-full max-w-full"
          />
        </LargerView>
      )}
    </div>
  );
}
