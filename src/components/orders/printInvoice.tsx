import React from "react";
import { invoiceTemplate } from "./Invoice";
import { IOrder } from "@interfaces/Order";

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

  const handleGenerateInvoice = () => {
    generateInvoice(invoiceData);
  };

  return (
    <div className="relative">
      <button
        className="rounded-full bg-[#F23E14] px-6 py-2 text-white font-semibold"
        onClick={handleGenerateInvoice}
      >
        Download reciept
      </button>
    </div>
  );
};

export default PrintInvoice;
