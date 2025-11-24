import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type FrameComponent1Type = {
  className?: string;

  /** Style props */
  articlesListPadding?: CSSProperties["padding"];
};

const FrameComponent1 = ({
  className = "",
  articlesListPadding,
}: FrameComponent1Type) => {
  const articlesListStyle: CSSProperties = useMemo(() => {
    return {
      padding: articlesListPadding,
    };
  }, [articlesListPadding]);

  return (
    <div
      className={`self-stretch flex-1 flex items-center gap-6 text-left text-num-24 text-darkslategray-200 font-neue-montreal mq800:flex-wrap ${className}`}
    >
      <div className="self-stretch w-num-218 bg-gainsboro-100 flex flex-col items-start mq800:flex-1" />
      <div
        className="flex-1 flex flex-col items-start py-num-20 px-num-0 box-border gap-4 min-w-num-246"
        style={articlesListStyle}
      >
        <h3 className="m-0 self-stretch relative text-[length:inherit] tracking-num-0_02 leading-[120%] font-normal font-[inherit] mq450:text-num-19 mq450:leading-num-23">
          How AFRi is powering the future of African transactions
        </h3>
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
    </div>
  );
};

export default FrameComponent1 as FunctionComponent<FrameComponent1Type>;
