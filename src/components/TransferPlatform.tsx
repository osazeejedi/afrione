import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type TransferPlatformType = {
  className?: string;
  usdBacked?: string;
  commodityReserve?: string;
  aFRIIsPeggedWithTheUSDAnd?: string;

  /** Style props */
  transferPlatformOpacity?: CSSProperties["opacity"];
  reserveStatementBackgroundColor?: CSSProperties["backgroundColor"];
  usdBackedColor?: CSSProperties["color"];
  reserveDividerBorderRight?: CSSProperties["borderRight"];
};

const TransferPlatform = ({
  className = "",
  transferPlatformOpacity,
  reserveStatementBackgroundColor,
  usdBacked,
  usdBackedColor,
  reserveDividerBorderRight,
  commodityReserve,
  aFRIIsPeggedWithTheUSDAnd,
}: TransferPlatformType) => {
  const transferPlatformStyle: CSSProperties = useMemo(() => {
    return {
      opacity: transferPlatformOpacity,
    };
  }, [transferPlatformOpacity]);

  const reserveStatementStyle: CSSProperties = useMemo(() => {
    return {
      backgroundColor: reserveStatementBackgroundColor,
    };
  }, [reserveStatementBackgroundColor]);

  const usdBackedStyle: CSSProperties = useMemo(() => {
    return {
      color: usdBackedColor,
    };
  }, [usdBackedColor]);

  const reserveDividerStyle: CSSProperties = useMemo(() => {
    return {
      borderRight: reserveDividerBorderRight,
    };
  }, [reserveDividerBorderRight]);

  return (
    <div
      className={`self-stretch flex-1 flex items-start gap-2 max-w-full text-left text-num-24 text-white font-neue-montreal mq800:flex-wrap ${className}`}
      style={transferPlatformStyle}
    >
      <div className="self-stretch flex flex-col items-center shrink-0">
        <div className="w-10 h-10 rounded-num-48 border-darkslategray-200 border-solid border-[1px] box-border flex flex-col items-center justify-center py-num-6 px-num-3">
          <div
            className="w-8 h-8 rounded-num-56 bg-darkslategray-200 flex flex-col items-center justify-center shrink-0"
            style={reserveStatementStyle}
          >
            <h3
              className="m-0 relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19"
              style={usdBackedStyle}
            >
              {usdBacked}
            </h3>
          </div>
        </div>
        <div
          className="self-stretch flex-1 relative border-gray-100 border-solid border-r-[1px]"
          style={reserveDividerStyle}
        />
      </div>
      <div className="h-num-148_8 w-num-642 flex flex-col items-start py-num-0 px-num-16 box-border gap-4 max-w-full shrink-0 text-num-32 text-darkslategray-200">
        <h2 className="m-0 self-stretch relative text-[length:inherit] leading-[110%] font-normal font-[inherit] mq450:text-num-19 mq450:leading-num-21 mq800:text-num-26 mq800:leading-num-28">
          {commodityReserve}
        </h2>
        <div className="self-stretch relative text-num-16 leading-[120%] capitalize">
          {aFRIIsPeggedWithTheUSDAnd}
        </div>
      </div>
    </div>
  );
};

export default TransferPlatform as FunctionComponent<TransferPlatformType>;
