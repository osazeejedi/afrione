import { FunctionComponent } from "react";

export type FrameComponent5Type = {
  className?: string;
};

const FrameComponent5 = ({ className = "" }: FrameComponent5Type) => {
  return (
    <section
      className={`self-stretch bg-white flex flex-col items-center justify-center py-num-120 px-num-48 box-border gap-2 max-w-full shrink-0 text-center text-num-40 text-darkslategray-200 font-neue-montreal mq800:pt-num-78 mq800:pb-num-78 mq800:box-border mq1125:h-num-auto mq1125:pl-num-24 mq1125:pr-num-24 mq1125:box-border ${className}`}
    >
      <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
        With AFRI,
      </h2>
      <div className="flex items-center justify-center gap-[13px] max-w-full mq1125:flex-wrap">
        <div className="flex items-center gap-2">
          <img
            className="w-8 relative max-h-full"
            loading="lazy"
            alt=""
            src="/ph-device-mobile-speaker.svg"
          />
          <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
            fintechs,
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <img
            className="w-8 relative max-h-full"
            loading="lazy"
            alt=""
            src="/ph-building-apartment.svg"
          />
          <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
            banks, and
          </h2>
        </div>
        <div className="flex items-center justify-center gap-2 max-w-full mq450:flex-wrap">
          <img
            className="w-8 relative max-h-full"
            loading="lazy"
            alt=""
            src="/ph-hand-coins.svg"
          />
          <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] inline-block max-w-full mq450:text-num-24 mq800:text-num-32">
            payment processors
          </h2>
        </div>
      </div>
      <h1 className="m-0 w-[820px] relative text-[length:inherit] font-normal font-[inherit] inline-block mq450:text-num-24 mq800:text-num-32">
        can finally move money across African markets as easily as sending a
        text message unlocking scale, efficiency, and interoperability.
      </h1>
    </section>
  );
};

export default FrameComponent5 as FunctionComponent<FrameComponent5Type>;
