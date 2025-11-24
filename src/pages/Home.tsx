import { FunctionComponent } from "react";
import LogoLinks from "../components/LogoLinks";
import BrandsContainer from "../components/BrandsContainer";
import FrameComponent2 from "../components/FrameComponent2";
import FrameComponent3 from "../components/FrameComponent3";
import FrameComponent4 from "../components/FrameComponent4";
import FrameComponent5 from "../components/FrameComponent5";
import FrameComponent6 from "../components/FrameComponent6";
import FrameComponent7 from "../components/FrameComponent7";
import Desktop from "../components/Desktop";
import Desktop2 from "../components/Desktop2";
import Desktop1 from "../components/Desktop1";

const Home = () => {
  return (
    <div className="w-full relative flex flex-col items-center leading-[normal] tracking-[normal]">
      <main className="w-num-1440 h-[1024px] bg-white flex flex-col items-start pt-num-0 px-num-0 pb-num-48 box-border relative isolate gap-[234px] max-w-full shrink-0 mq450:gap-[58px] mq800:gap-[117px] mq800:pb-num-20 mq800:box-border mq1125:h-num-auto mq1125:pb-[31px] mq1125:box-border">
        <section className="!!m-[0 important] absolute top-[144px] left-[calc(50%_-_672px)] flex flex-col items-start gap-8 z-[0] text-left text-[64px] text-darkslategray-200 font-neue-montreal">
          <div className="flex flex-col items-start gap-8">
            <h1 className="m-0 self-stretch relative text-[length:inherit] leading-[110%] capitalize font-normal font-[inherit] mq450:text-num-38 mq450:leading-[42px] mq800:text-[51px] mq800:leading-[56px]">
              Africa’s first regulated stablecoin backed by commodities
            </h1>
            <div className="w-[725px] relative text-num-18 tracking-num-0_02 leading-[120%] inline-block">
              With AfriOne, cross-border trade, payments, and savings become
              effortless powering a unified African economy built on trust and
              technology.
            </div>
          </div>
          <div className="flex items-start py-num-0 pl-num-0 pr-num-20 gap-2 text-[20px]">
            <button className="cursor-pointer [border:none] py-num-12 px-[23px] bg-darkslategray-200 rounded-num-64 flex items-center justify-center hover:bg-darkolivegreen-100">
              <div className="relative text-num-18 tracking-num-0_02 capitalize font-medium font-neue-montreal text-white text-left">
                Buy Afri
              </div>
            </button>
            <div className="rounded-num-64 flex items-center justify-center py-num-12 px-num-16 gap-2">
              <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-16">
                Partner With Us
              </h3>
              <img
                className="w-6 relative max-h-full"
                loading="lazy"
                alt=""
                src="/ph-arrow-right-light.svg"
              />
            </div>
          </div>
        </section>
        <LogoLinks />
        <BrandsContainer />
      </main>
      <section className="self-stretch bg-white flex items-center justify-center py-num-120 px-num-48 box-border gap-6 max-w-full shrink-0 mq450:pt-num-51 mq450:pb-num-51 mq450:box-border mq800:pl-num-24 mq800:pr-num-24 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border mq1350:h-num-auto mq1350:flex-wrap">
        <section className="self-stretch flex flex-col items-start justify-between gap-5 max-w-full text-left text-num-40 text-darkslategray-200 font-neue-montreal mq800:gap-5 mq800:min-w-full mq1350:flex-1 mq1350:gap-5">
          <div className="w-[548px] flex flex-col items-start gap-6">
            <h1 className="m-0 self-stretch relative text-[length:inherit] leading-[110%] font-normal font-[inherit] mq450:text-num-24 mq450:leading-[26px] mq800:text-num-32 mq800:leading-[35px]">
              We are dissolving the barriers that have fragmented African
              commerce.
            </h1>
            <div className="self-stretch relative text-num-16 tracking-[0.01em] leading-[130%] opacity-num-0_7">
              AFRI is the single, stable currency infrastructure for the entire
              continent powering instant, seamless value transfer for
              individuals, businesses, and nations. This is the foundation for a
              new, African-driven economy: one that is less reliant on foreign
              currencies, more stable, and built for shared prosperity.
            </div>
          </div>
          <div className="w-[30px] h-[30px] relative" />
        </section>
        <div className="h-[600px] flex-1 relative bg-gainsboro-100 min-w-[502px] mq800:min-w-full" />
      </section>
      <FrameComponent2 />
      <FrameComponent3 />
      <FrameComponent4 />
      <section className="self-stretch bg-white overflow-hidden flex flex-col items-center py-num-120 px-num-48 gap-12 shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq450:pt-num-51 mq450:pb-num-51 mq450:box-border mq800:gap-6 mq800:pl-num-24 mq800:pr-num-24 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border">
        <h1 className="m-0 w-[660px] relative text-[length:inherit] font-normal font-[inherit] inline-block mq450:text-num-24 mq800:text-num-32">
          With this, AFRI is no longer just a stablecoin for individuals  it
          becomes the settlement backbone for
        </h1>
        <div className="w-[1344px] flex items-center justify-center gap-[72px] mq450:gap-[18px] mq800:gap-9">
          <div className="h-[325px] w-[504px] bg-gainsboro-400 flex flex-col items-start justify-end py-num-24 pl-num-24 pr-num-20 box-border gap-4 shrink-0">
            <h2 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
              Fintechs
            </h2>
            <h3 className="m-0 self-stretch relative text-num-24 capitalize font-normal font-[inherit] mq450:text-num-19">
              mobile money | wallets | apps
            </h3>
          </div>
          <div className="h-[325px] w-[568px] bg-gainsboro-400 flex flex-col items-start justify-end py-num-24 pl-num-24 pr-num-20 box-border gap-4 opacity-num-0_3 shrink-0">
            <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
              Banks
            </h2>
            <h3 className="m-0 relative text-num-24 capitalize font-normal font-[inherit] mq450:text-num-19">
              cross-border payments | Reserves
            </h3>
          </div>
          <div className="h-[405px] w-[696px] bg-gainsboro-100 flex flex-col items-start justify-end py-num-24 pl-num-24 pr-num-20 box-border gap-4 shrink-0">
            <h2 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
              Payment Providers
            </h2>
            <h3 className="m-0 relative text-num-24 capitalize font-normal font-[inherit] mq450:text-num-19">{`B2B & merchant payments`}</h3>
          </div>
          <div className="h-[325px] w-[558px] bg-gainsboro-400 flex flex-col items-start justify-end py-num-24 pl-num-24 pr-num-20 box-border gap-4 opacity-[0.2] shrink-0">
            <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
              Crypto Exchanges
            </h2>
            <h3 className="m-0 relative text-num-24 capitalize font-normal font-[inherit] mq450:text-num-19">
              liquidity + stablecoin swaps
            </h3>
          </div>
          <div className="h-[325px] w-[558px] bg-gainsboro-400 flex flex-col items-start justify-end py-num-24 pl-num-24 pr-num-20 box-border gap-4 opacity-num-0_1 shrink-0">
            <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
              Other Stablecoins
            </h2>
            <h3 className="m-0 relative text-num-24 capitalize font-normal font-[inherit] mq450:text-num-19">{`integration & conversion rails`}</h3>
          </div>
        </div>
      </section>
      <FrameComponent5 />
      <FrameComponent6 />
      <section className="self-stretch bg-white flex items-center flex-wrap content-center py-num-120 px-num-48 gap-12 shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq450:pt-num-51 mq450:pb-num-51 mq450:box-border mq800:gap-6 mq800:py-num-78 mq800:px-num-24 mq800:box-border mq1350:h-num-auto">
        <h1 className="m-0 flex-1 relative text-[length:inherit] tracking-num-0_02 font-normal font-[inherit] inline-block min-w-[421px] mq450:text-num-24 mq800:text-num-32 mq800:min-w-full">
          Our mission is to forge a unified, resilient, and prosperous African
          economy by providing a digital currency infrastructure that empowers
          growth, independence, and shared prosperity.
        </h1>
        <div className="h-[528px] flex-1 relative bg-gainsboro-100 min-w-[421px] mq800:min-w-full" />
      </section>
      <FrameComponent7 />
      <Desktop />
      <Desktop2 />
      <Desktop1 />
    </div>
  );
};

export default Home as FunctionComponent;
