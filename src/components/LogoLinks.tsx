import { FunctionComponent } from "react";

export type LogoLinksType = {
  className?: string;
};

const LogoLinks = ({ className = "" }: LogoLinksType) => {
  return (
    <header
      className={`w-num-1440 bg-gray-200 flex items-center justify-between py-num-16 px-num-48 box-border gap-5 top-[0] z-[99] sticky max-w-full text-left text-[30px] text-darkslategray-200 font-neue-montreal mq1125:w-[776px] mq1125:gap-5 mq1350:gap-5 mq1350:pl-num-24 mq1350:pr-num-24 mq1350:box-border ${className}`}
    >
      <div className="w-[211px] flex items-center gap-[7px]">
        <img
          className="w-[40.4px] relative max-h-full"
          loading="lazy"
          alt=""
          src="/Afri-Icon.svg"
        />
        <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit]">
          AfriOne
        </h2>
      </div>
      <nav className="m-0 flex items-center text-left text-num-16 text-darkslategray-200 font-neue-montreal mq1125:hidden">
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">About AfriOne</div>
        </div>
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">How It Works</div>
        </div>
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">Partners</div>
        </div>
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">Transparency</div>
        </div>
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">Developers</div>
        </div>
        <div className="flex items-center justify-center py-num-8 px-num-16">
          <div className="relative">Insights</div>
        </div>
      </nav>
      <button className="cursor-pointer [border:none] py-num-12 px-num-24 bg-darkslategray-200 rounded-num-64 flex items-center justify-center hover:bg-darkolivegreen-100">
        <div className="relative text-num-18 tracking-num-0_02 capitalize font-medium font-neue-montreal text-white text-left">
          Download The App
        </div>
      </button>
    </header>
  );
};

export default LogoLinks as FunctionComponent<LogoLinksType>;
