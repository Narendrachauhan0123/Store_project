import React from "react";

const CategoryHeader = () => {
  const category = [
    { parentName: "Home" },
    {
      parentName: "UPSC & State PSC",
      products: [
        { name: "UPSC", link: "" },
        { name: "BPSC", link: "" },
        { name: "UPPSC", link: "" },
        { name: "MPPSC", link: "" },
        { name: "RAS", link: "" },
        { name: "JPSC", link: "" },
      ],
    },
    {
      parentName: "Other Government Exams",
      products: [
        { name: "UPSC", link: "" },
        { name: "BPSC", link: "" },
        { name: "UPPSC", link: "" },
        { name: "MPPSC", link: "" },
        { name: "RAS", link: "" },
        { name: "JPSC", link: "" },
      ],
    },
    {
      parentName: "UG/PG Exntrace Exam",
      products: [
        { name: "UPSC", link: "" },
        { name: "BPSC", link: "" },
        { name: "UPPSC", link: "" },
        { name: "MPPSC", link: "" },
        { name: "RAS", link: "" },
        { name: "JPSC", link: "" },
      ],
    },
    {
      parentName: "KGS Stationary",
      products: [
        { name: "UPSC", link: "" },
        { name: "BPSC", link: "" },
        { name: "UPPSC", link: "" },
        { name: "MPPSC", link: "" },
        { name: "RAS", link: "" },
        { name: "JPSC", link: "" },
      ],
    },
    {
      parentName: "KGS Merchandise",
      products: [
        { name: "UPSC", link: "" },
        { name: "BPSC", link: "" },
        { name: "UPPSC", link: "" },
        { name: "MPPSC", link: "" },
        { name: "RAS", link: "" },
        { name: "JPSC", link: "" },
      ],
    },
  ];
  return (
    <div className="border-b border-[#A6A6A6]">
      <div className="flex  w-8/12 mx-auto py-3">
        {category.map((category, index) => (
          <div key={index} className="mx-7 cursor-pointer">
            <h2>{category.parentName}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryHeader;
