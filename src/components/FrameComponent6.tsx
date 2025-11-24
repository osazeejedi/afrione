import { FunctionComponent, useState } from "react";
import TransferPlatform from "./TransferPlatform";

export type FrameComponent6Type = {
  className?: string;
};

const FrameComponent6 = ({ className = "" }: FrameComponent6Type) => {
  const [transferPlatformItems] = useState([
    {
      transferPlatformOpacity: "",
      reserveStatementBackgroundColor: "#002a0c",
      usdBacked: "1",
      usdBackedColor: "#fff",
      reserveDividerBorderRight: "1px solid #727e7f",
      commodityReserve: "Commodity Reserve",
      aFRIIsPeggedWithTheUSDAnd:
        "AFRI is pegged 1:1 with the USD and backed by a basket of Africa’s most traded commodities.",
    },
    {
      transferPlatformOpacity: "0.3",
      reserveStatementBackgroundColor: "unset",
      usdBacked: "2",
      usdBackedColor: "#002a0c",
      reserveDividerBorderRight: "1px solid #002a0c",
      commodityReserve: "Mint & Burn",
      aFRIIsPeggedWithTheUSDAnd:
        "New tokens are minted or burned to maintain stability and supply discipline.",
    },
    {
      transferPlatformOpacity: "0.2",
      reserveStatementBackgroundColor: "unset",
      usdBacked: "3",
      usdBackedColor: "#002a0c",
      reserveDividerBorderRight: "1px solid #002a0c",
      commodityReserve: "Instant Transfers",
      aFRIIsPeggedWithTheUSDAnd:
        "Send and receive AFRI instantly through wallets, banks, and mobile money",
    },
    {
      transferPlatformOpacity: "0.1",
      reserveStatementBackgroundColor: "unset",
      usdBacked: "4",
      usdBackedColor: "#002a0c",
      reserveDividerBorderRight: "1px solid #002a0c",
      commodityReserve: "Borderless Utility",
      aFRIIsPeggedWithTheUSDAnd:
        "Spend, save, settle, and integrate across industries and countries.",
    },
  ]);
  return (
    <section
      className={`self-stretch h-[960px] bg-white flex flex-col items-start py-num-120 px-num-48 box-border gap-12 max-w-full shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq800:gap-6 mq800:pt-num-51 mq800:pb-num-51 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border mq1350:pl-num-24 mq1350:pr-num-24 mq1350:box-border ${className}`}
    >
      <h2 className="m-0 w-[660px] relative text-[length:inherit] font-normal font-[inherit] inline-block mq450:text-num-24 mq800:text-num-32">
        How AFRI Works
      </h2>
      <div className="w-[1316px] flex-1 flex items-start gap-8 max-w-full mq800:gap-4">
        <div className="self-stretch flex-1 relative rounded-lg bg-gainsboro-100" />
        <section className="self-stretch flex-1 flex flex-col items-start max-w-full text-left text-num-24 text-white font-neue-montreal">
          {transferPlatformItems.map((item, index) => (
            <TransferPlatform
              key={index}
              transferPlatformOpacity={item.transferPlatformOpacity}
              reserveStatementBackgroundColor={
                item.reserveStatementBackgroundColor
              }
              usdBacked={item.usdBacked}
              usdBackedColor={item.usdBackedColor}
              reserveDividerBorderRight={item.reserveDividerBorderRight}
              commodityReserve={item.commodityReserve}
              aFRIIsPeggedWithTheUSDAnd={item.aFRIIsPeggedWithTheUSDAnd}
            />
          ))}
        </section>
      </div>
    </section>
  );
};

export default FrameComponent6 as FunctionComponent<FrameComponent6Type>;
