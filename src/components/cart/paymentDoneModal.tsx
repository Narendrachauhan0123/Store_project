"use client";

import SuccessIcon from "@Icons/success";
import { Button, Modal } from "antd";
import React, { useState } from "react";

const PaymentDoneModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      <>
        <Button type="primary" onClick={showModal}>
          Check Details
        </Button>
        <Modal
          open={isModalOpen}
          onCancel={handleCancel}
          className=""
          footer={[]}
        >
          <div className="">
            <h2 className="text-2xl font-semibold text-green-800 text-center">
              Thank you for your order!
            </h2>

            <div className="flex items-center justify-center my-5">
              <SuccessIcon height={70} width={70} />
            </div>

            <h2 className="text-2xl font-semibold  text-center">
              Your order is successfully placed
            </h2>
          </div>

          <Button
            type="primary"
            danger
            className="w-full text-center  text-white mt-5 py-6 font-semibold "
            style={{padding:'25px 0px'}}
          >
            <p className="text-lg font-bold ">See your order Details</p>
          </Button>
        </Modal>
      </>
    </div>
  );
};

export default PaymentDoneModal;
