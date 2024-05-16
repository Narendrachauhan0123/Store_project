"use client";

import DropDown from "@components/DropDown";
import React, { useEffect, useState } from "react";
import { ORDER_STATUS, ORDER_TIME } from "@utils/constant";

const OrderFilters = () => {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  const [status, setStatus] = useState(false);
  const [time, setTime] = useState(false);

  const [filter, setFilter] = useState({
    status: ORDER_STATUS[0]!.name,
    time: ORDER_TIME[0]!.name,
  });

  return (
    <div className="md:flex ">
      <div className="mr-2 w-full md:w-44">
        <DropDown
          title={
            <>
              <b>Status :</b> {filter.status}
            </>
          }
          data={ORDER_STATUS}
          onClickItem={(status) =>
            setFilter(() => ({ ...filter, status: status.name }))
          }
        />
      </div>

      <div className="w-full md:w-44 mt-3 md:mt-0">
        <DropDown
          title={
            <>
              <b>Time :</b> {filter.time}
            </>
          }
          data={ORDER_TIME}
          onClickItem={(time) =>
            setFilter(() => ({ ...filter, time: time.name }))
          }
        />
      </div>
    </div>
  );
};

export default OrderFilters;
