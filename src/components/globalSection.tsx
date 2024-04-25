import React, { ReactElement } from "react";

interface ISection {
  children: ReactElement;
  className?: string;
}
const GlobalSection = ({ children, className }: ISection) => {
  return <div className={`w-10/12 mx-auto ${className}`}>{children}</div>;
};

export default GlobalSection;
