import { useActiveBreakpoint } from "./breakpoint";
import { NavLinks, SiteImage } from "../SiteControls";
import HomeScribble from "../../../HomeScribble3";
const imgGreenButterfly1 = "/assets/2b90a19abf5de93eaecbc2949b51c0fb337517fc.png";
const imgUntitled21 = "/assets/da934278f7e9e7153679731fa74ebaf412490c70.png";
const imgBlueButterfly1 = "/assets/da6c72b52a0d40b21bb5962a3612c4d02a969944.png";
const imgRedButterfly1 = "/assets/7badd0d611bb7b2dc02dd5fd79dc31f40080fcda.png";
const imgPinkButterfly1 = "/assets/94da57e83009c760d414bca5deb93c62be779d96.png";
const imgDressGirlButterfly1 = "/assets/04d46ac51d31c2e4fc2d3098b7d6eb4560f41573.png";

function Frame2Mobile() {
  return (
    <nav className="content-stretch flex items-center justify-between py-[7px] relative shrink-0 w-full" data-node-id="132:731" aria-label="Main navigation">
      <NavLinks ids={["132:732","132:733","132:734"]} />
    </nav>
  );
}

function HeroSectionMobile() {
  return (
    <div className="bg-[#fffefc]/0 content-stretch flex flex-col h-[815px] items-start justify-between overflow-clip px-[28px] py-[20px] relative shrink-0 w-full" data-name="Hero Section" data-node-id="132:726">
      <div className="absolute flex h-[50.359px] items-center justify-center left-[36px] top-[40px] w-[55.494px] pointer-events-none" data-node-id="132:727">
        <div className="flex-none rotate-[161.99deg]">
          <div className="h-[38px] relative w-[46px]" data-name="green butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1282.5%] left-[-457.35%] max-w-none top-[-532.32%] w-[754.41%]" src={imgGreenButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[51.674px] items-center justify-center left-[94.43px] top-[6.22px] w-[53.319px] pointer-events-none" data-node-id="132:728">
        <div className="-scale-y-100 flex-none rotate-[-79.78deg]">
          <div className="h-[46.217px] relative w-[44.178px]" data-name="Untitled-2 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[975.29%] left-[-313.79%] max-w-none top-[-445.55%] w-[728.77%]" src={imgUntitled21} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[45.901px] items-center justify-center left-[78px] top-[32px] w-[48.564px] pointer-events-none" data-node-id="132:729">
        <div className="-scale-y-100 flex-none rotate-[-70.61deg]">
          <div className="h-[39.215px] relative w-[34.858px]" data-name="blue butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1296.3%] left-[-479.17%] max-w-none top-[-603.7%] w-[1041.67%]" src={imgBlueButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[37.377px] items-center justify-center left-[-6px] top-[39px] w-[67.505px] pointer-events-none" data-node-id="132:730">
        <div className="-scale-y-100 flex-none rotate-[171.28deg]">
          <div className="h-[28px] relative w-[64px]" data-name="red butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1794.44%] left-[-228.66%] max-w-none top-[-838.89%] w-[569.66%]" src={imgRedButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <Frame2Mobile />
      <div className="absolute flex h-[83.742px] items-center justify-center left-[-22px] top-[-20px] w-[75.986px] pointer-events-none" data-node-id="132:735">
        <div className="flex-none rotate-[121.54deg]">
          <div className="h-[46.292px] relative w-[69.845px]" data-name="pink butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[928.42%] left-[-288.37%] max-w-none top-[-451.05%] w-[439.53%]" src={imgPinkButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[183.83px] h-[446.169px] left-[calc(50%+0.85px)] w-[318.692px] max-w-full" data-name="dress girl butterfly 1" data-node-id="132:736">
        <SiteImage alt="Queen, a collage of a crowned figure surrounded by butterflies" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgDressGirlButterfly1} />
      </div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative min-h-[868px] w-full" data-breakpoint="true" data-breakpoint-id="node-132_725" data-height="868" data-name="Mobile" data-node-id="132:725" data-width="375">
      <HomeScribble /><HeroSectionMobile />
    </div>
  );
}

function Frame2Desktop() {
  return (
    <nav className="content-stretch flex items-center justify-between py-[7px] relative shrink-0 w-full" data-node-id="60:119" aria-label="Main navigation">
      <NavLinks ids={["60:120","60:121","67:1142"]} desktop />
    </nav>
  );
}

function HeroSectionDesktop() {
  return (
    <div className="bg-[#fffefc]/0 content-stretch flex flex-col h-[815px] items-start justify-between overflow-clip px-[28px] py-[20px] relative shrink-0 w-full" data-name="Hero Section" data-node-id="60:117">
      <div className="absolute flex h-[50.359px] items-center justify-center left-[36px] top-[40px] w-[55.494px] pointer-events-none" data-node-id="60:161">
        <div className="flex-none rotate-[161.99deg]">
          <div className="h-[38px] relative w-[46px]" data-name="green butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1282.5%] left-[-457.35%] max-w-none top-[-532.32%] w-[754.41%]" src={imgGreenButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[51.674px] items-center justify-center left-[94.43px] top-[6.22px] w-[53.319px] pointer-events-none" data-node-id="60:155">
        <div className="-scale-y-100 flex-none rotate-[-79.78deg]">
          <div className="h-[46.217px] relative w-[44.178px]" data-name="Untitled-2 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[975.29%] left-[-313.79%] max-w-none top-[-445.55%] w-[728.77%]" src={imgUntitled21} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[45.901px] items-center justify-center left-[78px] top-[32px] w-[48.564px] pointer-events-none" data-node-id="60:157">
        <div className="-scale-y-100 flex-none rotate-[-70.61deg]">
          <div className="h-[39.215px] relative w-[34.858px]" data-name="blue butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1296.3%] left-[-479.17%] max-w-none top-[-603.7%] w-[1041.67%]" src={imgBlueButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[37.377px] items-center justify-center left-[-6px] top-[39px] w-[67.505px] pointer-events-none" data-node-id="60:159">
        <div className="-scale-y-100 flex-none rotate-[171.28deg]">
          <div className="h-[28px] relative w-[64px]" data-name="red butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[1794.44%] left-[-228.66%] max-w-none top-[-838.89%] w-[569.66%]" src={imgRedButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <Frame2Desktop />
      <div className="absolute flex h-[83.742px] items-center justify-center left-[-22px] top-[-20px] w-[75.986px] pointer-events-none" data-node-id="60:163">
        <div className="flex-none rotate-[121.54deg]">
          <div className="h-[46.292px] relative w-[69.845px]" data-name="pink butterfly 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <SiteImage alt="" className="absolute h-[928.42%] left-[-288.37%] max-w-none top-[-451.05%] w-[439.53%]" src={imgPinkButterfly1} />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[26px] h-[621px] left-[calc(50%+6px)] w-[444px]" data-name="dress girl butterfly 1" data-node-id="73:1233">
        <SiteImage alt="Queen, a collage of a crowned figure surrounded by butterflies" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgDressGirlButterfly1} />
      </div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative min-h-[868px] w-full" data-breakpoint="true" data-breakpoint-id="node-60_116" data-height="868" data-name="Desktop" data-node-id="60:116" data-width="1280">
      <HomeScribble />
      <HeroSectionDesktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 1280) {
    return <MobileMobile />;
  }
  return <DesktopDesktop />;
}

export default Desktop;
