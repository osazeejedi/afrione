import { FunctionComponent, useState } from "react";
import FrameComponent from "./FrameComponent";

export type FrameComponent2Type = {
  className?: string;
};

const FrameComponent2 = ({ className = "" }: FrameComponent2Type) => {
  const [frameComponentItems] = useState([
    {
      rectangleDivBackgroundColor: "#e6e7ea",
      stabilityThatProtectsValue: "Stability that protects value",
      backedByAfricasCommodities:
        "Backed by Africa’s commodities, AFRI preserves wealth and reduces volatility.",
    },
    {
      rectangleDivBackgroundColor: "",
      stabilityThatProtectsValue: "Instant & seamless transfers",
      backedByAfricasCommodities:
        "Move value across borders in seconds, not days.",
    },
    {
      rectangleDivBackgroundColor: "",
      stabilityThatProtectsValue: "Lower costs",
      backedByAfricasCommodities:
        "Cheaper payments and settlements compared to banks and foreign rails.",
    },
    {
      rectangleDivBackgroundColor: "",
      stabilityThatProtectsValue: "Interoperable by design",
      backedByAfricasCommodities:
        "Integrates with mobile money, banks, wallets, and DeFi systems.",
    },
    {
      rectangleDivBackgroundColor: "#d9d9d9",
      stabilityThatProtectsValue: "Reduced foreign dependency",
      backedByAfricasCommodities:
        "Keep value circulating within Africa’s economy.",
    },
  ]);
  return (
    <section
      className={`self-stretch h-[819px] bg-white overflow-hidden shrink-0 flex flex-col items-start justify-center py-num-120 px-num-48 box-border gap-12 max-w-full text-left text-num-40 text-darkslategray-200 font-neue-montreal mq450:h-num-auto mq450:pt-num-51 mq450:pb-num-51 mq450:box-border mq800:gap-6 mq800:pl-num-24 mq800:pr-num-24 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border ${className}`}
    >
      <div className="self-stretch flex items-center justify-between gap-5 mq450:flex-wrap mq450:justify-center">
        <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">
          Why AFRI?
        </h2>
        <div className="flex items-center gap-2">
          <img
            className="h-10 w-10 rounded-[32px]"
            loading="lazy"
            alt=""
            src="/Frame-9431.svg"
          />
          <img
            className="h-10 w-10 rounded-[32px]"
            loading="lazy"
            alt=""
            src="/Frame-9432.svg"
          />
        </div>
      </div>
      <div className="self-stretch flex items-start gap-6 max-w-full mq1350:flex-wrap">
        {frameComponentItems.map((item, index) => (
          <FrameComponent
            key={index}
            rectangleDivBackgroundColor={item.rectangleDivBackgroundColor}
            stabilityThatProtectsValue={item.stabilityThatProtectsValue}
            backedByAfricasCommodities={item.backedByAfricasCommodities}
          />
        ))}
      </div>
    </section>
  );
};

export default FrameComponent2 as FunctionComponent<FrameComponent2Type>;
