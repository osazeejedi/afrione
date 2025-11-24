import { FunctionComponent } from "react";

export type DesktopType = {
  className?: string;
};

const Desktop = ({ className = "" }: DesktopType) => {
  return (
    <section
      className={`self-stretch h-[655px] bg-white overflow-hidden shrink-0 flex items-start py-[60px] px-num-48 box-border gap-2 mq800:py-[39px] mq800:px-num-24 mq800:box-border mq1350:h-num-auto mq1350:flex-wrap ${className}`}
    >
      <section className="self-stretch flex-[0.8802] rounded-num-16 bg-gainsboro-100 overflow-hidden flex flex-col items-start justify-between p-10 box-border min-w-[501px] text-left text-[48px] text-darkslategray-200 font-neue-montreal mq800:gap-0 mq800:pt-num-26 mq800:pb-num-26 mq800:box-border mq800:min-w-full mq1350:flex-1 mq1350:gap-0">
        <div className="self-stretch flex-1 flex flex-col items-start gap-8 mq800:gap-4">
          <h1 className="m-0 self-stretch relative text-[length:inherit] capitalize font-normal font-[inherit] mq450:text-[29px] mq800:text-num-38">
            Join the Future of Africa’s Digital Economy
          </h1>
          <div className="self-stretch relative text-num-18 tracking-num-0_02 leading-[140%]">
            Be part of a new era of stability, trust, and borderless payments
            with AfriOne. Download the app and start transacting securely with
            Afri today.
          </div>
          <button className="cursor-pointer [border:none] py-num-12 px-num-24 bg-darkslategray-200 rounded-num-64 flex items-center justify-center hover:bg-darkolivegreen-100">
            <div className="relative text-num-18 tracking-num-0_02 capitalize font-medium font-neue-montreal text-white text-left">
              Download The App
            </div>
          </button>
        </div>
      </section>
      <div className="self-stretch flex-1 relative rounded-num-16 bg-gainsboro-100 min-w-[501px] mq800:min-w-full mq1350:flex-1" />
    </section>
  );
};

export default Desktop as FunctionComponent<DesktopType>;
