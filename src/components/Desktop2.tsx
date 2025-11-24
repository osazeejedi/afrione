import { FunctionComponent } from "react";

export type Desktop2Type = {
  className?: string;
};

const Desktop2 = ({ className = "" }: Desktop2Type) => {
  return (
    <section
      className={`w-[1446px] bg-white overflow-hidden flex flex-col items-start py-[60px] px-num-48 box-border shrink-0 text-left text-[48px] text-darkslategray-100 font-neue-montreal mq800:py-[39px] mq800:px-num-24 mq800:box-border ${className}`}
    >
      <div className="self-stretch rounded-num-16 bg-gainsboro-100 overflow-hidden flex flex-col items-end justify-center p-10 mq450:pt-num-26 mq450:pb-num-26 mq450:box-border mq800:gap-4">
        <div className="flex flex-col items-start gap-8 mq800:gap-4">
          <div className="w-[620px] flex flex-col items-start gap-2">
            <h2 className="m-0 self-stretch relative text-[length:inherit] capitalize font-normal font-[inherit] mq450:text-[29px] mq800:text-num-38">{`Join our newsletter `}</h2>
            <div className="self-stretch relative text-num-18 tracking-num-0_02 leading-[140%] text-darkslategray-200">
              Sign up for our newsletter to receive the latest insights.
            </div>
          </div>
          <section className="self-stretch flex flex-col items-start gap-4">
            <div className="self-stretch flex items-center flex-wrap content-center gap-4">
              <div className="flex-1 rounded-num-64 bg-white border-darkslategray-300 border-solid border-[1px] box-border flex items-center py-num-10 px-num-24 min-w-[196px]">
                <input
                  className="w-full [border:none] [outline:none] font-neue-montreal text-num-18 bg-[transparent] h-num-22 relative tracking-num-0_02 capitalize text-darkslategray-200 text-left inline-block min-w-[52px] p-num-0"
                  placeholder="First Name"
                  type="text"
                />
              </div>
              <div className="flex-1 rounded-num-64 bg-white border-darkslategray-300 border-solid border-[1px] box-border flex items-center py-num-10 px-num-24 min-w-[196px]">
                <input
                  className="w-full [border:none] [outline:none] font-neue-montreal text-num-18 bg-[transparent] h-num-22 relative tracking-num-0_02 capitalize text-darkslategray-200 text-left inline-block min-w-[52px] p-num-0"
                  placeholder="Last Name"
                  type="text"
                />
              </div>
            </div>
            <div className="self-stretch rounded-num-64 bg-white border-darkslategray-300 border-solid border-[1px] flex items-center py-num-10 px-num-24">
              <input
                className="w-full [border:none] [outline:none] font-neue-montreal text-num-18 bg-[transparent] h-num-22 relative tracking-num-0_02 capitalize text-darkslategray-200 text-left inline-block min-w-[68px] p-num-0"
                placeholder="Email address"
                type="text"
              />
            </div>
            <button className="cursor-pointer [border:none] py-num-12 px-num-24 bg-darkslategray-200 self-stretch rounded-num-64 flex items-center justify-center hover:bg-darkolivegreen-100">
              <div className="relative text-num-18 tracking-num-0_02 capitalize font-medium font-neue-montreal text-white text-left">
                Join our newsletter
              </div>
            </button>
          </section>
        </div>
      </div>
    </section>
  );
};

export default Desktop2 as FunctionComponent<Desktop2Type>;
