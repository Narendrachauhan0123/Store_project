"use client";

import { useState } from "react";
import { FAQS } from "@utils/constant";
import FaqsList from "@components/productDetails/faqsList";

export default function Faqs() {
  const [openFaq, setOpenFaq] = useState(FAQS[0]?.name);

  const toggle = (faqName: any) => {
    setOpenFaq((prevFaq) => (prevFaq === faqName ? null : faqName));
  };
  return (
    <div className=" mt-10  py-7 md:pl-10 ">
      <h2 className="text-2xl font-semibold  ">FAQs</h2>
      <div className="ml-0 mt-7 w-11/12  lg:ml-12">
        {/* {FAQS.map((faq, index) => (
          <FaqsList
            key={index}
            name={faq.name}
            text={faq.text}
            isOpen={openFaq === faq.name}
            toggle={() => toggle(faq.name)}
          />
        ))} */}
      </div>
    </div>
  );
}
