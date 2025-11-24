import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type CompanyDetailsType = {
  className?: string;
  aboutAfriOne?: string;
  careers?: string;
  pressMedia?: string;
  contactUs?: string;

  /** Style props */
  companyDetailsWidth?: CSSProperties["width"];
  careersDetailsPadding?: CSSProperties["padding"];
  contactInformationPadding?: CSSProperties["padding"];
};

const CompanyDetails = ({
  className = "",
  companyDetailsWidth,
  aboutAfriOne,
  careersDetailsPadding,
  careers,
  pressMedia,
  contactInformationPadding,
  contactUs,
}: CompanyDetailsType) => {
  const companyDetailsStyle: CSSProperties = useMemo(() => {
    return {
      width: companyDetailsWidth,
    };
  }, [companyDetailsWidth]);

  const careersDetailsStyle: CSSProperties = useMemo(() => {
    return {
      padding: careersDetailsPadding,
    };
  }, [careersDetailsPadding]);

  const contactInformationStyle: CSSProperties = useMemo(() => {
    return {
      padding: contactInformationPadding,
    };
  }, [contactInformationPadding]);

  return (
    <div
      className={`w-[146px] flex flex-col items-start gap-2 text-left text-num-16 text-darkslategray-200 font-neue-montreal ${className}`}
      style={companyDetailsStyle}
    >
      <div className="flex items-center justify-center p-num-8">
        <div className="relative">{aboutAfriOne}</div>
      </div>
      <div
        className="flex items-center justify-center p-num-8"
        style={careersDetailsStyle}
      >
        <div className="relative">{careers}</div>
      </div>
      <div className="flex items-center justify-center p-num-8">
        <div className="relative">{pressMedia}</div>
      </div>
      <div
        className="flex items-center justify-center p-num-8"
        style={contactInformationStyle}
      >
        <div className="relative">{contactUs}</div>
      </div>
    </div>
  );
};

export default CompanyDetails as FunctionComponent<CompanyDetailsType>;
