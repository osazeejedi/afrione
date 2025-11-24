import { FunctionComponent } from "react";

export type FrameComponent4Type = {
  className?: string;
};

const FrameComponent4 = ({ className = "" }: FrameComponent4Type) => {
  return (
    <section
      className={`self-stretch h-[947px] bg-white flex flex-col items-start justify-center py-num-120 px-num-48 box-border gap-12 shrink-0 text-left text-num-40 text-darkslategray-200 font-neue-montreal mq800:h-num-auto mq800:gap-6 mq800:pt-num-51 mq800:pb-num-51 mq800:box-border mq1125:pt-num-78 mq1125:pb-num-78 mq1125:box-border mq1350:pl-num-24 mq1350:pr-num-24 mq1350:box-border ${className}`}
    >
      <div className="flex flex-col items-start justify-center gap-2">
        <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-24 mq800:text-num-32">{`For Banks, Fintechs & Payment Providers `}</h2>
        <div className="w-[490px] relative text-[20px] inline-block mq450:text-num-16">
          AFRI bridges the gap between Africa’s traditional financial system and
          digital assets
        </div>
      </div>
      <div className="w-[1316px] flex items-center gap-8 mq800:gap-4">
        <section className="flex-1 flex flex-col items-start gap-6 text-left text-num-24 text-darkslategray-200 font-neue-montreal">
          <div className="self-stretch flex items-center flex-wrap content-center py-num-16 px-num-0 gap-4">
            <img
              className="w-6 relative max-h-full"
              loading="lazy"
              alt=""
              src="/ph-caret-right.svg"
            />
            <div className="flex-1 flex flex-col items-center justify-center gap-2 min-w-[391px] mq800:min-w-full">
              <h3 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
                On/Off-Ramp Infrastructure
              </h3>
              <div className="self-stretch relative text-num-16">
                Exchanges can integrate AFRI as a fiat-equivalent settlement
                layer.
              </div>
            </div>
          </div>
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
          <div className="self-stretch flex items-center">
            <div className="flex-1 flex flex-col items-start justify-center gap-4">
              <h3 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
                Inter-Stablecoin Bridge
              </h3>
              <div className="self-stretch relative text-num-16">
                Seamlessly swap AFRI with other stable currencies (USDC, USDT,
                EURC, etc.) to improve liquidity across African markets.
              </div>
            </div>
          </div>
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
          <div className="self-stretch flex items-center">
            <div className="flex-1 flex flex-col items-start justify-center gap-4">
              <h3 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
                Liquidity Pools
              </h3>
              <div className="self-stretch relative text-num-16">
                Use AFRI as a base trading pair for African FX, crypto, and DeFi
                markets.
              </div>
            </div>
          </div>
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
          <div className="self-stretch flex items-center">
            <div className="flex-1 flex flex-col items-start justify-center gap-4">
              <h3 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
                Reduced Conversion Costs
              </h3>
              <div className="self-stretch relative text-num-16">
                Replace costly USD rails with a stable, African-backed
                alternative.
              </div>
            </div>
          </div>
          <div className="self-stretch h-px relative border-darkslategray-200 border-solid border-t-[1px] box-border opacity-num-0_4" />
          <div className="self-stretch flex items-center">
            <div className="flex-1 flex flex-col items-start justify-center gap-4">
              <h3 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19">
                Cross-Border Crypto Payments
              </h3>
              <div className="self-stretch relative text-num-16">
                Enable instant conversion between AFRI and other stablecoins for
                remittances and commerce.
              </div>
            </div>
          </div>
        </section>
        <div className="self-stretch flex-1 relative bg-gainsboro-100" />
      </div>
    </section>
  );
};

export default FrameComponent4 as FunctionComponent<FrameComponent4Type>;
