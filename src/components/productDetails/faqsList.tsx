import React from "react";
import DownIcon from "public/icons/downIcon";
import CustomCard from "src/components/CustomCard";

type TFaqs = {
  name: string;
  text: string;
  isOpen: boolean;
  toggle: () => void;
};

const FaqsList = ({ name, text, isOpen, toggle }: TFaqs) => {
  return (
    <>
      <button
        onClick={toggle}
        className="border border-[#EFF0F6] w-full mr-12 mb-5 flex justify-between items-center p-3 rounded-xl  font-semibold"
      >
        {name}
        <DownIcon width="14" height="9" />
      </button>

      {isOpen && (
        <div className="rounded-lg box-shadow mb-6 pb-20 pt-8 px-7">
          <CustomCard
            type="content"
            borderStyles={{ className: " rounded-lg" }}
            content={text}
          />
        </div>
      )}
    </>
  );
};

export default FaqsList;
