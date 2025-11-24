import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type FrameComponentType = {
  className?: string;
  stabilityThatProtectsValue?: string;
  backedByAfricasCommodities?: string;

  /** Style props */
  rectangleDivBackgroundColor?: CSSProperties["backgroundColor"];
};

const FrameComponent = ({
  className = "",
  rectangleDivBackgroundColor,
  stabilityThatProtectsValue,
  backedByAfricasCommodities,
}: FrameComponentType) => {
  const rectangleDivStyle: CSSProperties = useMemo(() => {
    return {
      backgroundColor: rectangleDivBackgroundColor,
    };
  }, [rectangleDivBackgroundColor]);

  return (
    <section
      className={`w-num-431 flex flex-col items-start max-w-full shrink-0 text-left text-num-32 text-darkslategray-200 font-neue-montreal ${className}`}
    >
      <div
        className="self-stretch h-num-340 relative bg-gainsboro-100"
        style={rectangleDivStyle}
      />
      <div className="self-stretch flex flex-col items-start p-num-16 gap-4">
        <h2 className="m-0 self-stretch relative text-[length:inherit] font-normal font-[inherit] mq450:text-num-19 mq800:text-num-26">
          {stabilityThatProtectsValue}
        </h2>
        <div className="self-stretch relative text-num-16">
          {backedByAfricasCommodities}
        </div>
      </div>
    </section>
  );
};

export default FrameComponent as FunctionComponent<FrameComponentType>;
