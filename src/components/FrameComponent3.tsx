import { FunctionComponent } from "react";

export type FrameComponent3Type = {
  className?: string;
};

const FrameComponent3 = ({ className = "" }: FrameComponent3Type) => {
  return (
    <section
      className={`self-stretch bg-white flex flex-col items-start justify-center py-num-120 px-num-48 gap-12 shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq800:gap-6 mq800:py-num-51 mq800:px-num-24 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border ${className}`}
    >
      <h2 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
        Key Use Cases
      </h2>
      <div className="self-stretch h-[624px] flex items-start gap-12 mq800:gap-6">
        <section className="self-stretch flex flex-col items-start text-left text-num-24 text-darkslategray-200 font-neue-montreal">
          <div className="self-stretch border-darkslategray-200 border-solid border-r-[1px] flex items-center p-num-24">
            <h3 className="m-0 relative text-[length:inherit] font-medium font-[inherit] mq450:text-num-19">
              For Individuals
            </h3>
          </div>
          <div className="self-stretch border-darkslategray-200 border-solid border-r-[1px] flex items-center p-num-24 opacity-num-0_3">
            <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
              For Businesses
            </h3>
          </div>
          <div className="self-stretch border-darkslategray-200 border-solid border-r-[1px] flex items-center p-num-24 opacity-num-0_3">
            <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
              For Governments
            </h3>
          </div>
          <div className="self-stretch flex-1 border-darkslategray-200 border-solid border-r-[1px] flex items-start py-num-24 px-[23px] opacity-num-0_3">
            <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">{`For Creators & Investors`}</h3>
          </div>
        </section>
        <div className="self-stretch flex-1 flex items-end gap-8 mq800:gap-4 mq1125:flex-wrap">
          <div className="self-stretch flex-1 relative bg-gainsboro-100 min-w-[315px]" />
          <section className="flex-[0.934] flex flex-col items-start p-num-16 box-border gap-6 min-w-[315px] text-left text-num-24 text-darkslategray-200 font-neue-montreal mq450:flex-1">
            <div className="self-stretch flex items-center gap-4 mq450:flex-wrap">
              <img
                className="w-8 relative max-h-full"
                loading="lazy"
                alt=""
                src="/ph-arrows-down-up.svg"
              />
              <h3 className="m-0 flex-1 relative text-[length:inherit] font-normal font-[inherit] inline-block min-w-[263px] mq450:text-num-19">
                Send and receive money instantly across African countries, with
                minimal fees.
              </h3>
            </div>
            <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
            <div className="self-stretch flex items-center gap-4 mq450:flex-wrap">
              <img
                className="w-10 relative max-h-full"
                loading="lazy"
                alt=""
                src="/ph-shield-check.svg"
              />
              <h3 className="m-0 flex-1 relative text-[length:inherit] font-normal font-[inherit] inline-block min-w-[258px] mq450:text-num-19">
                Protect savings from inflation and currency devaluation.
              </h3>
            </div>
            <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
            <div className="self-stretch flex items-center gap-4 mq450:flex-wrap">
              <img
                className="w-10 relative max-h-full"
                loading="lazy"
                alt=""
                src="/ph-storefront.svg"
              />
              <h3 className="m-0 flex-1 relative text-[length:inherit] font-normal font-[inherit] inline-block min-w-[258px] mq450:text-num-19">
                Access digital services, e-commerce, and global marketplaces
                seamlessly.
              </h3>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};

export default FrameComponent3 as FunctionComponent<FrameComponent3Type>;
