import React from "react";
import { invoiceTemplate } from "./Invoice";
import { IOrder } from "@interfaces/Order";
import { Download } from "@Icons/index";

interface IProps {
  invoiceData: IOrder;
}

const PrintInvoice = ({ invoiceData }: IProps) => {
  const generateInvoice = (data: any) => {
    const iframe = document.createElement("iframe");
    iframe.style.width = "100%";
    iframe.style.height = "600px";
    document.body.appendChild(iframe);
    const invoiceHTML = invoiceTemplate(data);
    iframe.contentDocument!.open();
    iframe.contentDocument!.write(invoiceHTML);
    iframe.contentDocument!.close();

    setTimeout(() => {
      iframe.contentWindow!.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 100);
    }, 100);
  };

  return (
      <button
        className="rounded-full text-lg bg-[#F6F5FF] w-full md:w-5/12 lg:w-4/12 xl:w-3/12 py-4  text-[#2E3192] font-normal flex justify-center items-center  border border-transparent  hover:border-[#2E3192]"
        onClick={() => generateInvoice(invoiceData)}
      >
        <Download />
        <span className="ml-2">Download reciept</span>
      </button>
  );
};

export default PrintInvoice;
