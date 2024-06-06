"use client";

import React from "react";
import {  Steps } from "antd";

const OrderTimeLine: React.FC = () => (
  <Steps
    current={0}
    items={[
      {
        title: "Order Placed",
      },
      {
        title: "Order Confirmed",
      },
      {
        title: "Order On The Way",
      },
      {
        title: "Order Delivered",
      },
    ]}
  />
);

export default OrderTimeLine;
