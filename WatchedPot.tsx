import { PortfolioVideo } from "./src/sites/SiteControls";
import video from "./watched-pot.mp4";

export default function WatchedPot({ compactPreview = false }: { compactPreview?: boolean }) {
  return (
    <div className={compactPreview ? "pl-[43px] pr-[50px]" : ""}>
      <article
        className={compactPreview ? "mx-auto grid w-[min(100%,calc(50%+440.5px))] max-w-[1160px] gap-[15px] pt-[28px] pb-5" : "mx-auto max-w-[367px] pb-[10px]"}
      >
        <h2
          className={`text-left font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] text-[13px] text-black tracking-[0.09em] ${compactPreview ? "" : "px-[16px] py-[18px]"}`}
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        >
          a watched pot never boils
        </h2>
        <div
          className={`overflow-hidden rounded-lg border border-[#e6cfc9] ${compactPreview ? "" : "mx-3 w-[324px] max-w-[calc(100%-24px)]"}`}
        >
          <div
            className={`flex items-center bg-[#f9eee9] text-[#793a32] ${compactPreview ? "h-6 px-2" : "h-[17px] px-3 py-2"}`}
          >
            <span aria-hidden="true" className="flex shrink-0 gap-1">
              <span className="size-1.5 rounded-full bg-current" />
              <span className="size-1.5 rounded-full bg-current" />
              <span className="size-1.5 rounded-full bg-current" />
            </span>
          </div>
          <PortfolioVideo
            src={video}
            title="A pot sits still while it is observed. Once it is unobserved, vines, flowers and colored squares grow out of it."
            className="aspect-[1600/998] w-full"
            name="a watched pot never boils"
            nodeId="watched-pot"
          />
        </div>
        <div
          className={`font-['DM_Mono:Light',sans-serif] text-[12px] leading-[normal] text-black ${compactPreview ? "" : "mt-3 px-[16px]"}`}
        >
          <p>2026 {"//"} interactive animation (p5.js, webcam)</p>
          <p className="mt-3">
            a pot that boils over into vines, flowers and squares, but only while no one is watching. it uses your
            webcam to tell.
          </p>
          <a
            href="https://editor.p5js.org/mcc_bb/full/L6pHmoXY9"
            className="inline-flex min-h-11 items-center gap-1.5 font-['DM_Mono:Regular',monospace] text-xs text-[#a13a31] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            watch the pot <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>
  );
}
