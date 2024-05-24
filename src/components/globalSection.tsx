import React, { ReactElement } from "react";

interface ISection {
  children: ReactElement;
  className?: string;
}
const GlobalSection = ({ children, className }: ISection) => {
  return <div className={`w-full lg:px-0 lg:w-10/12 lg:mx-auto max-w-[1446px] mx-auto ${className}`}>{children}</div>;
};

export default GlobalSection;
