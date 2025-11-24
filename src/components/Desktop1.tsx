import { FunctionComponent } from "react";
import CompanyDetails from "./CompanyDetails";

export type Desktop1Type = {
  className?: string;
};

const Desktop1 = ({ className = "" }: Desktop1Type) => {
  return (
    <section
      className={`self-stretch h-[960px] bg-white overflow-hidden shrink-0 flex flex-col items-start py-8 px-num-48 box-border gap-8 max-w-full text-left text-num-16 text-darkslategray-200 font-neue-montreal mq450:pt-num-20 mq450:pb-num-20 mq450:box-border mq800:gap-4 mq800:pl-num-24 mq800:pr-num-24 mq800:box-border mq1125:pt-num-21 mq1125:pb-num-21 mq1125:box-border mq1350:h-num-auto ${className}`}
    >
      <div className="self-stretch flex items-start flex-wrap content-start gap-x-6 gap-y-10">
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">Organization</div>
          <CompanyDetails
            aboutAfriOne="About AfriOne"
            careers="Careers"
            pressMedia={`Press & Media`}
            contactUs="Contact Us"
          />
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">{`Products & Ecosystem`}</div>
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center justify-center py-num-8 px-num-7">
              <div className="relative">{`AFRi `}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`AfriOne App `}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`Wallets & Integrations`}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Institutional Solutions</div>
            </div>
            <div className="flex items-center justify-center py-num-8 px-num-7">
              <div className="relative">Settle with AFRi.</div>
            </div>
          </div>
        </div>
        <div className="w-[244px] flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">How It Works</div>
          <CompanyDetails
            companyDetailsWidth="unset"
            aboutAfriOne="Use Cases "
            careersDetailsPadding="8px 7px"
            careers="Buying AFRi "
            pressMedia="Transacting with AFRi"
            contactInformationPadding="8px 7px"
            contactUs="Earning with AFRi"
          />
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">{`Partners & Network`}</div>
          <CompanyDetails
            companyDetailsWidth="unset"
            aboutAfriOne="Our Partners"
            careersDetailsPadding="8px"
            careers="Become a Partner "
            pressMedia="Integrations "
            contactInformationPadding="8px"
            contactUs="AfriOne Network"
          />
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">Developers</div>
          <CompanyDetails
            companyDetailsWidth="unset"
            aboutAfriOne="API Documentation"
            careersDetailsPadding="8px"
            careers="Sandbox Access"
            pressMedia="Integration Guides"
            contactInformationPadding="8px"
            contactUs="Developer Community "
          />
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">{`Insights & Research`}</div>
          <CompanyDetails
            companyDetailsWidth="unset"
            aboutAfriOne="Reports "
            careersDetailsPadding="8px"
            careers={`News & Articles `}
            pressMedia="Thought Leadership "
            contactInformationPadding="8px"
            contactUs="Learning Hub"
          />
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">{`Legal & Compliance`}</div>
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Terms of Use</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Privacy Policy</div>
            </div>
            <div className="flex items-center justify-center py-num-8 px-num-7">
              <div className="relative">{`AML/CFT Policy `}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`Regulatory Disclosures `}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Proof-of-Reserve</div>
            </div>
          </div>
        </div>
        <div className="w-[246px] flex flex-col items-start gap-[33px]">
          <div className="relative font-medium">{`Community & Support`}</div>
          <div className="flex flex-col items-start gap-2">
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Help Center.</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`Community Forum `}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`Events & Webinars.`}</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">Ambassador Programs</div>
            </div>
            <div className="flex items-center justify-center p-num-8">
              <div className="relative">{`Feedback `}</div>
            </div>
          </div>
        </div>
        <div className="w-num-245 flex flex-col items-start gap-[33px]">
          <div className="w-[138px] relative font-medium inline-block">
            Quick Access
          </div>
          <CompanyDetails
            companyDetailsWidth="unset"
            aboutAfriOne="Login / Signup"
            careersDetailsPadding="8px"
            careers="Download The App"
            pressMedia="Subscribe to Newsletter"
            contactInformationPadding="8px"
            contactUs="Join our community"
          />
        </div>
        <div className="w-[244px] flex flex-col items-start gap-2">
          <div className="relative font-medium">Follow us</div>
          <div className="flex items-center gap-2">
            <img
              className="h-8 w-8"
              loading="lazy"
              alt=""
              src="/Social-Network.svg"
            />
            <img
              className="h-8 w-8"
              loading="lazy"
              alt=""
              src="/Media-Channels.svg"
            />
            <img
              className="h-8 w-8"
              loading="lazy"
              alt=""
              src="/Network-Channels.svg"
            />
            <img
              className="h-8 w-8"
              loading="lazy"
              alt=""
              src="/Website-Channels.svg"
            />
          </div>
        </div>
      </div>
      <section className="self-stretch flex items-center justify-between gap-5 max-w-full text-left text-[181.2px] text-darkslategray-200 font-neue-montreal mq1350:flex-wrap mq1350:gap-5">
        <div className="flex items-center gap-[40.3px] max-w-full mq450:gap-5 mq1125:flex-wrap">
          <img
            className="w-[243.9px] relative max-h-full mq1125:flex-1"
            alt=""
            src="/Vector8.svg"
          />
          <h1 className="m-0 relative text-[length:inherit] font-normal font-[inherit] inline-block min-w-[604px] max-w-full mq450:text-[45px] mq800:text-[72px] mq800:min-w-full mq1125:flex-1">
            AfriOne
          </h1>
        </div>
        <div className="relative text-num-16">Copyright © 2025 AfriOne</div>
      </section>
    </section>
  );
};

export default Desktop1 as FunctionComponent<Desktop1Type>;
