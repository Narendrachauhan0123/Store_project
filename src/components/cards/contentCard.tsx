import React from "react";
import Button from "@components/customButton";

type IStyles = {
  className?: string;
};

interface IContent {
  icon?: any;
  content?: string;
  heading?: string;
  width?: string;
  headingStyles?: IStyles;
  contentStyles?: IStyles;
  buttonStyles?: IStyles;
  button?: any;
  buttonType?: string;
  className?: string;
  formInput?: string;
  additionalData?: any;
}

export default function ContentCard({
  additionalData,
  button,
  buttonStyles,
  buttonType,
  className,
  content,
  contentStyles,
  formInput,
  heading,
  headingStyles,
  icon,
  width,
}: IContent) {
  return (
    <div className={`${className} w-${width}`}>
      {icon && <div className="mb-5">{icon}</div>}
      <h1 className={`${headingStyles?.className} mb-6`}>{heading}</h1>
      {formInput && (
        <form className="w-full max-w-sm">
          <div className="flex items-center py-2 border-b border-gray-400">
            <input
              className="w-full px-2 py-1 mr-3 text-lg leading-tight text-center text-gray-400 bg-transparent border-none appearance-none focus:outline-none"
              type="text"
              placeholder={formInput}
            />
          </div>
        </form>
      )}
      <p className={`${contentStyles?.className} mb-5`}>{content}</p>
      {button && (
        <Button
          type={buttonType}
          name={button}
          className={`${buttonStyles?.className} `}
        />
      )}
      <div>{additionalData}</div>
    </div>
  );
}
