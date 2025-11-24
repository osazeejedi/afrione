import { FunctionComponent } from "react";
import FrameComponent1 from "./FrameComponent1";

export type FrameComponent7Type = {
  className?: string;
};

const FrameComponent7 = ({ className = "" }: FrameComponent7Type) => {
  return (
    <section
      className={`w-num-1440 bg-white flex flex-col items-start justify-center py-num-120 px-num-48 box-border gap-12 max-w-full shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq800:gap-6 mq800:py-num-51 mq800:px-num-24 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border ${className}`}
    >
      <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">{`Latest News & Articles`}</h2>
      <div className="self-stretch h-[622px] flex items-start flex-wrap content-start gap-6 max-w-full mq1350:h-num-auto">
        <section className="self-stretch w-[676px] flex flex-col items-start gap-10 max-w-full text-left text-num-32 text-darkslategray-200 font-neue-montreal mq800:gap-5">
          <div className="self-stretch flex-1 bg-gainsboro-100 flex flex-col items-start" />
          <div className="self-stretch flex flex-col items-start gap-4">
            <h1 className="m-0 self-stretch relative text-[length:inherit] tracking-num-0_02 leading-[120%] font-normal font-[inherit] mq450:text-num-19 mq450:leading-num-23 mq800:text-num-26 mq800:leading-[31px]">
              How AFRi is powering the future of African transactions
            </h1>
            <div className="flex items-center gap-4 text-num-16">
              <button className="cursor-pointer border-darkslategray-400 border-solid border-[1px] py-num-10 px-num-21 bg-white rounded-num-64 flex items-center justify-center hover:bg-gainsboro-200 hover:border-darkolivegreen-200 hover:border-solid hover:hover:border-[1px] hover:box-border">
                <div className="relative text-num-16 tracking-num-0_1 uppercase font-neue-montreal text-darkslategray-200 text-left">
                  Updates
                </div>
              </button>
              <div className="relative tracking-num-0_02 leading-[120%]">
                Nov 6, 2025
              </div>
            </div>
          </div>
        </section>
        <div className="self-stretch w-px relative border-darkslategray-200 border-solid border-r-[1px] box-border opacity-num-0_1 mq1350:w-num-100 mq1350:h-px mq1350:border-darkslategray-200 mq1350:border-solid mq1350:mq1350:border-t-[1px] mq1350:box-border" />
        <section className="self-stretch flex-1 flex flex-col items-start justify-center gap-6 min-w-[403px] text-left text-num-24 text-darkslategray-200 font-neue-montreal mq800:min-w-full">
          <FrameComponent1 />
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_1" />
          <FrameComponent1 articlesListPadding="unset" />
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_1" />
          <FrameComponent1 articlesListPadding="unset" />
        </section>
      </div>
    </section>
  );
};

export default FrameComponent7 as FunctionComponent<FrameComponent7Type>;
