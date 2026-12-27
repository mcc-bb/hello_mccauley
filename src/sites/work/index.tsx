import AppleBookCarousel from "./AppleBookCarousel";
import SusanKareCarousel from "../../../HelloSusanKareSpread3";
import { WorkImage } from "../../../LargerView";
import WatchedPot from "../../../WatchedPot";

import { useActiveBreakpoint } from "./breakpoint";
import { NavLinks, PortfolioVideo, SiteImage, returnToTop } from "../SiteControls";
import imgHaikuCover from "../../../haiku-anthology-cover-2.png";
import imgHorsesCover from "../../../horses-have-faces-cover.jpg";
const imgPinkButterfly1 = "/assets/94da57e83009c760d414bca5deb93c62be779d96.png";
const imgUntitled21 = "/assets/da934278f7e9e7153679731fa74ebaf412490c70.png";
const imgBlueButterfly1 = "/assets/da6c72b52a0d40b21bb5962a3612c4d02a969944.png";
const imgGreenButterfly1 = "/assets/2b90a19abf5de93eaecbc2949b51c0fb337517fc.png";
const imgRedButterfly1 = "/assets/7badd0d611bb7b2dc02dd5fd79dc31f40080fcda.png";
const imgDressGirlButterfly1 = "/assets/04d46ac51d31c2e4fc2d3098b7d6eb4560f41573.png";
const imgHomeForSummer2ISeeTheGreenFlash1 = "/assets/aaec431b4570461ce7d1458c825501c2fe7a824a.png";
const imgScreenshot20261110At12452Am1 = "/assets/97ec6c815e2758b8f7fe86082348a48ebe515566.png";
const imgMeAndSoffffff51 = "/assets/838702e4830da586505da63126a7914d401918a7.png";
const imgUntitledArtworkCopy111 = "/assets/7a75668012b72d081af1be99ec64fdb575c3c5b7.png";
const imgForAnnabel1 = "/assets/ce2c5dbf566f81b311353e180b1d6f5aaa4b7851.png";

const portfolioVideos = {
  duck: { src: "/assets/duck-type-animation.mp4", title: "duck type animation" },
  sesamee: { src: "/assets/sesamee-mobile-crop.mp4", title: "sesamee" },
  tomatoGirls: { src: "/assets/the-tomato-girls.mp4", title: "the tomato girls" },
};

const projectDetails = {
  duck: [2026, "type animation (adobe after effects)"],
  sesamee: [2026, "stop-motion video (paper, colored pencils)"],
  tomatoGirls: [2026, "video (premiere pro)"],
  queen: [2025, "mixed media"],
  greenFlash: [2025, "pastels"],
  phantom: [2026, "mixed media"],
  girls: [2025, "acrylic, watercolor"],
  ladybug: [2025, "digital"],
  annabel: [2025, "pen, watercolor"],
} as const;

function ProjectDetails({
  project,
  nodeId,
}: {
  project: keyof typeof projectDetails;
  nodeId?: string;
}) {
  const [year, medium] = projectDetails[project];
  return (
    <p
      className="max-w-full font-['DM_Mono:Light',sans-serif] text-[12px] leading-[normal] text-black"
      data-node-id={nodeId}
    >
      {year} {"//"} {medium}
    </p>
  );
}

function Frame2Mobile() {
  return (
    <nav
      className="h-[14px] content-stretch flex items-center justify-between px-[11px] py-[7px] relative shrink-0 w-full"
      data-node-id="132:742"
      aria-label="Main navigation"
    >
      <NavLinks ids={["132:743", "132:744", "132:745"]} />
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[83.742px] items-center justify-center left-[calc(50%-40.51px)] top-[calc(50%-15.13px)] w-[75.986px] pointer-events-none"
        data-node-id="132:746"
      >
        <div className="flex-none rotate-[121.54deg]">
          <div className="h-[46.292px] relative w-[69.845px]" data-name="pink butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[928.42%] left-[-288.37%] max-w-none top-[-451.05%] w-[439.53%]"
                src={imgPinkButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[51.674px] items-center justify-center left-[calc(50%+64.59px)] top-[calc(50%-4.94px)] w-[53.319px] pointer-events-none"
        data-node-id="132:747"
      >
        <div className="-scale-y-100 flex-none rotate-[-79.78deg]">
          <div className="h-[46.217px] relative w-[44.178px]" data-name="Untitled-2 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[975.29%] left-[-313.79%] max-w-none top-[-445.55%] w-[728.77%]"
                src={imgUntitled21}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[45.901px] items-center justify-center left-[calc(50%+51.78px)] top-[calc(50%+19.95px)] w-[48.564px] pointer-events-none"
        data-node-id="132:748"
      >
        <div className="-scale-y-100 flex-none rotate-[-70.61deg]">
          <div className="h-[39.215px] relative w-[34.858px]" data-name="blue butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1296.3%] left-[-479.17%] max-w-none top-[-603.7%] w-[1041.67%]"
                src={imgBlueButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[58.751px] items-center justify-center left-[calc(50%+7.37px)] top-[calc(50%+27.38px)] w-[55.731px] pointer-events-none"
        data-node-id="132:749"
      >
        <div className="flex-none rotate-[119.52deg]">
          <div className="h-[38px] relative w-[46px]" data-name="green butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1282.5%] left-[-457.35%] max-w-none top-[-532.32%] w-[754.41%]"
                src={imgGreenButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[37.377px] items-center justify-center left-[calc(50%-28.75px)] top-[calc(50%+20.69px)] w-[67.505px] pointer-events-none"
        data-node-id="132:750"
      >
        <div className="-scale-y-100 flex-none rotate-[171.28deg]">
          <div className="h-[28px] relative w-[64px]" data-name="red butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1794.44%] left-[-228.66%] max-w-none top-[-838.89%] w-[569.66%]"
                src={imgRedButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function DuckTypeMobile() {
  return (
    <div
      className="flex w-[319px] flex-col items-start gap-[15px] justify-self-center self-center"
      data-node-id="149:36"
    >
      <p
        className="font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] text-[13px] text-black tracking-[0.09em]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
      >
        duck type animation
      </p>
      <PortfolioVideo
        {...portfolioVideos.duck}
        className="aspect-[4/3] w-full"
        name="water-duck-web 1"
        nodeId="149:38"
      />
      <ProjectDetails project="duck" />
    </div>
  );
}

function Frame6Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[14px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="132:752"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[74px]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:753"
      >
        sesamee
      </p>
      <PortfolioVideo
        {...portfolioVideos.sesamee}
        fit="fill"
        className="h-[213px] relative shrink-0 w-[320px] bg-white"
        name="sesamee_timepiece_web_v2 1"
        nodeId="132:754"
      />
      <ProjectDetails project="sesamee" nodeId="132:755" />
    </div>
  );
}

function Frame32Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[14px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="176:49"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="176:50"
      >
        the tomato girls
      </p>
      <PortfolioVideo
        {...portfolioVideos.tomatoGirls}
        fit="fill"
        className="h-[213px] relative shrink-0 w-[320px]"
        name="sesamee_timepiece_web_v2 1"
        nodeId="176:51"
      />
      <ProjectDetails project="tomatoGirls" nodeId="176:52" />
    </div>
  );
}

function Frame7Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[7px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="132:760"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] min-w-full relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[min-content]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:761"
      >
        queen
      </p>
      <div
        className="h-[393px] relative shrink-0 w-[305px]"
        data-name="dress girl butterfly 1"
        data-node-id="132:762"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <WorkImage
            alt="Queen, a collage of a crowned figure surrounded by butterflies"
            className="absolute h-[108.39%] left-0 max-w-none top-[-4.1%] w-[99.72%]"
            src={imgDressGirlButterfly1}
          />
        </div>
      </div>
      <ProjectDetails project="queen" nodeId="132:763" />
    </div>
  );
}

function Frame10Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[14px] items-start justify-self-center relative self-center shrink-0"
      data-node-id="132:756"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:757"
      >
        home for the summer, i see the green flash
      </p>
      <div
        className="h-[232px] relative shrink-0 w-[291px]"
        data-name="home for summer 2 , i see the green flash 1"
        data-node-id="132:758"
      >
        <WorkImage
          alt="Home for the summer, I see the green flash"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgHomeForSummer2ISeeTheGreenFlash1}
        />
      </div>
      <ProjectDetails project="greenFlash" nodeId="132:759" />
    </div>
  );
}

function Frame27Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start justify-self-center overflow-clip relative self-center shrink-0"
      data-node-id="132:764"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] min-w-full relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[min-content]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:765"
      >
        phantom of the opera silent film poster
      </p>
      <div
        className="h-[418px] relative shrink-0 w-[278px]"
        data-name="Screenshot 2026-11-10 at 1.24.52 AM 1"
        data-node-id="132:766"
      >
        <WorkImage
          alt="Phantom of the Opera silent film poster"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgScreenshot20261110At12452Am1}
        />
      </div>
      <ProjectDetails project="phantom" nodeId="132:767" />
    </div>
  );
}

function Frame8Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="132:780"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:781"
      >
        girls
      </p>
      <div
        className="h-[216px] relative shrink-0 w-[314px]"
        data-name="me and soffffff-5 1"
        data-node-id="132:782"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <WorkImage
            alt="Girls"
            className="absolute h-full left-[-0.03%] max-w-none top-[-0.02%] w-[104.35%]"
            src={imgMeAndSoffffff51}
          />
        </div>
      </div>
      <ProjectDetails project="girls" nodeId="132:783" />
    </div>
  );
}

function Frame20Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-start justify-center justify-self-center overflow-clip relative self-center shrink-0"
      data-node-id="132:792"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] min-w-full relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[min-content]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:793"
      >
        ladybug book cover design
      </p>
      <div
        className="h-[404.59px] relative shrink-0 w-[310px]"
        data-name="Untitled_Artwork copy 11 1"
        data-node-id="132:794"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SiteImage
            alt="Ladybug book cover design"
            className="absolute h-[121.52%] left-[-4.95%] max-w-none top-[-10.5%] w-[111.79%]"
            src={imgUntitledArtworkCopy111}
          />
        </div>
      </div>
      <ProjectDetails project="ladybug" nodeId="132:795" />
    </div>
  );
}

function Frame9Mobile() {
  return (
    <div
      className="content-stretch flex flex-col gap-[10px] items-start justify-self-center relative self-center shrink-0"
      data-node-id="132:809"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="132:810"
      >
        for annabel
      </p>
      <div
        className="h-[374px] relative shrink-0 w-[300px]"
        data-name="for annabel 1"
        data-node-id="132:811"
      >
        <WorkImage
          alt="For Annabel"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgForAnnabel1}
        />
      </div>
      <ProjectDetails project="annabel" nodeId="132:812" />
    </div>
  );
}

function HorsesHaveFaces({ compactPreview = false }: { compactPreview?: boolean }) {
  const projectTitle = (
    <h2
      className={`text-left font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] text-[13px] text-black tracking-[0.09em] ${compactPreview ? "p-0 pl-0! pr-0!" : "mx-auto w-full max-w-[367px] px-[16px] pt-[18px] pb-[18px]"}`}
      style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
    >
      the horses have faces
    </h2>
  );

  return (
    <>
      {!compactPreview && projectTitle}
      <article
        className={`grid ${compactPreview ? "min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[15px] pt-[28px] pb-5" : "mx-auto max-w-[480px] grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-0 py-0"}`}
      >
        {compactPreview && projectTitle}
        <div
          className={`overflow-hidden rounded-lg border border-[#e6cfc9] ${compactPreview ? "w-full" : "mx-3 my-0 h-fit w-[324px] max-w-[calc(100%-24px)] p-0"}`}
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
          <div className="relative aspect-[1600/998]">
            <SiteImage
              alt="Blue Mountain by Vasily Kandinsky: riders on horseback in front of a blue mountain"
              className="block size-full object-cover object-bottom"
              src={imgHorsesCover}
            />
          </div>
        </div>
        <div
          className={`min-w-0 ${compactPreview ? "" : "w-full max-w-[367px] justify-self-center text-center"}`}
        >
          <p
            className={`w-full font-['DM_Mono:Light',sans-serif] text-[12px] leading-[normal] text-black ${compactPreview ? "p-0" : "mx-0 mt-3 mb-0 px-[16px] py-0 text-left"}`}
          >
            a close read of <em>blue mountain</em> by vasily kandinsky, 1908–09
          </p>
          <a
            href="https://www.figma.com/proto/TTRCdlRx4E7qDVh6mXUztD/mccauley-bair---the-horses-have-faces-final?node-id=2-2&p=f&viewport=235%2C387%2C0.08&t=6jLvpySsqBMgoeOm-1&scaling=contain&content-scaling=fixed&starting-point-node-id=2%3A2&page-id=0%3A1"
            className={`inline-flex min-h-11 items-center gap-1.5 font-['DM_Mono:Regular',monospace] text-xs text-[#a13a31] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${compactPreview ? "" : "w-full px-[16px] pt-[11px] pb-[18px] text-left"}`}
          >
            explore the close read <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </>
  );
}

function WebAndInteractive({ compactPreview = false }: { compactPreview?: boolean }) {
  const projectTitle = (
    <h2
      className={`text-left font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] text-[13px] text-black tracking-[0.09em] ${compactPreview ? "p-0 pl-0! pr-0!" : "mx-auto w-full max-w-[367px] px-[16px] pt-[18px] pb-[18px]"}`}
      style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
    >
      typographic haiku anthology
    </h2>
  );

  return (
    <section aria-labelledby="web-interactive" className="w-full self-center pt-3">
      <h1
        id="web-interactive"
        className="border-b border-[#e6cfc9] pb-3 text-left font-['DM_Mono:Regular',monospace] text-xs tracking-[0.09em] text-[#a13a31]"
      >
        web &amp; interactive
      </h1>
      {!compactPreview && <WatchedPot />}
      {!compactPreview && projectTitle}
      <div
        className={
          compactPreview
            ? "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-[32px] pl-[43px] pr-[50px]"
            : ""
        }
      >
        {compactPreview && <WatchedPot compactPreview />}
        <article
          className={`grid ${compactPreview ? "min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-[15px] pt-[28px] pb-5" : "mx-auto max-w-[480px] grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-0 py-0"}`}
        >
          {compactPreview && projectTitle}
          <div
            className={`overflow-hidden rounded-lg border border-[#e6cfc9] ${compactPreview ? "w-full" : "mx-3 my-0 h-fit w-[324px] max-w-[calc(100%-24px)] p-0"}`}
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
            <div className="relative aspect-[1600/998]">
              <SiteImage
                alt="The anthology's opening page, with the words small poems, strange portraits beside an envelope and a butterfly drawn with keyboard symbols"
                className="block size-full object-cover"
                src={imgHaikuCover}
              />
            </div>
          </div>
          <div
            className={`min-w-0 ${compactPreview ? "" : "w-full max-w-[367px] justify-self-center text-center"}`}
          >
            <p
              className={`w-full font-['DM_Mono:Light',sans-serif] text-[12px] leading-[normal] text-black ${compactPreview ? "p-0" : "mx-0 mt-3 mb-0 px-[16px] py-0 text-left"}`}
            >
              a living anthology of three-line poems, each translated into a portrait made of
              keyboard marks.
            </p>
            <a
              href="https://mcc-bb.github.io/typographic-haiku-anthology/"
              className={`inline-flex min-h-11 items-center gap-1.5 font-['DM_Mono:Regular',monospace] text-xs text-[#a13a31] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 ${compactPreview ? "" : "w-full px-[16px] pt-[11px] pb-[18px] text-left"}`}
            >
              explore the anthology <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <HorsesHaveFaces compactPreview={compactPreview} />
      </div>
    </section>
  );
}

function Frame5Mobile() {
  return (
    <div
      className="grid-cols-[minmax(0,1fr)] auto-rows-auto inline-grid gap-x-0 gap-y-7 w-[368px] max-w-[calc(100vw-28px)] pl-[clamp(0px,calc(100vw-375px),20px)] pr-[clamp(0px,calc(100vw-375px),28px)] pt-5 relative shrink-0 [&>div]:max-w-full [&>div]:gap-3 [&>div>div]:max-w-full max-[347px]:[&_p]:whitespace-normal"
      data-node-id="132:751"
    >
      <SusanKareCarousel />
      <DuckTypeMobile />
      <Frame6Mobile />
      <Frame32Mobile />
      <Frame7Mobile />
      <Frame10Mobile />
      <Frame27Mobile />
      <Frame8Mobile />
      <Frame9Mobile />
      <AppleBookCarousel />
    </div>
  );
}

function HeroSectionMobile() {
  return (
    <div
      className="bg-[#fffefc] content-stretch flex flex-col gap-[36px] items-start overflow-clip pt-[20px] pb-4 px-[28px] max-[347px]:px-[14px] relative shrink-0 w-full"
      data-name="Hero Section"
      data-node-id="132:741"
    >
      <Frame2Mobile />
      <Frame5Mobile />
      <WebAndInteractive />
      <button
        type="button"
        onClick={returnToTop}
        className="group min-h-11 shrink-0 self-center cursor-pointer px-4"
        data-name="return to top"
        data-node-id="132:831"
      >
        <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center max-w-[inherit] relative size-full">
            <p
              className="[word-break:break-word] font-['DM_Mono:Regular','Noto_Sans_Symbols:Medium',sans-serif] leading-[0] relative shrink-0 text-[#ff6659] transition-colors duration-300 ease-out group-hover:text-[#b0281c] group-focus-visible:text-[#b0281c] text-[0px] text-left whitespace-nowrap"
              style={{ fontVariationSettings: '"wght" 500' }}
              data-node-id="I132:831;118:681"
            >
              <span className="leading-[normal] text-[15px]">{`return to top `}</span>
              <span
                className="font-['DM_Mono:Medium','Noto_Sans_Symbols:Medium',sans-serif] leading-[normal] text-[16px]"
                style={{ fontVariationSettings: '"wght" 500' }}
              >
                ↑
              </span>
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}

function MobileMobile() {
  return (
    <div
      className="bg-white content-stretch flex flex-col items-start relative size-full"
      data-breakpoint="true"
      data-breakpoint-id="node-132_740"
      data-height="8448"
      data-name="Mobile"
      data-node-id="132:740"
      data-width="447"
    >
      <HeroSectionMobile />
    </div>
  );
}

function Frame2Desktop() {
  return (
    <nav
      className="h-[34px] content-stretch flex items-center justify-between py-[7px] relative shrink-0 w-full"
      data-node-id="60:818"
      aria-label="Main navigation"
    >
      <NavLinks ids={["60:819", "60:820", "67:1146"]} desktop />
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[83.742px] items-center justify-center left-[calc(50%-41.01px)] top-[calc(50%-15.13px)] w-[75.986px] pointer-events-none"
        data-node-id="60:850"
      >
        <div className="flex-none rotate-[121.54deg]">
          <div className="h-[46.292px] relative w-[69.845px]" data-name="pink butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[928.42%] left-[-288.37%] max-w-none top-[-451.05%] w-[439.53%]"
                src={imgPinkButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[51.674px] items-center justify-center left-[calc(50%+64.09px)] top-[calc(50%-4.94px)] w-[53.319px] pointer-events-none"
        data-node-id="60:851"
      >
        <div className="-scale-y-100 flex-none rotate-[-79.78deg]">
          <div className="h-[46.217px] relative w-[44.178px]" data-name="Untitled-2 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[975.29%] left-[-313.79%] max-w-none top-[-445.55%] w-[728.77%]"
                src={imgUntitled21}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[45.901px] items-center justify-center left-[calc(50%+51.28px)] top-[calc(50%+19.95px)] w-[48.564px] pointer-events-none"
        data-node-id="60:852"
      >
        <div className="-scale-y-100 flex-none rotate-[-70.61deg]">
          <div className="h-[39.215px] relative w-[34.858px]" data-name="blue butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1296.3%] left-[-479.17%] max-w-none top-[-603.7%] w-[1041.67%]"
                src={imgBlueButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[58.751px] items-center justify-center left-[calc(50%+6.87px)] top-[calc(50%+27.38px)] w-[55.731px] pointer-events-none"
        data-node-id="60:853"
      >
        <div className="flex-none rotate-[119.52deg]">
          <div className="h-[38px] relative w-[46px]" data-name="green butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1282.5%] left-[-457.35%] max-w-none top-[-532.32%] w-[754.41%]"
                src={imgGreenButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[37.377px] items-center justify-center left-[calc(50%-29.25px)] top-[calc(50%+20.69px)] w-[67.505px] pointer-events-none"
        data-node-id="60:854"
      >
        <div className="-scale-y-100 flex-none rotate-[171.28deg]">
          <div className="h-[28px] relative w-[64px]" data-name="red butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage
                alt=""
                className="absolute h-[1794.44%] left-[-228.66%] max-w-none top-[-838.89%] w-[569.66%]"
                src={imgRedButterfly1}
              />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Frame31Desktop() {
  return (
    <div
      className="content-stretch flex w-[503px] max-w-full flex-col gap-[15px] items-start justify-self-center relative self-center shrink-0"
      data-node-id="146:33"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[509px]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="146:25"
      >
        duck type animation
      </p>
      <PortfolioVideo
        {...portfolioVideos.duck}
        className="aspect-[503/377] relative shrink-0 w-[503px]"
        name="water-duck-web 1"
        nodeId="148:27"
      />
      <ProjectDetails project="duck" nodeId="146:36" />
    </div>
  );
}

function Frame6Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[26px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="60:1038"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[74px]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="60:882"
      >
        sesamee
      </p>
      <PortfolioVideo
        {...portfolioVideos.sesamee}
        fit="fill"
        className="aspect-[557/366] relative shrink-0 w-[557px]"
        name="sesamee_timepiece_web_v2 1"
        nodeId="60:848"
      />
      <ProjectDetails project="sesamee" nodeId="60:1030" />
    </div>
  );
}

function Frame32Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[26px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="176:45"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="176:46"
      >
        the tomato girls
      </p>
      <PortfolioVideo
        {...portfolioVideos.tomatoGirls}
        fit="fill"
        className="aspect-[557/366] relative shrink-0 w-[557px]"
        name="sesamee_timepiece_web_v2 1"
        nodeId="176:47"
      />
      <ProjectDetails project="tomatoGirls" nodeId="176:48" />
    </div>
  );
}

function Frame10Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[14px] items-start justify-self-center relative self-center shrink-0 w-[542px]"
      data-node-id="63:1086"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="64:1088"
      >
        home for the summer, i see the green flash
      </p>
      <div
        className="aspect-[513/408] relative shrink-0 w-[513px]"
        data-name="home for summer 2 , i see the green flash 1"
        data-node-id="73:1231"
      >
        <WorkImage
          alt="Home for the summer, I see the green flash"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgHomeForSummer2ISeeTheGreenFlash1}
        />
      </div>
      <ProjectDetails project="greenFlash" nodeId="63:1082" />
    </div>
  );
}

function Frame7Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[7px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="60:1048"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] min-w-full relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[min-content]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="60:1044"
      >
        queen
      </p>
      <div
        className="aspect-[361/465] relative shrink-0 w-[361px]"
        data-name="dress girl butterfly 1"
        data-node-id="60:1040"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <WorkImage
            alt="Queen, a collage of a crowned figure surrounded by butterflies"
            className="absolute h-[108.39%] left-0 max-w-none top-[-4.1%] w-[99.72%]"
            src={imgDressGirlButterfly1}
          />
        </div>
      </div>
      <ProjectDetails project="queen" nodeId="60:1050" />
    </div>
  );
}

function Frame27Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[5px] items-start justify-self-center overflow-clip relative self-center shrink-0"
      data-node-id="115:616"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] min-w-full relative shrink-0 text-[13px] text-black tracking-[0.09em] w-[min-content]"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="115:621"
      >
        phantom of the opera silent film poster
      </p>
      <div
        className="aspect-[353/531] relative shrink-0 w-[353px]"
        data-name="Screenshot 2026-11-10 at 1.24.52 AM 1"
        data-node-id="115:617"
      >
        <WorkImage
          alt="Phantom of the Opera silent film poster"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgScreenshot20261110At12452Am1}
        />
      </div>
      <ProjectDetails project="phantom" nodeId="115:625" />
    </div>
  );
}

function Frame8Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start justify-center justify-self-center relative self-center shrink-0"
      data-node-id="60:1060"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="60:1056"
      >
        girls
      </p>
      <div
        className="aspect-[519/357] relative shrink-0 w-[519px]"
        data-name="me and soffffff-5 1"
        data-node-id="60:1054"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <WorkImage
            alt="Girls"
            className="absolute h-full left-[-0.03%] max-w-none top-[-0.02%] w-[104.35%]"
            src={imgMeAndSoffffff51}
          />
        </div>
      </div>
      <ProjectDetails project="girls" nodeId="60:1062" />
    </div>
  );
}

function Frame9Desktop() {
  return (
    <div
      className="content-stretch flex flex-col gap-[10px] items-start justify-self-center relative self-center shrink-0"
      data-node-id="63:1074"
    >
      <p
        className="[word-break:break-word] font-['Fraunces:Light_Italic',sans-serif] font-light italic leading-[normal] relative shrink-0 text-[13px] text-black tracking-[0.09em] whitespace-nowrap"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
        data-node-id="63:1068"
      >
        for annabel
      </p>
      <div
        className="aspect-[377/469.742] relative shrink-0 w-[377px]"
        data-name="for annabel 1"
        data-node-id="63:1066"
      >
        <WorkImage
          alt="For Annabel"
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgForAnnabel1}
        />
      </div>
      <ProjectDetails project="annabel" nodeId="63:1076" />
    </div>
  );
}

const desktopProjectColumns = [
  { id: "left", projects: [SusanKareCarousel, Frame31Desktop, Frame32Desktop, Frame27Desktop, Frame8Desktop] },
  { id: "right", projects: [Frame6Desktop, Frame10Desktop, Frame7Desktop, Frame9Desktop, AppleBookCarousel] },
];

function Frame5Desktop() {
  return (
    <div
      className="grid w-full shrink-0 grid-cols-[repeat(2,minmax(0,1fr))] items-start gap-x-[41px] gap-y-[50px] pl-[43px] pr-[50px] pt-[28px]"
      data-node-id="60:1028"
    >
      {desktopProjectColumns.map(({ id, projects }) => (
        <div
          key={id}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-y-11 [&>div]:max-w-full [&>div]:gap-3 [&>div>*]:max-w-full max-[1280px]:[&>div>p]:whitespace-normal"
        >
          {projects.map((Project) => (
            <Project key={Project.name} />
          ))}
        </div>
      ))}
    </div>
  );
}

function HeroSectionDesktop() {
  return (
    <div
      className="bg-[#fffefc] content-stretch flex flex-col gap-[36px] items-start overflow-clip pt-[20px] pb-4 px-[28px] relative shrink-0 w-full"
      data-name="Hero Section"
      data-node-id="60:813"
    >
      <Frame2Desktop />
      <Frame5Desktop />
      <WebAndInteractive compactPreview />
      <button
        type="button"
        onClick={returnToTop}
        className="group min-h-11 shrink-0 self-center cursor-pointer px-4"
        data-name="return to top"
        data-node-id="118:686"
      >
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center relative size-full">
            <p
              className="[word-break:break-word] font-['DM_Mono:Regular','Noto_Sans_Symbols:Medium',sans-serif] leading-[0] relative shrink-0 text-[#ff6659] transition-colors duration-300 ease-out group-hover:text-[#b0281c] group-focus-visible:text-[#b0281c] text-[0px] text-left whitespace-nowrap"
              style={{ fontVariationSettings: '"wght" 500' }}
              data-node-id="I118:686;118:681"
            >
              <span className="leading-[normal] text-[15px]">{`return to top `}</span>
              <span
                className="font-['DM_Mono:Medium','Noto_Sans_Symbols:Medium',sans-serif] leading-[normal] text-[16px]"
                style={{ fontVariationSettings: '"wght" 500' }}
              >
                ↑
              </span>
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div
      className="bg-white content-stretch flex flex-col items-start relative size-full"
      data-breakpoint="true"
      data-breakpoint-id="node-60_812"
      data-height="5188.494140625"
      data-name="Desktop"
      data-node-id="60:812"
      data-width="1280"
    >
      <HeroSectionDesktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 900) {
    return <MobileMobile />;
  }
  return <DesktopDesktop />;
}

export default Desktop;